import { useState } from 'react';
import { FloatingInput } from '@/components/ui/FloatingInput';
import { Button } from '@/components/ui/Button';
import { Loader2, CheckCircle } from 'lucide-react';
import { useTranslation } from '@/i18n';

interface PhoneNumberFieldProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isLoading?: boolean;
  isVerified?: boolean;
}

export function PhoneNumberField({
  value,
  onChange,
  onSubmit,
  isLoading = false,
  isVerified = false,
}: PhoneNumberFieldProps) {
  const [displayValue, setDisplayValue] = useState('');
  const { t } = useTranslation();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && value.length >= 10 && !isLoading && !isVerified) {
      onSubmit();
    }
  };

  const formatPhoneNumber = (input: string): string => {
    const numbers = input.replace(/\D/g, '');
    if (numbers.startsWith('0')) {
      return '+62' + numbers.slice(1);
    }
    if (numbers.startsWith('62')) {
      return '+' + numbers;
    }
    if (!numbers.startsWith('+')) {
      return '+62' + numbers;
    }
    return numbers;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setDisplayValue(raw);
    const formatted = formatPhoneNumber(raw);
    onChange(formatted);
  };

  const state = isVerified ? 'success' as const : 'default' as const;

  return (
    <div className="space-y-3" data-waterfall-step>
      <div className="flex gap-2">
        <div className="flex-1">
          <FloatingInput
            label={t.patient.phoneLabel}
            type="tel"
            placeholder={t.patient.phonePlaceholder}
            value={displayValue}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            disabled={isVerified}
            state={state}
            leadingIcon={
              <span className="text-sm font-medium text-foreground">+62</span>
            }
            trailingIcon={
              isVerified ? (
                <CheckCircle className="h-5 w-5 text-success" />
              ) : undefined
            }
          />
        </div>
        {!isVerified && (
          <Button
            onClick={onSubmit}
            disabled={value.length < 10 || isLoading}
            className="h-[52px] px-6"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              t.common.continue
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
