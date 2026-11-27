export type ListingType = 'service' | 'location';

export interface Listing {
  id: string;
  title: string;
  type: ListingType;
  category: string;
  price: string;
  unit: string;
  wilaya: string;
  commune: string;
  rating: number;
  reviews: number;
  verified: boolean;
  boosted: boolean;
  image: string;
  author: string;
  distance: string;
}

export interface Category {
  id: string;
  label: string;
  type: ListingType | 'all';
  color: string;
}

export const serviceCategories: Category[] = [
  { id: 'maison', label: 'Maison & travaux', type: 'service', color: '#00BFFF' },
  { id: 'jardin', label: 'Extérieur & jardin', type: 'service', color: '#40E0D0' },
  { id: 'demenagement', label: 'Déménagement', type: 'service', color: '#FFA500' },
  { id: 'vehicule', label: 'Véhicule & dépannage', type: 'service', color: '#DEB887' },
  { id: 'personne', label: 'Service à la personne', type: 'service', color: '#00BFFF' },
  { id: 'cours', label: 'Cours & créatif', type: 'service', color: '#40E0D0' },
  { id: 'event', label: 'Événementiel', type: 'service', color: '#FFA500' },
];

export const rentalCategories: Category[] = [
  { id: 'bricolage', label: 'Outillage bricolage', type: 'location', color: '#FFA500' },
  { id: 'jardinage', label: 'Matériel jardinage', type: 'location', color: '#40E0D0' },
  { id: 'manutention', label: 'Manutention', type: 'location', color: '#00BFFF' },
  { id: 'loisirs', label: 'Loisirs', type: 'location', color: '#DEB887' },
];

export const listings: Listing[] = [
  {
    id: '1',
    title: 'Plomberie urgente à domicile',
    type: 'service',
    category: 'Maison & travaux',
    price: '2 500',
    unit: 'DA / intervention',
    wilaya: 'Alger',
    commune: 'Bab El Oued',
    rating: 4.9,
    reviews: 128,
    verified: true,
    boosted: true,
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80',
    author: 'Karim B.',
    distance: '1,2 km',
  },
  {
    id: '2',
    title: 'Perceuse professionnelle Bosch',
    type: 'location',
    category: 'Outillage bricolage',
    price: '800',
    unit: 'DA / jour',
    wilaya: 'Alger',
    commune: 'Hydra',
    rating: 4.8,
    reviews: 64,
    verified: true,
    boosted: true,
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80',
    author: 'Amine T.',
    distance: '2,4 km',
  },
  {
    id: '3',
    title: 'Entretien de jardin et tonte',
    type: 'service',
    category: 'Extérieur & jardin',
    price: '3 000',
    unit: 'DA / séance',
    wilaya: 'Alger',
    commune: 'El Biar',
    rating: 4.7,
    reviews: 89,
    verified: true,
    boosted: false,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
    author: 'Sofiane M.',
    distance: '3,1 km',
  },
  {
    id: '4',
    title: 'Tondeuse électrique en prêt',
    type: 'location',
    category: 'Matériel jardinage',
    price: '1 200',
    unit: 'DA / jour',
    wilaya: 'Blida',
    commune: 'Blida Centre',
    rating: 4.6,
    reviews: 41,
    verified: true,
    boosted: false,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    author: 'Nadia K.',
    distance: '8,5 km',
  },
  {
    id: '5',
    title: 'Aide déménagement week-end',
    type: 'service',
    category: 'Déménagement',
    price: '4 500',
    unit: 'DA / demi-journée',
    wilaya: 'Oran',
    commune: 'Es Senia',
    rating: 4.9,
    reviews: 156,
    verified: true,
    boosted: true,
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80',
    author: 'Yacine R.',
    distance: '0,8 km',
  },
  {
    id: '6',
    title: 'Diable de manutention',
    type: 'location',
    category: 'Manutention',
    price: '600',
    unit: 'DA / jour',
    wilaya: 'Constantine',
    commune: 'El Khroub',
    rating: 4.5,
    reviews: 27,
    verified: false,
    boosted: false,
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&q=80',
    author: 'Mehdi A.',
    distance: '4,2 km',
  },
  {
    id: '7',
    title: 'Dépannage auto à domicile',
    type: 'service',
    category: 'Véhicule & dépannage',
    price: '3 500',
    unit: 'DA / déplacement',
    wilaya: 'Alger',
    commune: 'Bir Mourad Rais',
    rating: 4.8,
    reviews: 203,
    verified: true,
    boosted: false,
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80',
    author: 'Rachid H.',
    distance: '5,0 km',
  },
  {
    id: '8',
    title: 'Cours de soutien scolaire',
    type: 'service',
    category: 'Cours & créatif',
    price: '1 500',
    unit: 'DA / heure',
    wilaya: 'Alger',
    commune: 'Ben Aknoun',
    rating: 5.0,
    reviews: 72,
    verified: true,
    boosted: false,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
    author: 'Sara L.',
    distance: '1,7 km',
  },
  {
    id: '9',
    title: 'Nettoyage profond appartement',
    type: 'service',
    category: 'Maison & travaux',
    price: '2 800',
    unit: 'DA / visite',
    wilaya: 'Alger',
    commune: 'Kouba',
    rating: 4.7,
    reviews: 95,
    verified: true,
    boosted: true,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80',
    author: 'Fatima Z.',
    distance: '2,9 km',
  },
  {
    id: '10',
    title: 'Échafaudage mobile léger',
    type: 'location',
    category: 'Outillage bricolage',
    price: '2 000',
    unit: 'DA / jour',
    wilaya: 'Sétif',
    commune: 'Sétif Centre',
    rating: 4.4,
    reviews: 18,
    verified: true,
    boosted: false,
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    author: 'Bilal N.',
    distance: '6,3 km',
  },
  {
    id: '11',
    title: 'Animation événement familial',
    type: 'service',
    category: 'Événementiel',
    price: '8 000',
    unit: 'DA / soirée',
    wilaya: 'Alger',
    commune: 'Chéraga',
    rating: 4.9,
    reviews: 54,
    verified: true,
    boosted: false,
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80',
    author: 'Inès D.',
    distance: '3,8 km',
  },
  {
    id: '12',
    title: 'Drone loisir 4K en location',
    type: 'location',
    category: 'Loisirs',
    price: '3 500',
    unit: 'DA / jour',
    wilaya: 'Alger',
    commune: 'Staoueli',
    rating: 4.6,
    reviews: 33,
    verified: true,
    boosted: true,
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80',
    author: 'Walid S.',
    distance: '7,1 km',
  },
];

export const wilayas = [
  'Alger',
  'Oran',
  'Constantine',
  'Blida',
  'Sétif',
  'Annaba',
  'Tizi Ouzou',
  'Béjaïa',
];

export const stats = [
  { label: 'Annonces actives', value: '12 480' },
  { label: 'Voisins vérifiés', value: '8 920' },
  { label: 'Wilayas couvertes', value: '48' },
  { label: 'Note moyenne', value: '4,8' },
];
