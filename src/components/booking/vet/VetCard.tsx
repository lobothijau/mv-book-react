import { useMemo } from 'react';
import { TimeSlot } from './TimeSlot';
import { Label } from '@/components/ui/Label';
import { cn } from '@/utils/cn';
import { getTimeSlotsForVet } from '@/data/timeslots';
import { MapPin, Stethoscope } from 'lucide-react';
import type { Vet } from '@/types/booking';
import { useTranslation, interpolate } from '@/i18n';

interface VetCardProps {
  vet: Vet;
  selectedDate: Date;
  isSelected: boolean;
  selectedTimeSlotId: string | null;
  onSelectVet: () => void;
  onSelectTimeSlot: (slotId: string) => void;
}

export function VetCard({
  vet,
  selectedDate,
  isSelected,
  selectedTimeSlotId,
  onSelectVet,
  onSelectTimeSlot,
}: VetCardProps) {
  const timeSlots = useMemo(
    () => getTimeSlotsForVet(vet.id, selectedDate),
    [vet.id, selectedDate]
  );

  const availableSlots = timeSlots.filter((slot) => slot.isAvailable);
  const { t } = useTranslation();

  return (
    <div
      className={cn(
        'rounded-xl border-2 transition-all bg-card shadow-sm',
        isSelected ? 'border-primary' : 'border-transparent shadow-md'
      )}
    >
      <button
        onClick={onSelectVet}
        className="flex items-start gap-4 w-full text-left p-4"
      >
        <img
          src={vet.avatar}
          alt={vet.name}
          className="w-12 h-12 rounded-full bg-muted object-cover"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground">{vet.name}</h3>
          <p className="text-sm text-muted-foreground">{t.vet.generalPractitioner}</p>
          <div className="flex items-center gap-1 mt-1.5 text-xs text-muted-foreground">
            <Stethoscope className="h-3 w-3 text-primary shrink-0" />
            <span className="truncate">{vet.specializations.join(' / ')}</span>
          </div>
          <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3 text-primary shrink-0" />
            <span className="truncate">
              {interpolate(t.common.slotsAvailable, { count: availableSlots.length })}
            </span>
          </div>
        </div>
      </button>

      {isSelected && (
        <div className="px-4 pb-4">
          <div className="pt-3 border-t border-border">
            <Label className="text-sm font-medium">{t.vet.selectTime}</Label>
            <div className="grid grid-cols-4 gap-2 mt-2">
              {timeSlots.map((slot) => (
                <TimeSlot
                  key={slot.id}
                  slot={slot}
                  isSelected={selectedTimeSlotId === slot.id}
                  onSelect={() => onSelectTimeSlot(slot.id)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
