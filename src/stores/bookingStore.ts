import { create } from 'zustand';
import type { BookingState, Species, ScreenType, User } from '@/types/booking';

const initialState = {
  phone: '',
  isExistingUser: null,
  otp: '',
  selectedPetId: null,
  existingUser: null,
  newUserName: '',
  newPetSpecies: null,
  newPetName: '',
  selectedBranchId: null,
  selectedVisitTypeId: null,
  sortByDistance: false,
  locationAddress: '',
  selectedClinicId: null,
  selectedDate: new Date(),
  selectedVetId: null,
  selectedTimeSlotId: null,
  currentScreen: 'patient' as ScreenType,
};

export const useBookingStore = create<BookingState>((set) => ({
  ...initialState,

  setPhone: (phone: string) => set({ phone }),
  setIsExistingUser: (isExisting: boolean | null) =>
    set({ isExistingUser: isExisting }),
  setOtp: (otp: string) => set({ otp }),
  setSelectedPetId: (petId: string | null) => set({ selectedPetId: petId }),
  setExistingUser: (user: User | null) => set({ existingUser: user }),
  setNewUserName: (name: string) => set({ newUserName: name }),
  setNewPetSpecies: (species: Species | null) => set({ newPetSpecies: species }),
  setNewPetName: (name: string) => set({ newPetName: name }),

  setSelectedBranchId: (branchId: string | null) =>
    set({ selectedBranchId: branchId, selectedVetId: null, selectedTimeSlotId: null }),
  setSelectedVisitTypeId: (visitTypeId: string | null) =>
    set({ selectedVisitTypeId: visitTypeId }),
  setSortByDistance: (sort: boolean) => set({ sortByDistance: sort }),
  setLocationAddress: (address: string) => set({ locationAddress: address }),

  setSelectedClinicId: (clinicId: string | null) =>
    set({ selectedClinicId: clinicId, selectedVetId: null, selectedTimeSlotId: null }),
  setSelectedDate: (date: Date) =>
    set({ selectedDate: date, selectedTimeSlotId: null }),
  setSelectedVetId: (vetId: string | null) =>
    set({ selectedVetId: vetId, selectedTimeSlotId: null }),
  setSelectedTimeSlotId: (timeSlotId: string | null) =>
    set({ selectedTimeSlotId: timeSlotId }),

  setCurrentScreen: (screen: ScreenType) => set({ currentScreen: screen }),

  reset: () => set(initialState),
}));
