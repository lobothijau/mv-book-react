import { format } from 'date-fns';
import { useBookingStore } from '@/stores/bookingStore';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { clinics } from '@/data/clinics';
import { vets } from '@/data/vets';
import { reasons } from '@/data/reasons';
import { speciesOptions } from '@/data/species';
import { getTimeSlotsForVet } from '@/data/timeslots';
import { CheckCircle2, Calendar, MapPin, Clock, User, Heart } from 'lucide-react';
import { useTranslation, interpolate } from '@/i18n';

export function SuccessScreen() {
  const store = useBookingStore();
  const { t } = useTranslation();

  const clinic = clinics.find((c) => c.id === store.selectedClinicId);
  const vet = vets.find((v) => v.id === store.selectedVetId);
  const selectedReasons = reasons.filter((r) => store.selectedReasons.includes(r.id));
  const timeSlots = vet ? getTimeSlotsForVet(vet.id, store.selectedDate) : [];
  const timeSlot = timeSlots.find((ts) => ts.id === store.selectedTimeSlotId);

  const getPetName = () => {
    if (store.isExistingUser && store.existingUser) {
      const pet = store.existingUser.pets.find((p) => p.id === store.selectedPetId);
      return pet?.name || 'Your pet';
    }
    return store.newPetName || 'Your pet';
  };

  const getPetSpecies = () => {
    if (store.isExistingUser && store.existingUser) {
      const pet = store.existingUser.pets.find((p) => p.id === store.selectedPetId);
      return pet?.species || null;
    }
    return store.newPetSpecies;
  };

  const getSpeciesEmoji = (species: string | null) => {
    if (!species) return '';
    const option = speciesOptions.find((s) => s.id === species);
    return option?.emoji || '';
  };

  const handleNewBooking = () => {
    store.reset();
  };

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-center">
        <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10 text-success" />
        </div>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-success">{t.success.title}</h1>
        <p className="text-muted-foreground mt-1">
          {interpolate(t.success.subtitle, { phone: store.phone })}
        </p>
      </div>

      <Card className="text-left shadow-md border-transparent">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-start gap-3">
            <Heart className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm text-muted-foreground">{t.success.pet}</p>
              <p className="font-medium text-foreground">
                {getSpeciesEmoji(getPetSpecies())} {getPetName()}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <User className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm text-muted-foreground">{t.success.veterinarian}</p>
              <p className="font-medium text-foreground">{vet?.name}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm text-muted-foreground">{t.success.location}</p>
              <p className="font-medium text-foreground">{clinic?.name}</p>
              <p className="text-sm text-muted-foreground">{clinic?.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm text-muted-foreground">{t.success.date}</p>
              <p className="font-medium text-foreground">
                {format(store.selectedDate, 'EEEE, MMMM d, yyyy')}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm text-muted-foreground">{t.success.time}</p>
              <p className="font-medium text-foreground">
                {timeSlot?.startTime} - {timeSlot?.endTime}
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-border">
            <p className="text-sm text-muted-foreground mb-2">{t.success.reasonsForVisit}</p>
            <div className="flex flex-wrap gap-2">
              {selectedReasons.map((reason) => (
                <span
                  key={reason.id}
                  className="px-2.5 py-1 bg-accent text-primary text-sm rounded-lg font-medium"
                >
                  {reason.name}
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleNewBooking} className="w-full h-12" size="lg">
        {t.success.bookAnother}
      </Button>
    </div>
  );
}
