import { format, isToday, isTomorrow } from 'date-fns';
import { Label } from '@/components/ui/Label';
import { cn } from '@/utils/cn';
import { getAvailableDates } from '@/data/timeslots';
import { useTranslation } from '@/i18n';

interface DateSelectorProps {
  value: Date;
  onChange: (date: Date) => void;
}

export function DateSelector({ value, onChange }: DateSelectorProps) {
  const dates = getAvailableDates();
  const { t } = useTranslation();

  const getDateLabel = (date: Date) => {
    if (isToday(date)) return t.common.today;
    if (isTomorrow(date)) return t.common.tomorrow;
    return format(date, 'EEE');
  };

  return (
    <div className="space-y-2">
      <Label className="text-base font-medium">{t.vet.selectDate}</Label>
      <div className="flex gap-2 overflow-x-auto py-2 -mx-1 px-1 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {dates.map((date) => {
          const isSelected = format(date, 'yyyy-MM-dd') === format(value, 'yyyy-MM-dd');
          return (
            <button
              key={date.toISOString()}
              onClick={() => onChange(date)}
              className={cn(
                'flex flex-col items-center gap-1 p-3 rounded-xl border min-w-[70px] transition-all snap-start',
                isSelected
                  ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                  : 'border-input bg-background text-foreground hover:border-primary'
              )}
            >
              <span className={cn('text-xs', isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground')}>{getDateLabel(date)}</span>
              <span className="text-lg font-semibold">{format(date, 'd')}</span>
              <span className={cn('text-xs', isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground')}>{format(date, 'MMM')}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
