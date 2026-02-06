import { Label } from '@/components/ui/Label';
import { cn } from '@/utils/cn';
import { speciesOptions } from '@/data/species';
import type { Pet } from '@/types/booking';
import { useTranslation } from '@/i18n';

interface MyPetFieldProps {
  pets: Pet[];
  selectedPetId: string | null;
  onSelect: (petId: string) => void;
}

export function MyPetField({ pets, selectedPetId, onSelect }: MyPetFieldProps) {
  const getSpeciesEmoji = (species: string) => {
    const option = speciesOptions.find((s) => s.id === species);
    return option?.emoji || '';
  };

  const { t } = useTranslation();

  return (
    <div className="space-y-2" data-waterfall-step>
      <Label className="text-base font-medium">{t.myPet.title}</Label>
      <p className="text-sm text-muted-foreground">
        {t.myPet.subtitle}
      </p>
      <div className="flex gap-3 overflow-x-auto py-3 -mx-1 px-1 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {pets.map((pet) => (
          <button
            key={pet.id}
            onClick={() => onSelect(pet.id)}
            className={cn(
              'flex flex-col items-center gap-2 p-4 rounded-xl border transition-all min-w-[100px] snap-start',
              selectedPetId === pet.id
                ? 'border-primary bg-accent shadow-sm'
                : 'border-input hover:border-primary bg-card'
            )}
          >
            <span className="text-3xl">{getSpeciesEmoji(pet.species)}</span>
            <span className="text-sm font-medium text-foreground">{pet.name}</span>
            <span className="text-xs text-muted-foreground capitalize">{pet.species}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
