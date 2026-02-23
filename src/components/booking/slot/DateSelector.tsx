import { useRef, useCallback } from 'react';
import { format } from 'date-fns';
import { cn } from '@/utils/cn';
import { getAvailableDates } from '@/data/timeslots';
import { useTranslation } from '@/i18n';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DateSelectorProps {
  value: Date;
  onChange: (date: Date) => void;
}

export function DateSelector({ value, onChange }: DateSelectorProps) {
  const dates = getAvailableDates();
  const { t } = useTranslation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const hasDragged = useRef(false);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = (56 + 8) * 5;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.pageX - (scrollRef.current?.offsetLeft ?? 0);
    scrollLeft.current = scrollRef.current?.scrollLeft ?? 0;
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = x - startX.current;
    if (Math.abs(walk) > 3) hasDragged.current = true;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  }, []);

  const handleMouseUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  return (
    <div className="space-y-3">
      <span className="text-lg font-semibold text-foreground">{t.slot.selectDate}</span>
      <div className="flex items-center gap-2">
        <button
          onClick={() => scroll('left')}
          className="flex items-center justify-center w-8 h-8 shrink-0 rounded-full border border-[#8F989B]"
        >
          <ChevronLeft className="w-4 h-4 text-[#525B5E]" />
        </button>
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="flex gap-2 overflow-x-auto cursor-grab active:cursor-grabbing select-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {dates.map((date) => {
            const isSelected = format(date, 'yyyy-MM-dd') === format(value, 'yyyy-MM-dd');
            return (
              <button
                key={date.toISOString()}
                onClick={() => {
                  if (!hasDragged.current) onChange(date);
                }}
                className={cn(
                  'flex flex-col items-center justify-center min-w-[56px] w-[56px] h-[80px] rounded-lg border-2 transition-all shrink-0',
                  isSelected
                    ? 'bg-[#007AB4] border-[#007AB4]'
                    : 'bg-white border-[#8F989B]'
                )}
              >
                <span
                  className={cn(
                    'text-xs leading-[1.33] tracking-tight',
                    isSelected ? 'text-white' : 'text-[#8F989B]'
                  )}
                >
                  {format(date, 'EEE')}
                </span>
                <span
                  className={cn(
                    'text-2xl font-semibold leading-[1.33] tracking-tight',
                    isSelected ? 'text-white' : 'text-foreground'
                  )}
                >
                  {format(date, 'd')}
                </span>
                <span
                  className={cn(
                    'text-xs leading-[1.33] tracking-tight',
                    isSelected ? 'text-white' : 'text-[#8F989B]'
                  )}
                >
                  {format(date, 'MMM')}
                </span>
              </button>
            );
          })}
        </div>
        <button
          onClick={() => scroll('right')}
          className="flex items-center justify-center w-8 h-8 shrink-0 rounded-full border border-[#8F989B]"
        >
          <ChevronRight className="w-4 h-4 text-[#525B5E]" />
        </button>
      </div>
    </div>
  );
}
