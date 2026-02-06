import { ReasonsList } from '@/components/booking/reasons';
import { useBookingStore } from '@/stores/bookingStore';
import { useBookingForm } from '@/hooks/useBookingForm';
import { Button } from '@/components/ui/Button';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useTranslation, interpolate } from '@/i18n';

export function ReasonsScreen() {
  const store = useBookingStore();
  const { canProceedFromReasons, goToNextScreen, goToPreviousScreen } = useBookingForm();
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{t.reasons.title}</h1>
        <p className="text-muted-foreground mt-1">
          {t.reasons.subtitle}
        </p>
      </div>

      <ReasonsList
        selectedReasons={store.selectedReasons}
        onToggleReason={store.toggleReason}
      />

      {store.selectedReasons.length > 0 && (
        <p className="text-sm text-primary">
          {interpolate(
            store.selectedReasons.length > 1
              ? t.common.reasonsSelectedPlural
              : t.common.reasonsSelected,
            { count: store.selectedReasons.length }
          )}
        </p>
      )}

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
          disabled={!canProceedFromReasons}
          className="flex-1 h-12"
          size="lg"
        >
          {t.common.continue}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
