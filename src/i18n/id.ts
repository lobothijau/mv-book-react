import type { TranslationKeys } from './en';

export const id: TranslationKeys = {
  common: {
    continue: 'Lanjutkan',
    back: 'Kembali',
    confirmBooking: 'Konfirmasi Booking',
    today: 'Hari Ini',
    tomorrow: 'Besok',
    slotsAvailable: '{count} slot tersedia',
    reasonsSelected: '{count} alasan dipilih',
    reasonsSelectedPlural: '{count} alasan dipilih',
  },

  app: {
    brand: 'ModernVet',
  },

  patient: {
    title: 'Mari kita mulai',
    subtitle: 'Ceritakan tentang kamu dan hewan peliharaanmu',
    phoneLabel: 'Nomor telepon',
    phonePlaceholder: '812345678910',
    phoneHint: 'Kami akan memeriksa apakah kamu sudah punya akun',
  },

  otp: {
    title: 'Verifikasi nomormu',
    subtitle: 'Satu langkah lagi sebelum kami konfirmasi bookingmu',
    verifyTitle: 'Verifikasi nomor telepon',
    verifySubtitle: 'Kami telah mengirim kode verifikasi ke',
    enterCode: 'Masukkan kode verifikasi',
    codeSentTo: 'Kode verifikasi dikirim via SMS ke',
    codeSentGeneric: 'Kami mengirim kode 6 digit ke teleponmu',
    verified: 'OTP berhasil diverifikasi.',
    resend: 'Tidak menerima kode?',
    resendAction: 'Kirim ulang.',
  },

  species: {
    title: 'Jenis hewan peliharaan apa?',
    subtitle: 'Pilih jenis hewan peliharaanmu',
    cat: 'Kucing',
    dog: 'Anjing',
    goat: 'Kambing',
    bunny: 'Kelinci',
    turtle: 'Kura-kura',
    snake: 'Ular',
    fish: 'Ikan',
    bird: 'Burung',
  },

  petName: {
    label: 'Nama {species}',
    labelFallback: 'Nama hewan peliharaan',
    placeholder: 'contoh: Milo, Bruno, Whiskers...',
  },

  myPet: {
    title: 'Untuk hewan peliharaan yang mana?',
    subtitle: 'Pilih dari hewan peliharaan terdaftarmu',
  },

  reasons: {
    title: 'Ada keperluan apa?',
    subtitle: 'Pilih satu atau lebih alasan kunjunganmu',
    searchPlaceholder: 'Cari alasan',
    noResults: 'Tidak ada alasan yang cocok dengan pencarianmu',
    availableAllLocations: 'Tersedia di semua lokasi',
    // Categories
    all: 'Semua',
    preventiveCare: 'Perawatan Preventif',
    medical: 'Medis',
    grooming: 'Grooming',
    dental: 'Gigi',
    surgery: 'Bedah',
    emergency: 'Darurat',
    // Reason names
    vaccination: 'Vaksinasi',
    vaccinationDesc: 'Vaksin tahunan, booster, dan suntikan pencegahan',
    checkup: 'Pemeriksaan Umum',
    checkupDesc: 'Pemeriksaan kesehatan rutin dan pengecekan kondisi',
    groomingName: 'Grooming',
    groomingDesc: 'Mandi, potong rambut, potong kuku, dan bersihkan telinga',
    dentalCare: 'Perawatan Gigi',
    dentalCareDesc: 'Pembersihan gigi, pemeriksaan gigi, dan kesehatan mulut',
    skinIssues: 'Masalah Kulit',
    skinIssuesDesc: 'Ruam, alergi, gatal, dan kondisi kulit',
    digestive: 'Masalah Pencernaan',
    digestiveDesc: 'Muntah, diare, perubahan nafsu makan',
    injury: 'Cedera/Luka',
    injuryDesc: 'Luka potong, luka, keseleo, dan cedera fisik',
    surgeryConsult: 'Konsultasi Bedah',
    surgeryConsultDesc: 'Konsultasi pra-operasi dan prosedur bedah',
    spayNeuter: 'Sterilisasi',
    spayNeuterDesc: 'Operasi sterilisasi untuk hewan peliharaan',
    deworming: 'Obat Cacing',
    dewormingDesc: 'Pengobatan dan pencegahan parasit internal',
    fleaTick: 'Perawatan Kutu',
    fleaTickDesc: 'Pengobatan dan pencegahan parasit eksternal',
    eyeProblems: 'Masalah Mata',
    eyeProblemsDesc: 'Infeksi mata, kotoran mata, dan masalah penglihatan',
  },

  vet: {
    title: 'Pilih dokter hewanmu',
    subtitle: 'Pilih klinik, tanggal, dan waktu untuk jadwalmu',
    selectClinic: 'Pilih klinik',
    selectClinicPlaceholder: 'Pilih klinik...',
    findingNearest: 'Mencari klinik terdekat...',
    nearestToYou: 'Terdekat dari lokasimu',
    selectDate: 'Pilih tanggal',
    availableVets: 'Dokter hewan tersedia',
    generalPractitioner: 'Dokter umum',
    selectTime: 'Pilih waktu',
  },

  success: {
    title: 'Booking Dikonfirmasi!',
    subtitle: 'Kami telah mengirim konfirmasi ke {phone}',
    pet: 'Hewan Peliharaan',
    veterinarian: 'Dokter Hewan',
    location: 'Lokasi',
    date: 'Tanggal',
    time: 'Waktu',
    reasonsForVisit: 'Alasan kunjungan',
    bookAnother: 'Booking Jadwal Lain',
  },
} as const;
