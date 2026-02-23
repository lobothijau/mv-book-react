import {
  DateSelector,
  BranchFilter,
  VisitTypeFilter,
  SortByDistance,
  DoctorCard,
} from '@/components/booking/slot';
import { useBookingStore } from '@/stores/bookingStore';
import { useBookingForm } from '@/hooks/useBookingForm';
import { vets } from '@/data/vets';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from '@/i18n';

export function ChooseSlotScreen() {
  const store = useBookingStore();
  const { canProceedFromSlot, goToNextScreen, goToPreviousScreen } = useBookingForm();
  const { t } = useTranslation();

  const filteredVets = store.selectedBranchId
    ? vets.filter((v) => v.clinicId === store.selectedBranchId)
    : vets;

  const handleSelectTimeSlot = (vetId: string, slotId: string) => {
    const vet = vets.find((v) => v.id === vetId);
    if (vet) {
      // Use the store's setState directly to batch all updates atomically
      useBookingStore.setState({
        selectedVetId: vetId,
        selectedClinicId: vet.clinicId,
        selectedTimeSlotId: slotId,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <button
          onClick={goToPreviousScreen}
          className="flex items-center gap-1 text-sm font-medium text-primary mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.slot.backToBasicInfo}
        </button>
        <div className="text-center">
          <h1 className="text-2xl font-bold">{t.slot.title}</h1>
          <p className="text-muted-foreground mt-1">{t.slot.subtitle}</p>
        </div>
      </div>

      <DateSelector value={store.selectedDate} onChange={store.setSelectedDate} />

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">{t.slot.availableDoctors}</h2>

        <BranchFilter value={store.selectedBranchId} onChange={store.setSelectedBranchId} />
        <VisitTypeFilter value={store.selectedVisitTypeId} onChange={store.setSelectedVisitTypeId} />

        <SortByDistance
          locationAddress={store.locationAddress}
          onLocationChange={store.setLocationAddress}
        />
      </div>

      <div className="space-y-3">
        {filteredVets.map((vet) => (
          <DoctorCard
            key={vet.id}
            vet={vet}
            selectedDate={store.selectedDate}
            selectedTimeSlotId={store.selectedTimeSlotId}
            onSelectTimeSlot={(slotId) => handleSelectTimeSlot(vet.id, slotId)}
          />
        ))}
      </div>

      <div className="pt-4">
        <Button
          onClick={goToNextScreen}
          disabled={!canProceedFromSlot}
          className="w-full h-12"
          size="lg"
        >
          {store.isExistingUser ? t.common.confirmBooking : t.common.continue}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
