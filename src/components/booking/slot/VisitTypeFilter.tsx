import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';
import { visitTypes } from '@/data/visitTypes';
import { useTranslation } from '@/i18n';

interface VisitTypeFilterProps {
  value: string | null;
  onChange: (visitTypeId: string | null) => void;
}

export function VisitTypeFilter({ value, onChange }: VisitTypeFilterProps) {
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

  const selectedType = visitTypes.find((vt) => vt.id === value);

  return (
    <div className="space-y-2.5">
      <span className="text-sm font-medium text-muted-foreground">{t.slot.visitType}</span>
      <div ref={dropdownRef} className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'flex items-center justify-between w-full min-h-[64px] px-3 py-2 bg-white border border-[#E6E9EC] rounded-lg text-left',
            isOpen && 'border-primary'
          )}
        >
          <div className="flex-1">
            {selectedType ? (
              <>
                <div className="text-sm font-medium text-foreground">{selectedType.name}</div>
                <div className="text-xs text-placeholder mt-0.5">{selectedType.description}</div>
              </>
            ) : (
              <div className="text-sm text-placeholder">Select visit type</div>
            )}
          </div>
          <ChevronDown className={cn('w-4 h-4 text-placeholder transition-transform shrink-0 ml-2', isOpen && 'rotate-180')} />
        </button>
        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-[#E6E9EC] rounded-lg shadow-lg overflow-hidden max-h-64 overflow-y-auto">
            {visitTypes.map((vt) => (
              <button
                key={vt.id}
                onClick={() => { onChange(vt.id); setIsOpen(false); }}
                className={cn(
                  'w-full text-left px-3 py-3 hover:bg-primary-light transition-colors',
                  value === vt.id && 'bg-primary-light'
                )}
              >
                <div className={cn('text-sm font-medium', value === vt.id ? 'text-primary' : 'text-foreground')}>
                  {vt.name}
                </div>
                <div className="text-xs text-placeholder mt-0.5">{vt.description}</div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
