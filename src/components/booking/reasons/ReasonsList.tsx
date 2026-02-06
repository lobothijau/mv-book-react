import { useState, useMemo } from 'react';
import { ReasonCard } from './ReasonCard';
import { ReasonSearch } from './ReasonSearch';
import { reasons, reasonCategories } from '@/data/reasons';
import { cn } from '@/utils/cn';
import { useTranslation } from '@/i18n';

interface ReasonsListProps {
  selectedReasons: string[];
  onToggleReason: (reasonId: string) => void;
}

const categoryKeyMap: Record<string, string> = {
  'All': 'all',
  'Preventive Care': 'preventiveCare',
  'Medical': 'medical',
  'Grooming': 'grooming',
  'Dental': 'dental',
  'Surgery': 'surgery',
  'Emergency': 'emergency',
};

export function ReasonsList({ selectedReasons, onToggleReason }: ReasonsListProps) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const { t } = useTranslation();

  const filteredReasons = useMemo(() => {
    return reasons.filter((reason) => {
      const matchesSearch =
        reason.name.toLowerCase().includes(search.toLowerCase()) ||
        reason.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        activeCategory === 'All' || reason.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const getCategoryCount = (category: string) => {
    if (category === 'All') return reasons.length;
    return reasons.filter((r) => r.category === category).length;
  };

  const getCategoryLabel = (category: string) => {
    const key = categoryKeyMap[category];
    return key ? (t.reasons as Record<string, string>)[key] || category : category;
  };

  return (
    <div className="space-y-4">
      <ReasonSearch value={search} onChange={setSearch} />

      {/* Tab-style category selector with underline indicator */}
      <div className="flex gap-6 overflow-x-auto border-b border-border scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {reasonCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              'relative pb-3 text-sm whitespace-nowrap transition-colors',
              activeCategory === category
                ? 'text-foreground font-semibold'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {getCategoryLabel(category)} ({getCategoryCount(category)})
            {activeCategory === category && (
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-primary rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Vertical list layout matching Figma */}
      <div className="flex flex-col gap-3">
        {filteredReasons.map((reason) => (
          <ReasonCard
            key={reason.id}
            reason={reason}
            isSelected={selectedReasons.includes(reason.id)}
            onToggle={() => onToggleReason(reason.id)}
          />
        ))}
      </div>

      {filteredReasons.length === 0 && (
        <p className="text-center text-muted-foreground py-8">
          {t.reasons.noResults}
        </p>
      )}
    </div>
  );
}
