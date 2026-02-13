import type { Species } from '@/types/booking';

export interface SpeciesOption {
  id: Species;
  name: string;
  emoji: string;
}

export const speciesOptions: SpeciesOption[] = [
  { id: 'cat', name: 'Cat', emoji: '🐱' },
  { id: 'dog', name: 'Dog', emoji: '🐶' },
  { id: 'bird', name: 'Bird', emoji: '🦜' },
  { id: 'guinea-pig', name: 'Guinea Pig', emoji: '🐹' },
  { id: 'rabbit', name: 'Rabbit', emoji: '🐰' },
  { id: 'fish', name: 'Fish', emoji: '🐠' },
  { id: 'ferret', name: 'Ferret', emoji: '🦦' },
  { id: 'turtle', name: 'Turtle', emoji: '🐢' },
  { id: 'marsupial', name: 'Marsupial', emoji: '🦘' },
  { id: 'rodent', name: 'Rodent', emoji: '🐭' },
  { id: 'snake', name: 'Snake', emoji: '🐍' },
  { id: 'lizard', name: 'Lizard', emoji: '🦎' },
  { id: 'other', name: 'Other', emoji: '🐾' },
];
