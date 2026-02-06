import { cn } from '@/utils/cn';
import type { TimeSlot as TimeSlotType } from '@/types/booking';

interface TimeSlotProps {
  slot: TimeSlotType;
  isSelected: boolean;
  onSelect: () => void;
}

export function TimeSlot({ slot, isSelected, onSelect }: TimeSlotProps) {
  if (!slot.isAvailable) {
    return (
      <div className="px-3 py-2 rounded-lg border border-input text-placeholder text-sm text-center cursor-not-allowed opacity-40">
        {slot.startTime}
      </div>
    );
  }

  return (
    <button
      onClick={onSelect}
      className={cn(
        'px-3 py-2 rounded-lg text-sm font-medium transition-all border',
        isSelected
          ? 'bg-primary text-primary-foreground border-primary shadow-sm'
          : 'bg-background text-foreground border-input hover:border-primary hover:text-primary'
      )}
    >
      {slot.startTime}
    </button>
  );
}
