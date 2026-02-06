import type { Reason } from '@/types/booking';

export const reasons: Reason[] = [
  {
    id: 'vaccination',
    name: 'Vaccination',
    description: 'Annual vaccines, boosters, and preventive shots',
    icon: 'Syringe',
    category: 'Preventive Care',
  },
  {
    id: 'checkup',
    name: 'General Checkup',
    description: 'Routine health examination and wellness check',
    icon: 'Stethoscope',
    category: 'Preventive Care',
  },
  {
    id: 'grooming',
    name: 'Grooming',
    description: 'Bath, haircut, nail trimming, and ear cleaning',
    icon: 'Scissors',
    category: 'Grooming',
  },
  {
    id: 'dental',
    name: 'Dental Care',
    description: 'Teeth cleaning, dental examination, and oral health',
    icon: 'Smile',
    category: 'Dental',
  },
  {
    id: 'skin-issue',
    name: 'Skin Issues',
    description: 'Rashes, allergies, itching, and skin conditions',
    icon: 'AlertCircle',
    category: 'Medical',
  },
  {
    id: 'digestive',
    name: 'Digestive Problems',
    description: 'Vomiting, diarrhea, appetite changes',
    icon: 'Utensils',
    category: 'Medical',
  },
  {
    id: 'injury',
    name: 'Injury/Wound',
    description: 'Cuts, wounds, sprains, and physical injuries',
    icon: 'Bandage',
    category: 'Emergency',
  },
  {
    id: 'surgery',
    name: 'Surgery Consultation',
    description: 'Pre-surgery consultation and surgical procedures',
    icon: 'Activity',
    category: 'Surgery',
  },
  {
    id: 'neutering',
    name: 'Spay/Neuter',
    description: 'Sterilization surgery for pets',
    icon: 'Heart',
    category: 'Surgery',
  },
  {
    id: 'deworming',
    name: 'Deworming',
    description: 'Internal parasite treatment and prevention',
    icon: 'Bug',
    category: 'Preventive Care',
  },
  {
    id: 'flea-tick',
    name: 'Flea & Tick Treatment',
    description: 'External parasite treatment and prevention',
    icon: 'Shield',
    category: 'Preventive Care',
  },
  {
    id: 'eye-issue',
    name: 'Eye Problems',
    description: 'Eye infections, discharge, and vision issues',
    icon: 'Eye',
    category: 'Medical',
  },
];

export const reasonCategories = [
  'All',
  'Preventive Care',
  'Medical',
  'Grooming',
  'Dental',
  'Surgery',
  'Emergency',
];
