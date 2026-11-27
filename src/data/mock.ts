export type Profil = 'agence' | 'prestataire' | 'particulier';

export interface StatItem {
  id: string;
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  accent: string;
}

export interface Intervention {
  id: string;
  titre: string;
  logement: string;
  type: string;
  urgence: 'faible' | 'moyenne' | 'haute' | 'critique';
  statut: string;
  montant: string;
  date: string;
  image: string;
  prestataire: string;
  confiance: number;
}

export interface Prestataire {
  id: string;
  nom: string;
  metier: string;
  zone: string;
  disponibilite: string;
  confiance: number;
  image: string;
  avis: number;
}

export interface Message {
  id: string;
  auteur: string;
  role: string;
  apercu: string;
  heure: string;
  nonLu: boolean;
  avatar: string;
}

export interface Creneau {
  id: string;
  titre: string;
  heure: string;
  jour: string;
  couleur: string;
}

export interface ChartPoint {
  mois: string;
  interventions: number;
  devis: number;
  revenus: number;
}

export const statsAgence: StatItem[] = [
  { id: '1', label: 'Interventions actives', value: '47', delta: '+12%', positive: true, accent: '#4A90E2' },
  { id: '2', label: 'Devis en attente', value: '18', delta: '+5%', positive: true, accent: '#D2B48C' },
  { id: '3', label: 'Fonds sous séquestre', value: '84,2 k€', delta: '+18%', positive: true, accent: '#355E3B' },
  { id: '4', label: 'Indice confiance moyen', value: '4,7', delta: '+0,3', positive: true, accent: '#7D7D7D' },
];

export const statsPrestataire: StatItem[] = [
  { id: '1', label: 'Missions assignées', value: '12', delta: '+3', positive: true, accent: '#4A90E2' },
  { id: '2', label: 'Devis à envoyer', value: '5', delta: '-1', positive: false, accent: '#D2B48C' },
  { id: '3', label: 'Paiements reçus', value: '9,4 k€', delta: '+22%', positive: true, accent: '#355E3B' },
  { id: '4', label: 'Mon indice confiance', value: '4,9', delta: '+0,1', positive: true, accent: '#7D7D7D' },
];

export const statsParticulier: StatItem[] = [
  { id: '1', label: 'Mes demandes', value: '3', delta: '+1', positive: true, accent: '#4A90E2' },
  { id: '2', label: 'Devis reçus', value: '7', delta: '+2', positive: true, accent: '#D2B48C' },
  { id: '3', label: 'Paiements en cours', value: '1,2 k€', delta: '0%', positive: true, accent: '#355E3B' },
  { id: '4', label: 'Interventions terminées', value: '8', delta: '+2', positive: true, accent: '#7D7D7D' },
];

export const interventions: Intervention[] = [
  {
    id: 'INT-2401',
    titre: 'Fuite chaudière urgente',
    logement: '12 rue Alsace, Toulouse',
    type: 'Plomberie',
    urgence: 'critique',
    statut: 'Matching en cours',
    montant: '—',
    date: 'Aujourd\'hui',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80',
    prestataire: 'En recherche',
    confiance: 0,
  },
  {
    id: 'INT-2398',
    titre: 'Remise aux normes électriques',
    logement: '8 avenue Jean Jaurès, Toulouse',
    type: 'Électricité',
    urgence: 'haute',
    statut: 'Devis signé',
    montant: '2 480 €',
    date: 'Hier',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&q=80',
    prestataire: 'VoltTech Pro',
    confiance: 4.8,
  },
  {
    id: 'INT-2395',
    titre: 'Réfection peinture salon',
    logement: '45 chemin des Côtes, Blagnac',
    type: 'Peinture',
    urgence: 'faible',
    statut: 'Planifiée',
    montant: '1 150 €',
    date: '28 nov.',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80',
    prestataire: 'Atelier Couleurs',
    confiance: 4.6,
  },
  {
    id: 'INT-2390',
    titre: 'Entretien annuel climatisation',
    logement: '3 place du Capitole, Toulouse',
    type: 'Climatisation',
    urgence: 'moyenne',
    statut: 'Paiement séquestre',
    montant: '320 €',
    date: '25 nov.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    prestataire: 'ClimaSud',
    confiance: 4.9,
  },
  {
    id: 'INT-2384',
    titre: 'Remplacement serrure porte',
    logement: '67 bd Lazare Carnot, Toulouse',
    type: 'Serrurerie',
    urgence: 'haute',
    statut: 'Terminée',
    montant: '185 €',
    date: '22 nov.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
    prestataire: 'Clés Express 31',
    confiance: 4.7,
  },
];

export const prestataires: Prestataire[] = [
  {
    id: 'p1',
    nom: 'VoltTech Pro',
    metier: 'Électricité',
    zone: 'Toulouse · 12 km',
    disponibilite: 'Disponible demain',
    confiance: 4.8,
    avis: 126,
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&q=80',
  },
  {
    id: 'p2',
    nom: 'Plombier Occitanie',
    metier: 'Plomberie',
    zone: 'Toulouse · 5 km',
    disponibilite: 'Disponible aujourd\'hui',
    confiance: 4.9,
    avis: 203,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&q=80',
  },
  {
    id: 'p3',
    nom: 'Atelier Couleurs',
    metier: 'Peinture',
    zone: 'Blagnac · 8 km',
    disponibilite: 'Sous 48 h',
    confiance: 4.6,
    avis: 87,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80',
  },
  {
    id: 'p4',
    nom: 'ClimaSud',
    metier: 'Climatisation',
    zone: 'Toulouse · 15 km',
    disponibilite: 'Disponible lundi',
    confiance: 4.9,
    avis: 154,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
  },
];

export const messages: Message[] = [
  {
    id: 'm1',
    auteur: 'VoltTech Pro',
    role: 'Prestataire',
    apercu: 'Le devis est prêt pour la signature électronique.',
    heure: '09:42',
    nonLu: true,
    avatar: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=100&q=80',
  },
  {
    id: 'm2',
    auteur: 'Agence Habitat+',
    role: 'Agence',
    apercu: 'Pouvez-vous confirmer le créneau de mardi ?',
    heure: '08:15',
    nonLu: true,
    avatar: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&q=80',
  },
  {
    id: 'm3',
    auteur: 'Marie Dupont',
    role: 'Particulier',
    apercu: 'Merci, l\'intervention s\'est très bien passée.',
    heure: 'Hier',
    nonLu: false,
    avatar: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&q=80',
  },
  {
    id: 'm4',
    auteur: 'ClimaSud',
    role: 'Prestataire',
    apercu: 'Photos avant/après envoyées dans le dossier.',
    heure: 'Hier',
    nonLu: false,
    avatar: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&q=80',
  },
];

export const planning: Creneau[] = [
  { id: 'c1', titre: 'Électricité · Jean Jaurès', heure: '09:00 – 11:30', jour: 'Lun', couleur: '#4A90E2' },
  { id: 'c2', titre: 'Peinture · Blagnac', heure: '14:00 – 17:00', jour: 'Mar', couleur: '#D2B48C' },
  { id: 'c3', titre: 'Climatisation · Capitole', heure: '10:00 – 12:00', jour: 'Mer', couleur: '#355E3B' },
  { id: 'c4', titre: 'Serrurerie · Carnot', heure: '08:30 – 09:30', jour: 'Jeu', couleur: '#7D7D7D' },
  { id: 'c5', titre: 'Plomberie · Alsace', heure: '15:00 – 16:30', jour: 'Ven', couleur: '#4A90E2' },
];

export const chartData: ChartPoint[] = [
  { mois: 'Juin', interventions: 28, devis: 34, revenus: 42 },
  { mois: 'Juil', interventions: 35, devis: 41, revenus: 51 },
  { mois: 'Août', interventions: 22, devis: 28, revenus: 33 },
  { mois: 'Sept', interventions: 41, devis: 48, revenus: 62 },
  { mois: 'Oct', interventions: 46, devis: 52, revenus: 71 },
  { mois: 'Nov', interventions: 53, devis: 61, revenus: 84 },
];

export const statutRepartition = [
  { name: 'Matching', value: 12, color: '#4A90E2' },
  { name: 'Devis', value: 18, color: '#D2B48C' },
  { name: 'Planifiées', value: 15, color: '#355E3B' },
  { name: 'Terminées', value: 32, color: '#7D7D7D' },
];

export const navItems = [
  { id: 'vue', label: 'Vue d\'ensemble' },
  { id: 'interventions', label: 'Interventions' },
  { id: 'matching', label: 'Matching' },
  { id: 'planning', label: 'Planning' },
  { id: 'messages', label: 'Messages' },
];

export const profilLabels: Record<Profil, string> = {
  agence: 'Agence Habitat+',
  prestataire: 'VoltTech Pro',
  particulier: 'Marie Dupont',
};
