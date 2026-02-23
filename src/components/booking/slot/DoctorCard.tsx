import { useMemo } from 'react';
import { cn } from '@/utils/cn';
import { getTimeSlotsForVet } from '@/data/timeslots';
import type { Vet } from '@/types/booking';
import { useTranslation } from '@/i18n';

interface DoctorCardProps {
  vet: Vet;
  selectedDate: Date;
  selectedTimeSlotId: string | null;
  onSelectTimeSlot: (slotId: string) => void;
}

export function DoctorCard({
  vet,
  selectedDate,
  selectedTimeSlotId,
  onSelectTimeSlot,
}: DoctorCardProps) {
  const timeSlots = useMemo(
    () => getTimeSlotsForVet(vet.id, selectedDate),
    [vet.id, selectedDate]
  );

  const availableSlots = timeSlots.filter((slot) => slot.isAvailable);
  const { t } = useTranslation();

  return (
    <div className="bg-white border border-[#E6E9EC] rounded-lg shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
      <div className="flex items-start gap-3 p-[17px]">
        <img
          src={vet.avatar}
          alt={vet.name}
          className="w-[50px] h-[50px] rounded-full bg-muted object-cover shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold leading-[1.5] tracking-tight text-[#262B2D]">
            {vet.name}
          </h3>
          <p className="text-sm leading-[1.43] tracking-tight text-[#8F989B]">
            {t.slot.generalPractitioner}
          </p>
          <div className="flex items-center gap-1 mt-0.5 text-sm leading-[1.43] tracking-tight text-[#8F989B]">
            <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#8F989B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
              <path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4" />
              <circle cx="20" cy="10" r="2" />
            </svg>
            <span className="truncate">{vet.specializations.join(' / ')}</span>
          </div>
          <div className="flex items-center gap-1.5 mt-0.5 text-sm font-semibold leading-[1.43] tracking-tight text-[#262B2D]">
            <svg className="w-3.5 h-5 shrink-0" viewBox="0 0 24 24" fill="#007AB4">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
            </svg>
            <span className="truncate">{vet.branchName}</span>
          </div>
        </div>
      </div>

      {availableSlots.length > 0 && (
        <div className="px-[17px] pb-[17px]">
          <div className="grid grid-cols-4 gap-2">
            {availableSlots.map((slot) => (
              <button
                key={slot.id}
                onClick={() => onSelectTimeSlot(slot.id)}
                className={cn(
                  'h-[38px] rounded-lg text-sm font-medium leading-[1.21] tracking-tight text-center transition-all',
                  selectedTimeSlotId === slot.id
                    ? 'bg-[#007AB4] text-white'
                    : 'bg-[#E7F7FF] text-[#007AB4]'
                )}
              >
                {slot.startTime}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
