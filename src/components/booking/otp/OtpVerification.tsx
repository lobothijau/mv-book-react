import { OtpField } from '../patient/OtpField';
import { Label } from '@/components/ui/Label';
import { useTranslation } from '@/i18n';

interface OtpVerificationProps {
  phone: string;
  value: string;
  onChange: (value: string) => void;
}

export function OtpVerification({ phone, value, onChange }: OtpVerificationProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-base font-medium">{t.otp.verifyTitle}</Label>
        <p className="text-sm text-muted-foreground mt-1">
          {t.otp.verifySubtitle} <span className="font-medium text-foreground">{phone}</span>
        </p>
      </div>
      <OtpField value={value} onChange={onChange} phone={phone} />
    </div>
  );
}
