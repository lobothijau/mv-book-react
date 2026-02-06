import { OtpVerification } from '@/components/booking/otp';
import { useBookingStore } from '@/stores/bookingStore';
import { useBookingForm } from '@/hooks/useBookingForm';
import { Button } from '@/components/ui/Button';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useTranslation } from '@/i18n';

export function OtpScreen() {
  const store = useBookingStore();
  const { canProceedFromOtp, goToNextScreen, goToPreviousScreen } = useBookingForm();
  const { t } = useTranslation();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">{t.otp.title}</h1>
        <p className="text-muted-foreground mt-1">
          {t.otp.subtitle}
        </p>
      </div>

      <OtpVerification
        phone={store.phone}
        value={store.otp}
        onChange={store.setOtp}
      />

      <div className="flex gap-3 pt-4">
        <Button
          onClick={goToPreviousScreen}
          variant="outline"
          className="h-12"
          size="lg"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t.common.back}
        </Button>
        <Button
          onClick={goToNextScreen}
          disabled={!canProceedFromOtp}
          className="flex-1 h-12"
          size="lg"
        >
          {t.common.confirmBooking}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
