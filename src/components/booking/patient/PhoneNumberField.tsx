import { useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { Loader2, ArrowRight, Pencil } from 'lucide-react';
import { useTranslation } from '@/i18n';
import { cn } from '@/utils/cn';

interface PhoneNumberFieldProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onReset?: () => void;
  isLoading?: boolean;
  isVerified?: boolean;
  isRegistered?: boolean | null;
  children?: ReactNode;
}

export function PhoneNumberField({
  value,
  onChange,
  onSubmit,
  onReset,
  isLoading = false,
  isVerified = false,
  isRegistered = null,
  children,
}: PhoneNumberFieldProps) {
  const [displayValue, setDisplayValue] = useState('');
  const [isEditing, setIsEditing] = useState(false);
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

  const handleEdit = () => {
    setIsEditing(true);
  };

  const phoneDisabled = isVerified && !isEditing;
  const showVerifiedState = isVerified && !isEditing;

  return (
    <div
      className="flex flex-col gap-6 p-4 border border-[#E6E9EC] rounded-lg"
      data-waterfall-step
    >
      <div className="flex flex-col gap-4">
        {/* Phone number section */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <label className="font-bold text-foreground text-base">
              {t.patient.phoneLabel}
            </label>
            {showVerifiedState && isRegistered === false && (
              <button
                onClick={handleEdit}
                className="flex items-center gap-1 font-bold text-primary text-xs"
              >
                <Pencil className="w-3 h-3" />
                {t.patient.edit}
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <div
              className={cn(
                'flex items-center gap-1 px-[9px] py-3 rounded-lg',
                showVerifiedState
                  ? 'bg-primary-light'
                  : 'border border-placeholder'
              )}
            >
              <span className="text-base leading-6" style={{ letterSpacing: '-0.04em' }}>
                🇮🇩
              </span>
              <span className="text-foreground text-base">+62</span>
            </div>
            <div className="relative flex-1">
              <input
                type="tel"
                placeholder={t.patient.phonePlaceholder}
                value={displayValue}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                disabled={phoneDisabled}
                className={cn(
                  'px-4 focus:border-primary rounded-lg focus:outline-none w-full h-12 text-foreground placeholder:text-placeholder text-base',
                  showVerifiedState
                    ? 'bg-primary-light pr-10'
                    : 'border border-placeholder bg-white'
                )}
              />
              {showVerifiedState && (
                <svg
                  className="top-1/2 right-3 absolute w-6 h-6 -translate-y-1/2"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle cx="12" cy="12" r="10" fill="#007AB4" />
                  <path
                    d="M8 12l3 3 5-5"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          </div>
        </div>

        {/* Registered user: info message */}
        {showVerifiedState && isRegistered === true && (
          <>
            <div className="flex items-center gap-1 bg-[#E7FFFF] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.15)] p-4 rounded-lg">
              <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="#007AB4" />
                <text x="12" y="16.5" textAnchor="middle" fill="white" fontSize="14" fontWeight="700" fontFamily="Nunito Sans, sans-serif">i</text>
              </svg>
              <p className="text-foreground text-sm">
                {t.patient.registeredMessage}
              </p>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-col items-center gap-[3px] text-center">
                <h3 className="font-bold text-foreground text-base">
                  {t.patient.downloadApp}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {t.patient.downloadAppSubtitle}
                </p>
              </div>
              <img
                src="/images/qr-placeholder.png"
                alt="QR Code"
                className="border-[#E6E9EC] border-2 rounded-lg w-32 h-32"
              />
              <img
                src="/images/store-badges.svg"
                alt="Download on App Store and Google Play"
                className="h-10"
              />
            </div>
          </>
        )}

        {/* Not registered: additional form fields from parent */}
        {showVerifiedState && isRegistered === false && children}
      </div>

      {/* Initial state: Continue button */}
      {!isVerified && (
        <Button
          onClick={onSubmit}
          disabled={value.length < 10 || isLoading}
          className="gap-1 rounded-lg w-full h-11 font-normal text-base"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              {t.common.continue}
              <ArrowRight className="w-6 h-6" />
            </>
          )}
        </Button>
      )}

      {/* Editing state: re-submit button */}
      {isEditing && (
        <Button
          onClick={() => {
            setIsEditing(false);
            onSubmit();
          }}
          disabled={value.length < 10 || isLoading}
          className="gap-1 rounded-lg w-full h-11 font-normal text-base"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              {t.common.continue}
              <ArrowRight className="w-6 h-6" />
            </>
          )}
        </Button>
      )}

      {/* Registered state: Enter different phone button */}
      {showVerifiedState && isRegistered === true && (
        <Button
          onClick={onReset}
          className="gap-1 rounded-lg w-full h-11 font-normal text-base"
        >
          <ArrowRight className="w-6 h-6 rotate-180" />
          {t.patient.enterDifferentPhone}
        </Button>
      )}

      {/* Not registered state: Continue button */}
      {showVerifiedState && isRegistered === false && (
        <Button
          onClick={onSubmit}
          disabled={value.length < 10 || isLoading}
          className="gap-1 rounded-lg w-full h-11 font-normal text-base"
        >
          {t.common.continue}
          <ArrowRight className="w-6 h-6" />
        </Button>
      )}
    </div>
  );
}
