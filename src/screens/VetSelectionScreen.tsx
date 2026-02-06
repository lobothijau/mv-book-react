import { useEffect } from 'react';
import { ClinicSelect, DateSelector, VetCard } from '@/components/booking/vet';
import { useBookingStore } from '@/stores/bookingStore';
import { useBookingForm } from '@/hooks/useBookingForm';
import { useGeolocation } from '@/hooks/useGeolocation';
import { getVetsByClinic } from '@/data/vets';
import { Button } from '@/components/ui/Button';
import { Label } from '@/components/ui/Label';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useTranslation } from '@/i18n';

export function VetSelectionScreen() {
  const store = useBookingStore();
  const { canProceedFromVetSelection, goToNextScreen, goToPreviousScreen } = useBookingForm();
  const { nearestClinic, isLoading: isLoadingLocation, location } = useGeolocation();
  const { t } = useTranslation();

  const selectedClinicId = store.selectedClinicId;
  const setSelectedClinicId = store.setSelectedClinicId;

  useEffect(() => {
    if (nearestClinic && !selectedClinicId) {
      setSelectedClinicId(nearestClinic.id);
    }
  }, [nearestClinic, selectedClinicId, setSelectedClinicId]);

  const vets = store.selectedClinicId ? getVetsByClinic(store.selectedClinicId) : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{t.vet.title}</h1>
        <p className="text-muted-foreground mt-1">
          {t.vet.subtitle}
        </p>
      </div>

      <ClinicSelect
        value={store.selectedClinicId}
        onChange={store.setSelectedClinicId}
        nearestClinic={nearestClinic}
        isLoadingLocation={isLoadingLocation}
        userLocation={location}
      />

      {store.selectedClinicId && (
        <>
          <DateSelector
            value={store.selectedDate}
            onChange={store.setSelectedDate}
          />

          <div className="space-y-3">
            <Label className="text-base font-medium">{t.vet.availableVets}</Label>
            {vets.map((vet) => (
              <VetCard
                key={vet.id}
                vet={vet}
                selectedDate={store.selectedDate}
                isSelected={store.selectedVetId === vet.id}
                selectedTimeSlotId={store.selectedTimeSlotId}
                onSelectVet={() => store.setSelectedVetId(vet.id)}
                onSelectTimeSlot={store.setSelectedTimeSlotId}
              />
            ))}
          </div>
        </>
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
          disabled={!canProceedFromVetSelection}
          className="flex-1 h-12"
          size="lg"
        >
          {store.isExistingUser ? t.common.confirmBooking : t.common.continue}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
