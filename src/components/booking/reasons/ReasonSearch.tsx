import { FloatingInput } from '@/components/ui/FloatingInput';
import { Search } from 'lucide-react';
import { useTranslation } from '@/i18n';

interface ReasonSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ReasonSearch({ value, onChange }: ReasonSearchProps) {
  const { t } = useTranslation();

  return (
    <FloatingInput
      label={t.reasons.searchPlaceholder}
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      trailingIcon={<Search className="h-4 w-4" />}
    />
  );
}
