import { useState } from 'react';
import {
  PhoneNumberField,
  SpeciesField,
  PetNameField,
} from '@/components/booking/patient';
import { useBookingStore } from '@/stores/bookingStore';
import { useUserLookup } from '@/hooks/useUserLookup';
import { useBookingForm } from '@/hooks/useBookingForm';
import { useTranslation } from '@/i18n';

export function PatientScreen() {
  const store = useBookingStore();
  const { lookupUser, isLoading } = useUserLookup();
  const { canProceedFromPatient, goToNextScreen } = useBookingForm();
  const [phoneSubmitted, setPhoneSubmitted] = useState(false);
  const { t } = useTranslation();

  const handlePhoneSubmit = async () => {
    const user = await lookupUser(store.phone);
    setPhoneSubmitted(true);

    if (user) {
      store.setIsExistingUser(true);
      store.setExistingUser(user);
    } else {
      store.setIsExistingUser(false);
      store.setExistingUser(null);
    }
  };

  const handleReset = () => {
    setPhoneSubmitted(false);
    store.setPhone('');
    store.setIsExistingUser(null);
    store.setExistingUser(null);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-2xl font-bold">{t.patient.title}</h1>
        <p className="mt-1 text-muted-foreground">{t.patient.subtitle}</p>
      </div>

      <PhoneNumberField
        value={store.phone}
        onChange={store.setPhone}
        onSubmit={phoneSubmitted && store.isExistingUser === false ? goToNextScreen : handlePhoneSubmit}
        onReset={handleReset}
        isLoading={isLoading}
        isVerified={phoneSubmitted}
        isRegistered={phoneSubmitted ? store.isExistingUser : null}
      >
        {/* New user form fields rendered inside the card */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-base font-bold text-foreground">
              {t.name.label}
            </label>
            <input
              type="text"
              placeholder={t.name.placeholder}
              value={store.newUserName}
              onChange={(e) => store.setNewUserName(e.target.value)}
              className="h-12 w-full rounded-lg border border-placeholder bg-white px-4 text-base text-foreground placeholder:text-placeholder focus:border-primary focus:outline-none"
            />
          </div>
          <SpeciesField
            value={store.newPetSpecies}
            onChange={store.setNewPetSpecies}
          />
          {store.newPetSpecies !== null && (
            <PetNameField
              value={store.newPetName}
              onChange={store.setNewPetName}
              species={store.newPetSpecies}
            />
          )}
        </div>
      </PhoneNumberField>
    </div>
  );
}
