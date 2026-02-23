import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';
import { clinics } from '@/data/clinics';
import { useTranslation } from '@/i18n';

interface BranchFilterProps {
  value: string | null;
  onChange: (branchId: string | null) => void;
}

export function BranchFilter({ value, onChange }: BranchFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedClinic = clinics.find((c) => c.id === value);

  return (
    <div className="space-y-2.5">
      <span className="text-sm font-medium text-muted-foreground">{t.slot.branch}</span>
      <div ref={dropdownRef} className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'flex items-center justify-between w-full h-[46px] px-3 bg-white border border-[#E6E9EC] rounded-lg text-sm text-foreground',
            isOpen && 'border-primary'
          )}
        >
          <span>{selectedClinic?.name || t.slot.allBranches}</span>
          <ChevronDown className={cn('w-4 h-4 text-placeholder transition-transform', isOpen && 'rotate-180')} />
        </button>
        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-[#E6E9EC] rounded-lg shadow-lg overflow-hidden">
            <button
              onClick={() => { onChange(null); setIsOpen(false); }}
              className={cn(
                'w-full text-left px-3 py-2.5 text-sm hover:bg-primary-light transition-colors',
                !value && 'bg-primary-light text-primary font-medium'
              )}
            >
              {t.slot.allBranches}
            </button>
            {clinics.map((clinic) => (
              <button
                key={clinic.id}
                onClick={() => { onChange(clinic.id); setIsOpen(false); }}
                className={cn(
                  'w-full text-left px-3 py-2.5 text-sm hover:bg-primary-light transition-colors',
                  value === clinic.id && 'bg-primary-light text-primary font-medium'
                )}
              >
                {clinic.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
