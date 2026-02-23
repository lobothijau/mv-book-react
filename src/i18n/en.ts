export const en = {
  common: {
    continue: 'Continue',
    back: 'Back',
    confirmBooking: 'Confirm Booking',
    today: 'Today',
    tomorrow: 'Tomorrow',
    slotsAvailable: '{count} slots available',
    reasonsSelected: '{count} reason selected',
    reasonsSelectedPlural: '{count} reasons selected',
  },

  app: {
    brand: 'ModernVet',
    steps: {
      basicInfo: 'Basic Info',
      chooseSlot: 'Choose Slot',
      verify: 'Verify',
      confirmed: 'Confirmed',
    },
  },

  patient: {
    title: "Let's get started",
    subtitle: 'Tell us about you and your pet',
    phoneLabel: 'Phone Number',
    phonePlaceholder: '812 3456 7890',
    phoneHint: "We'll check if you have an existing account",
    edit: 'Edit',
    registeredMessage: 'This phone number is already registered with modernvet',
    downloadApp: 'Download modernvet App',
    downloadAppSubtitle: 'Scan the QR code below to download and login with your phone number',
    enterDifferentPhone: 'Enter different phone number',
  },

  otp: {
    title: 'Verify your number',
    subtitle: 'One last step before we confirm your booking',
    verifyTitle: 'Verify your phone number',
    verifySubtitle: "We've sent a verification code to",
    enterCode: 'Enter verification code',
    codeSentTo: 'Verification code sent via SMS to',
    codeSentGeneric: 'We sent a 6-digit code to your phone',
    verified: 'OTP verified successfully.',
    resend: "Didn't get the code?",
    resendAction: 'Send again.',
  },

  name: {
    label: 'What is your name?',
    placeholder: 'Your name',
  },

  species: {
    title: 'What type of pet do you have?',
    subtitle: "Select your pet's species",
    cat: 'Cat',
    dog: 'Dog',
    bird: 'Bird',
    'guinea-pig': 'Guinea Pig',
    rabbit: 'Rabbit',
    fish: 'Fish',
    ferret: 'Ferret',
    turtle: 'Turtle',
    marsupial: 'Marsupial',
    rodent: 'Rodent',
    snake: 'Snake',
    lizard: 'Lizard',
    other: 'Other',
  },

  petName: {
    label: "What's your pet's name?",
    labelFallback: "What's your pet's name?",
    placeholder: 'e.g., Milo, Bruno, Whiskers...',
  },

  myPet: {
    title: 'Which pet are you booking for?',
    subtitle: 'Select from your registered pets',
  },

  reasons: {
    title: 'What brings you in?',
    subtitle: 'Select one or more reasons for your visit',
    searchPlaceholder: 'Search reasons',
    noResults: 'No reasons found matching your search',
    availableAllLocations: 'Available in all locations',
    // Categories
    all: 'All',
    preventiveCare: 'Preventive Care',
    medical: 'Medical',
    grooming: 'Grooming',
    dental: 'Dental',
    surgery: 'Surgery',
    emergency: 'Emergency',
    // Reason names
    vaccination: 'Vaccination',
    vaccinationDesc: 'Annual vaccines, boosters, and preventive shots',
    checkup: 'General Checkup',
    checkupDesc: 'Routine health examination and wellness check',
    groomingName: 'Grooming',
    groomingDesc: 'Bath, haircut, nail trimming, and ear cleaning',
    dentalCare: 'Dental Care',
    dentalCareDesc: 'Teeth cleaning, dental examination, and oral health',
    skinIssues: 'Skin Issues',
    skinIssuesDesc: 'Rashes, allergies, itching, and skin conditions',
    digestive: 'Digestive Problems',
    digestiveDesc: 'Vomiting, diarrhea, appetite changes',
    injury: 'Injury/Wound',
    injuryDesc: 'Cuts, wounds, sprains, and physical injuries',
    surgeryConsult: 'Surgery Consultation',
    surgeryConsultDesc: 'Pre-surgery consultation and surgical procedures',
    spayNeuter: 'Spay/Neuter',
    spayNeuterDesc: 'Sterilization surgery for pets',
    deworming: 'Deworming',
    dewormingDesc: 'Internal parasite treatment and prevention',
    fleaTick: 'Flea & Tick Treatment',
    fleaTickDesc: 'External parasite treatment and prevention',
    eyeProblems: 'Eye Problems',
    eyeProblemsDesc: 'Eye infections, discharge, and vision issues',
  },

  slot: {
    backToBasicInfo: 'Back to basic info',
    title: 'Choose your slot',
    subtitle: 'Select a convenient time for your appointment',
    selectDate: 'Select Date',
    availableDoctors: 'Available Doctors',
    branch: 'Branch:',
    allBranches: 'All branches',
    visitType: 'Visit Type:',
    sortByDistance: 'Sort doctors by closest distance',
    enterLocation: 'Enter your location to see the closest doctors first',
    locationPlaceholder: 'Enter your location',
    generalPractitioner: 'General Practitioner',
  },

  vet: {
    title: 'Choose your vet',
    subtitle: 'Select a clinic, date, and time for your appointment',
    selectClinic: 'Select a clinic',
    selectClinicPlaceholder: 'Select a clinic...',
    findingNearest: 'Finding nearest clinic...',
    nearestToYou: 'Nearest to your location',
    selectDate: 'Select a date',
    availableVets: 'Available veterinarians',
    generalPractitioner: 'General practitioner',
    selectTime: 'Select a time',
  },

  success: {
    title: 'Booking Confirmed!',
    subtitle: "We've sent a confirmation to {phone}",
    pet: 'Pet',
    veterinarian: 'Veterinarian',
    location: 'Location',
    date: 'Date',
    time: 'Time',
    reasonsForVisit: 'Reasons for visit',
    bookAnother: 'Book Another Appointment',
  },
} as const;

type DeepStringify<T> = {
  [K in keyof T]: T[K] extends string ? string : DeepStringify<T[K]>;
};

export type TranslationKeys = DeepStringify<typeof en>;
