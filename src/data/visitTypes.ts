import type { VisitType } from '@/types/booking';

export const visitTypes: VisitType[] = [
  {
    id: 'general',
    name: 'General Consultation',
    description: 'Consultations for any immediate health concerns',
  },
  {
    id: 'vaccination',
    name: 'Vaccination',
    description: 'Annual vaccines, boosters, and preventive shots',
  },
  {
    id: 'grooming',
    name: 'Grooming',
    description: 'Bath, haircut, nail trimming, and ear cleaning',
  },
  {
    id: 'dental',
    name: 'Dental Care',
    description: 'Teeth cleaning, dental examination, and oral health',
  },
  {
    id: 'surgery',
    name: 'Surgery',
    description: 'Surgical procedures and pre-surgery consultations',
  },
  {
    id: 'checkup',
    name: 'General Checkup',
    description: 'Routine health examination and wellness check',
  },
];
