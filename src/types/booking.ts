export type Species = 'cat' | 'dog' | 'bird' | 'guinea-pig' | 'rabbit' | 'fish' | 'ferret' | 'turtle' | 'marsupial' | 'rodent' | 'snake' | 'lizard' | 'other';

export interface Pet {
  id: string;
  name: string;
  species: Species;
  ownerId: string;
}

export interface User {
  id: string;
  phone: string;
  email: string;
  name: string;
  pets: Pet[];
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
}

export interface VisitType {
  id: string;
  name: string;
  description: string;
}

export interface Vet {
  id: string;
  name: string;
  clinicId: string;
  branchName: string;
  avatar: string;
  specializations: string[];
}

export interface TimeSlot {
  id: string;
  vetId: string;
  date: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export interface Reason {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
}

export type ScreenType = 'patient' | 'choose-slot' | 'otp' | 'success';

export interface BookingState {
  // Patient
  phone: string;
  isExistingUser: boolean | null;
  otp: string;
  selectedPetId: string | null;
  existingUser: User | null;
  newUserName: string;
  newPetSpecies: Species | null;
  newPetName: string;

  // Choose Slot
  selectedBranchId: string | null;
  selectedVisitTypeId: string | null;
  sortByDistance: boolean;
  locationAddress: string;
  selectedClinicId: string | null;
  selectedDate: Date;
  selectedVetId: string | null;
  selectedTimeSlotId: string | null;

  // Navigation
  currentScreen: ScreenType;

  // Actions
  setPhone: (phone: string) => void;
  setIsExistingUser: (isExisting: boolean | null) => void;
  setOtp: (otp: string) => void;
  setSelectedPetId: (petId: string | null) => void;
  setExistingUser: (user: User | null) => void;
  setNewUserName: (name: string) => void;
  setNewPetSpecies: (species: Species | null) => void;
  setNewPetName: (name: string) => void;
  setSelectedBranchId: (branchId: string | null) => void;
  setSelectedVisitTypeId: (visitTypeId: string | null) => void;
  setSortByDistance: (sort: boolean) => void;
  setLocationAddress: (address: string) => void;
  setSelectedClinicId: (clinicId: string | null) => void;
  setSelectedDate: (date: Date) => void;
  setSelectedVetId: (vetId: string | null) => void;
  setSelectedTimeSlotId: (timeSlotId: string | null) => void;
  setCurrentScreen: (screen: ScreenType) => void;
  reset: () => void;
}
