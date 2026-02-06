import { useRef, useEffect } from 'react';
import { Label } from '@/components/ui/Label';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/i18n';

interface OtpFieldProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  phone?: string;
}

export function OtpField({ value, onChange, length = 6, phone }: OtpFieldProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const { t } = useTranslation();

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, char: string) => {
    if (!/^\d*$/.test(char)) return;

    const newValue = value.split('');
    newValue[index] = char;
    const updated = newValue.join('').slice(0, length);
    onChange(updated);

    if (char && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    onChange(pastedData);
    const lastIndex = Math.min(pastedData.length, length - 1);
    inputRefs.current[lastIndex]?.focus();
  };

  const isComplete = value.length === length;

  return (
    <div className="space-y-3" data-waterfall-step>
      <Label className="text-base font-medium">{t.otp.enterCode}</Label>
      {phone && (
        <p className="text-sm text-muted-foreground">
          {t.otp.codeSentTo} <span className="font-medium">{phone}</span>
        </p>
      )}
      {!phone && (
        <p className="text-sm text-muted-foreground">
          {t.otp.codeSentGeneric}
        </p>
      )}
      <div className="flex gap-2 mt-3">
        {Array.from({ length }).map((_, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={value[index] || ''}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            className={cn(
              'w-12 h-14 text-center text-2xl font-semibold rounded-lg border-2 outline-none transition-colors bg-background',
              value[index]
                ? isComplete
                  ? 'border-success text-foreground'
                  : 'border-primary text-foreground'
                : 'border-input text-foreground',
              'focus:border-primary focus:ring-0'
            )}
          />
        ))}
      </div>
      {isComplete && (
        <p className="text-xs text-success mt-1">{t.otp.verified}</p>
      )}
      {!isComplete && (
        <p className="text-xs text-muted-foreground mt-1">
          {t.otp.resend} <button className="text-primary font-medium underline">{t.otp.resendAction}</button>
        </p>
      )}
    </div>
  );
}
