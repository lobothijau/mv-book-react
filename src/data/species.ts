import type { Species } from '@/types/booking';

export interface SpeciesOption {
  id: Species;
  name: string;
  emoji: string;
}

export const speciesOptions: SpeciesOption[] = [
  { id: 'cat', name: 'Cat', emoji: '🐱' },
  { id: 'dog', name: 'Dog', emoji: '🐕' },
  { id: 'goat', name: 'Goat', emoji: '🐐' },
  { id: 'bunny', name: 'Bunny', emoji: '🐰' },
  { id: 'turtle', name: 'Turtle', emoji: '🐢' },
  { id: 'snake', name: 'Snake', emoji: '🐍' },
  { id: 'fish', name: 'Fish', emoji: '🐟' },
  { id: 'bird', name: 'Bird', emoji: '🐦' },
];
