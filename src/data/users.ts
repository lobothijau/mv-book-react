import type { User } from '@/types/booking';

export const mockUsers: User[] = [
  {
    id: 'user-1',
    phone: '+6281234567890',
    email: 'bagus@modernvet.co',
    name: 'Bagus',
    pets: [
      {
        id: 'pet-1',
        name: 'Milo',
        species: 'cat',
        ownerId: 'user-1',
      },
      {
        id: 'pet-2',
        name: 'Bruno',
        species: 'dog',
        ownerId: 'user-1',
      },
    ],
  },
];

export function findUserByPhone(phone: string): User | null {
  const normalizedPhone = phone.replace(/\s/g, '');
  return (
    mockUsers.find(
      (user) =>
        user.phone === normalizedPhone ||
        user.phone.endsWith(normalizedPhone.slice(-10))
    ) ?? null
  );
}
