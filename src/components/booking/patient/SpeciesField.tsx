import { useRef, useCallback } from 'react';
import { speciesOptions } from '@/data/species';
import { cn } from '@/utils/cn';
import type { Species } from '@/types/booking';
import { useTranslation } from '@/i18n';

interface SpeciesFieldProps {
  value: Species | null;
  onChange: (species: Species) => void;
}

export function SpeciesField({ value, onChange }: SpeciesFieldProps) {
  const { t } = useTranslation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const hasDragged = useRef(false);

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
    <div className="flex flex-col gap-2" data-waterfall-step>
      <label className="text-base font-bold text-foreground">
        {t.species.title}
      </label>
      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="cursor-grab overflow-x-auto active:cursor-grabbing [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        <div className="flex gap-2">
          {speciesOptions.map((species) => {
            const name =
              (t.species as Record<string, string>)[species.id] || species.name;
            const isSelected = value === species.id;
            return (
              <button
                key={species.id}
                onClick={() => {
                  if (!hasDragged.current) onChange(species.id);
                }}
                className={cn(
                  'flex h-[94px] w-20 shrink-0 flex-col items-center justify-center gap-1 rounded-lg border transition-all select-none',
                  isSelected
                    ? 'border-primary bg-primary text-white'
                    : 'border-placeholder bg-white text-foreground'
                )}
              >
                <span className="text-2xl">{species.emoji}</span>
                <span className="text-xs">{name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
