const http = require('http');
const { spawn } = require('child_process');

function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function getJson(url) {
  return new Promise((resolve, reject) => {
    http
      .get(url, (res) => {
        let d = '';
        res.on('data', (c) => (d += c));
        res.on('end', () => {
          try {
            resolve(JSON.parse(d));
          } catch (e) {
            reject(e);
          }
        });
      })
      .on('error', reject);
  });
}

(async () => {
  const chrome = spawn(
    'chromium',
    [
      '--headless',
      '--disable-gpu',
      '--no-sandbox',
      '--remote-debugging-port=9333',
      '--user-data-dir=/tmp/chrome-jiran',
      'about:blank',
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  );

  await wait(2500);

  let WebSocket;
  try {
    WebSocket = require('ws');
  } catch {
    const { execSync } = require('child_process');
    execSync('npm install ws --no-save', { stdio: 'inherit' });
    WebSocket = require('ws');
  }

  const ver = await getJson('http://127.0.0.1:9333/json/version');
  const browserWs = new WebSocket(ver.webSocketDebuggerUrl);

  await new Promise((res, rej) => {
    browserWs.once('open', res);
    browserWs.once('error', rej);
  });

  let id = 0;
  const pending = new Map();
  const errors = [];

  browserWs.on('message', (buf) => {
    const msg = JSON.parse(buf.toString());
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
      return;
    }
    const m = msg.method || '';
    if (m === 'Runtime.consoleAPICalled') {
      const level = msg.params.type;
      const text = (msg.params.args || [])
        .map((a) => a.value ?? a.description ?? '')
        .join(' ');
      console.log('CONSOLE', level + ':', text);
      if (level === 'error' || level === 'warning') errors.push(level + ': ' + text);
    }
    if (m === 'Runtime.exceptionThrown') {
      const t = msg.params.exceptionDetails?.text || 'exception';
      const desc = msg.params.exceptionDetails?.exception?.description || '';
      errors.push('exception: ' + t + ' ' + desc);
      console.log('EXCEPTION', t, desc);
    }
    if (m === 'Log.entryAdded') {
      const e = msg.params.entry;
      if (e.level === 'error' || e.level === 'warning') {
        errors.push(e.level + ': ' + e.text);
        console.log('LOG', e.level + ':', e.text);
      }
    }
  });

  function send(method, params = {}, sessionId) {
    const myId = ++id;
    const payload = { id: myId, method, params };
    if (sessionId) payload.sessionId = sessionId;
    browserWs.send(JSON.stringify(payload));
    return new Promise((resolve) => pending.set(myId, resolve));
  }

  const created = await send('Target.createTarget', { url: 'about:blank' });
  const targetId = created.result.targetId;
  const attached = await send('Target.attachToTarget', {
    targetId,
    flatten: true,
  });
  const sessionId = attached.result.sessionId;

  await send('Runtime.enable', {}, sessionId);
  await send('Log.enable', {}, sessionId);
  await send('Console.enable', {}, sessionId);
  await send('Page.enable', {}, sessionId);

  await send('Page.navigate', { url: 'http://localhost:3001/' }, sessionId);
  await wait(8000);

  const evalRes = await send(
    'Runtime.evaluate',
    {
      expression: `({
        hasJiran: document.body.innerText.includes('Jiran'),
        rootChildren: document.getElementById('root')?.childElementCount || 0,
        snippet: document.body.innerText.slice(0, 400)
      })`,
      returnByValue: true,
    },
    sessionId
  );

  console.log('EVAL', JSON.stringify(evalRes.result?.result?.value, null, 2));
  console.log('ERROR_COUNT', errors.length);
  if (errors.length) console.log('ERRORS_LIST', JSON.stringify(errors, null, 2));
  else console.log('NO_CONSOLE_ERRORS');

  browserWs.close();
  chrome.kill();
  process.exit(errors.length ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
