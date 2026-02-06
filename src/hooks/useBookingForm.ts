import { useMemo } from 'react';
import { useBookingStore } from '@/stores/bookingStore';

export function useBookingForm() {
  const store = useBookingStore();

  const canProceedFromPatient = useMemo(() => {
    if (!store.phone || store.phone.length < 10) return false;

    if (store.isExistingUser === null) return false;

    if (store.isExistingUser) {
      return store.otp.length === 6 && store.selectedPetId !== null;
    }

    return store.newPetSpecies !== null && store.newPetName.trim().length > 0;
  }, [
    store.phone,
    store.isExistingUser,
    store.otp,
    store.selectedPetId,
    store.newPetSpecies,
    store.newPetName,
  ]);

  const canProceedFromReasons = useMemo(() => {
    return store.selectedReasons.length > 0;
  }, [store.selectedReasons]);

  const canProceedFromVetSelection = useMemo(() => {
    return (
      store.selectedClinicId !== null &&
      store.selectedVetId !== null &&
      store.selectedTimeSlotId !== null
    );
  }, [store.selectedClinicId, store.selectedVetId, store.selectedTimeSlotId]);

  const canProceedFromOtp = useMemo(() => {
    return store.otp.length === 6;
  }, [store.otp]);

  const goToNextScreen = () => {
    switch (store.currentScreen) {
      case 'patient':
        store.setCurrentScreen('reasons');
        break;
      case 'reasons':
        store.setCurrentScreen('vet-selection');
        break;
      case 'vet-selection':
        if (!store.isExistingUser) {
          store.setCurrentScreen('otp');
        } else {
          store.setCurrentScreen('success');
        }
        break;
      case 'otp':
        store.setCurrentScreen('success');
        break;
    }
  };

  const goToPreviousScreen = () => {
    switch (store.currentScreen) {
      case 'reasons':
        store.setCurrentScreen('patient');
        break;
      case 'vet-selection':
        store.setCurrentScreen('reasons');
        break;
      case 'otp':
        store.setCurrentScreen('vet-selection');
        break;
      case 'success':
        if (!store.isExistingUser) {
          store.setCurrentScreen('otp');
        } else {
          store.setCurrentScreen('vet-selection');
        }
        break;
    }
  };

  return {
    canProceedFromPatient,
    canProceedFromReasons,
    canProceedFromVetSelection,
    canProceedFromOtp,
    goToNextScreen,
    goToPreviousScreen,
  };
}
