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

  const canProceedFromSlot = useMemo(() => {
    return store.selectedTimeSlotId !== null;
  }, [store.selectedTimeSlotId]);

  const canProceedFromOtp = useMemo(() => {
    return store.otp.length === 6;
  }, [store.otp]);

  const goToNextScreen = () => {
    switch (store.currentScreen) {
      case 'patient':
        store.setCurrentScreen('choose-slot');
        break;
      case 'choose-slot':
        store.setCurrentScreen('otp');
        break;
      case 'otp':
        store.setCurrentScreen('success');
        break;
    }
  };

  const goToPreviousScreen = () => {
    switch (store.currentScreen) {
      case 'choose-slot':
        store.setCurrentScreen('patient');
        break;
      case 'otp':
        store.setCurrentScreen('choose-slot');
        break;
      case 'success':
        store.setCurrentScreen('otp');
        break;
    }
  };

  return {
    canProceedFromPatient,
    canProceedFromSlot,
    canProceedFromOtp,
    goToNextScreen,
    goToPreviousScreen,
  };
}
