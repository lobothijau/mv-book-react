import { Label } from '@/components/ui/Label';
import { speciesOptions } from '@/data/species';
import { cn } from '@/utils/cn';
import type { Species } from '@/types/booking';
import { useTranslation } from '@/i18n';

interface SpeciesFieldProps {
  value: Species | null;
  onChange: (species: Species) => void;
}

const speciesKeyMap: Record<string, keyof typeof import('@/i18n/en').en.species> = {
  cat: 'cat',
  dog: 'dog',
  goat: 'goat',
  bunny: 'bunny',
  turtle: 'turtle',
  snake: 'snake',
  fish: 'fish',
  bird: 'bird',
};

export function SpeciesField({ value, onChange }: SpeciesFieldProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-2" data-waterfall-step>
      <Label className="text-base font-medium">{t.species.title}</Label>
      <p className="text-sm text-muted-foreground">
        {t.species.subtitle}
      </p>
      <div className="flex gap-3 overflow-x-auto py-3 -mx-1 px-1 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {speciesOptions.map((species) => {
          const key = speciesKeyMap[species.id] || species.id;
          const name = (t.species as Record<string, string>)[key] || species.name;
          return (
            <button
              key={species.id}
              onClick={() => onChange(species.id)}
              className={cn(
                'flex flex-col items-center gap-2 p-4 rounded-xl border transition-all min-w-[80px] snap-start',
                value === species.id
                  ? 'border-primary bg-accent shadow-sm'
                  : 'border-input hover:border-primary bg-card'
              )}
            >
              <span className="text-3xl">{species.emoji}</span>
              <span className="text-sm font-medium text-foreground">{name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
