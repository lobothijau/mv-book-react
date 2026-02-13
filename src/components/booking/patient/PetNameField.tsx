import { useTranslation } from '@/i18n';

interface PetNameFieldProps {
  value: string;
  onChange: (name: string) => void;
  species: string | null;
}

export function PetNameField({ value, onChange }: PetNameFieldProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-2" data-waterfall-step>
      <label className="text-base font-bold text-foreground">
        {t.petName.label}
      </label>
      <input
        type="text"
        placeholder={t.petName.placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-lg border border-placeholder bg-white px-4 text-base text-foreground placeholder:text-placeholder focus:border-primary focus:outline-none"
      />
    </div>
  );
}
