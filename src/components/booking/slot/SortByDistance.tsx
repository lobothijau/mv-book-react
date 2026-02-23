import { LocateFixed } from 'lucide-react';
import { useTranslation } from '@/i18n';

interface SortByDistanceProps {
  locationAddress: string;
  onLocationChange: (address: string) => void;
}

export function SortByDistance({ locationAddress, onLocationChange }: SortByDistanceProps) {
  const { t } = useTranslation();

  return (
    <div className="bg-white border border-[#E6E9EC] rounded-lg p-3 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <svg className="w-[15px] h-[15px] shrink-0" viewBox="0 0 24 24" fill="#007AB4">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
        </svg>
        <span className="text-xs font-medium text-muted-foreground">{t.slot.sortByDistance}</span>
      </div>

      <div className="bg-[#E7FFFF] rounded-lg p-4 shadow-sm flex items-start gap-2">
        <svg className="w-4 h-4 shrink-0 mt-0.5" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="8" fill="#007AB4" />
          <path d="M8 7V11" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="8" cy="5" r="0.75" fill="white" />
        </svg>
        <span className="text-xs text-muted-foreground">{t.slot.enterLocation}</span>
      </div>

      <div className="relative">
        <input
          type="text"
          value={locationAddress}
          onChange={(e) => onLocationChange(e.target.value)}
          placeholder={t.slot.locationPlaceholder}
          className="w-full h-[38px] px-3 pr-10 bg-white border border-placeholder rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:border-primary"
        />
        <button className="absolute right-2 top-1/2 -translate-y-1/2 text-primary">
          <LocateFixed className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
