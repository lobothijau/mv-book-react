import { FloatingInput } from '@/components/ui/FloatingInput';
import { PawPrint } from 'lucide-react';
import { useTranslation, interpolate } from '@/i18n';

interface PetNameFieldProps {
  value: string;
  onChange: (name: string) => void;
  species: string | null;
}

export function PetNameField({ value, onChange, species }: PetNameFieldProps) {
  const { t } = useTranslation();

  const label = species
    ? interpolate(t.petName.label, { species })
    : t.petName.labelFallback;

  return (
    <div className="space-y-2" data-waterfall-step>
      <FloatingInput
        label={label}
        type="text"
        placeholder={t.petName.placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        leadingIcon={<PawPrint className="h-4 w-4" />}
      />
    </div>
  );
}
