import { MapPin, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { Reason } from '@/types/booking';
import { useTranslation } from '@/i18n';

interface ReasonCardProps {
  reason: Reason;
  isSelected: boolean;
  onToggle: () => void;
}

export function ReasonCard({ reason, isSelected, onToggle }: ReasonCardProps) {
  const { t } = useTranslation();

  return (
    <button
      onClick={onToggle}
      className={cn(
        'w-full flex items-start justify-between gap-3 p-4 rounded-xl border text-left transition-all',
        isSelected
          ? 'border-primary bg-accent shadow-sm'
          : 'border-input bg-card hover:border-primary/50'
      )}
    >
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-foreground">{reason.name}</h3>
        <div className="flex items-center gap-1 mt-1">
          <MapPin className="h-3 w-3 text-primary shrink-0" />
          <span className="text-xs text-primary">{t.reasons.availableAllLocations}</span>
        </div>
        <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2">
          {reason.description}
        </p>
      </div>
      <ChevronRight className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
    </button>
  );
}
