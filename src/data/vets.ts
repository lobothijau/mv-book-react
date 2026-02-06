import type { Vet } from '@/types/booking';

import esterAvatar from '@/assets/ester-sembiring.jpg';
import anjaniAvatar from '@/assets/anjani-rajali.jpeg';
import reynaldoAvatar from '@/assets/reynaldo-kasendra.jpg';
import piterAvatar from '@/assets/piter kombo.jpeg';

export const vets: Vet[] = [
  {
    id: 'ester',
    name: 'drh. Ester Sembiring',
    clinicId: 'kemang',
    avatar: esterAvatar,
    specializations: ['General Practice', 'Surgery'],
  },
  {
    id: 'anjani',
    name: 'drh. Anjani Rajali',
    clinicId: 'kemang',
    avatar: anjaniAvatar,
    specializations: ['Dermatology', 'Internal Medicine'],
  },
  {
    id: 'reynaldo',
    name: 'drh. Reynaldo Kasendra',
    clinicId: 'radio-dalam',
    avatar: reynaldoAvatar,
    specializations: ['Exotic Animals', 'General Practice'],
  },
  {
    id: 'piter',
    name: 'drh. Piter Kombo',
    clinicId: 'kuningan',
    avatar: piterAvatar,
    specializations: ['Dentistry', 'Surgery'],
  },
];

export function getVetsByClinic(clinicId: string): Vet[] {
  // PIK shows all vets
  if (clinicId === 'pik') {
    return vets;
  }
  return vets.filter((vet) => vet.clinicId === clinicId);
}
