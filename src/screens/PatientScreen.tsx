import { useState } from 'react';
import { WaterfallContainer } from '@/components/booking/WaterfallContainer';
import { WaterfallStep } from '@/components/booking/WaterfallStep';
import {
  PhoneNumberField,
  OtpField,
  SpeciesField,
  PetNameField,
  MyPetField,
} from '@/components/booking/patient';
import { useBookingStore } from '@/stores/bookingStore';
import { useUserLookup } from '@/hooks/useUserLookup';
import { useBookingForm } from '@/hooks/useBookingForm';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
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

  const showOtpField = phoneSubmitted && store.isExistingUser === true;
  const showMyPetField = showOtpField && store.otp.length === 6;
  const showSpeciesField = phoneSubmitted && store.isExistingUser === false;
  const showPetNameField = showSpeciesField && store.newPetSpecies !== null;

  return (
    <div className="space-y-8">
      <div className='text-center'>
        <h1 className="font-bold text-2xl">{t.patient.title}</h1>
        <p className="mt-1 text-muted-foreground">
          {t.patient.subtitle}
        </p>
      </div>

      <WaterfallContainer>
        <WaterfallStep isVisible={true}>
          <PhoneNumberField
            value={store.phone}
            onChange={store.setPhone}
            onSubmit={handlePhoneSubmit}
            isLoading={isLoading}
            isVerified={phoneSubmitted}
          />
        </WaterfallStep>

        <WaterfallStep isVisible={showOtpField}>
          <OtpField value={store.otp} onChange={store.setOtp} />
        </WaterfallStep>

        <WaterfallStep isVisible={showMyPetField}>
          {store.existingUser && (
            <MyPetField
              pets={store.existingUser.pets}
              selectedPetId={store.selectedPetId}
              onSelect={store.setSelectedPetId}
            />
          )}
        </WaterfallStep>

        <WaterfallStep isVisible={showSpeciesField}>
          <SpeciesField
            value={store.newPetSpecies}
            onChange={store.setNewPetSpecies}
          />
        </WaterfallStep>

        <WaterfallStep isVisible={showPetNameField}>
          <PetNameField
            value={store.newPetName}
            onChange={store.setNewPetName}
            species={store.newPetSpecies}
          />
        </WaterfallStep>
      </WaterfallContainer>

      <div className="pt-4">
        <Button
          onClick={goToNextScreen}
          disabled={!canProceedFromPatient}
          className="w-full h-12"
          size="lg"
        >
          {t.common.continue}
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
