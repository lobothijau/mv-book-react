import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Loader2, ArrowRight, CheckCircle } from 'lucide-react';
import { useTranslation } from '@/i18n';
import { cn } from '@/utils/cn';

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

  return (
    <div
      className="flex flex-col gap-6 rounded-lg border border-[#E6E9EC] p-4"
      data-waterfall-step
    >
      <div className="flex flex-col gap-2">
        <label className="text-base font-bold text-foreground">
          {t.patient.phoneLabel}
        </label>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-placeholder px-[9px] py-3">
            <span className="text-base leading-6" style={{ letterSpacing: '-0.04em' }}>
              🇮🇩
            </span>
            <span className="text-base text-foreground">+62</span>
          </div>
          <div className="relative flex-1">
            <input
              type="tel"
              placeholder={t.patient.phonePlaceholder}
              value={displayValue}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              disabled={isVerified}
              className={cn(
                'h-12 w-full rounded-lg border border-placeholder bg-white px-4 text-base text-foreground placeholder:text-placeholder focus:border-primary focus:outline-none disabled:bg-secondary',
                isVerified && 'border-success'
              )}
            />
            {isVerified && (
              <CheckCircle className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-success" />
            )}
          </div>
        </div>
      </div>

      {!isVerified && (
        <Button
          onClick={onSubmit}
          disabled={value.length < 10 || isLoading}
          className="h-11 w-full gap-1 rounded-lg text-base font-normal"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              {t.common.continue}
              <ArrowRight className="h-6 w-6" />
            </>
          )}
        </Button>
      )}
    </div>
  );
}
