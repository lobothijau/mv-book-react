import { useState, useMemo } from 'react';
import { Check, MapPin, ChevronDown, Loader2 } from 'lucide-react';
import { clinics } from '@/data/clinics';
import { cn } from '@/utils/cn';
import { Label } from '@/components/ui/Label';
import { calculateDistance, type Coordinates } from '@/utils/geolocation';
import type { Clinic } from '@/types/booking';
import { useTranslation } from '@/i18n';

interface ClinicSelectProps {
  value: string | null;
  onChange: (clinicId: string) => void;
  nearestClinic?: Clinic | null;
  isLoadingLocation?: boolean;
  userLocation?: Coordinates | null;
}

export function ClinicSelect({
  value,
  onChange,
  nearestClinic,
  isLoadingLocation,
  userLocation,
}: ClinicSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedClinic = clinics.find((c) => c.id === value);
  const { t } = useTranslation();

  const clinicsWithDistance = useMemo(() => {
    return clinics.map((clinic) => {
      const distance = userLocation
        ? calculateDistance(userLocation, {
            latitude: clinic.latitude,
            longitude: clinic.longitude,
          })
        : null;
      return { ...clinic, distance };
    }).sort((a, b) => {
      if (a.distance === null) return 1;
      if (b.distance === null) return -1;
      return a.distance - b.distance;
    });
  }, [userLocation]);

  const formatDistance = (distance: number | null): string => {
    if (distance === null) return '';
    if (distance < 1) {
      return `${Math.round(distance * 1000)}m`;
    }
    return `${distance.toFixed(1)}km`;
  };

  const getSelectedClinicDistance = () => {
    if (!selectedClinic || !userLocation) return null;
    return calculateDistance(userLocation, {
      latitude: selectedClinic.latitude,
      longitude: selectedClinic.longitude,
    });
  };

  return (
    <div className="space-y-2">
      <Label className="text-base font-medium">{t.vet.selectClinic}</Label>
      {isLoadingLocation && (
        <p className="text-sm text-muted-foreground flex items-center gap-2">
          <Loader2 className="h-3 w-3 animate-spin" />
          {t.vet.findingNearest}
        </p>
      )}
      {nearestClinic && !isLoadingLocation && value === nearestClinic.id && (
        <p className="text-sm text-primary flex items-center gap-1">
          <MapPin className="h-3 w-3" />
          {t.vet.nearestToYou}
        </p>
      )}

      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'w-full flex items-center justify-between px-4 py-3 rounded-lg border transition-colors text-left',
            isOpen ? 'border-primary border-2' : 'border-input hover:border-primary'
          )}
        >
          {selectedClinic ? (
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-primary shrink-0" />
              <div>
                <p className="font-medium text-foreground">{selectedClinic.name}</p>
                <p className="text-xs text-muted-foreground">
                  {userLocation && (
                    <span className="inline-block w-14 text-primary font-medium">
                      {formatDistance(getSelectedClinicDistance())}
                    </span>
                  )}
                  {selectedClinic.address}
                </p>
              </div>
            </div>
          ) : (
            <span className="text-placeholder">{t.vet.selectClinicPlaceholder}</span>
          )}
          <ChevronDown
            className={cn('h-4 w-4 text-muted-foreground transition-transform', isOpen && 'rotate-180')}
          />
        </button>

        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-popover border border-input rounded-lg shadow-lg max-h-64 overflow-auto">
            {clinicsWithDistance.map((clinic) => (
              <button
                key={clinic.id}
                onClick={() => {
                  onChange(clinic.id);
                  setIsOpen(false);
                }}
                className={cn(
                  'w-full flex items-center justify-between px-4 py-3 hover:bg-accent transition-colors text-left',
                  value === clinic.id && 'bg-accent'
                )}
              >
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">{clinic.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {clinic.distance !== null && (
                        <span className="inline-block w-14 text-primary font-medium">
                          {formatDistance(clinic.distance)}
                        </span>
                      )}
                      {clinic.address}
                    </p>
                  </div>
                </div>
                {value === clinic.id && <Check className="h-4 w-4 text-primary" />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
