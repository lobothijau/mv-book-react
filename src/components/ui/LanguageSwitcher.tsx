import { useTranslation, type Locale } from '@/i18n';
import { cn } from '@/utils/cn';

const locales: { id: Locale; label: string }[] = [
  { id: 'en', label: 'EN' },
  { id: 'id', label: 'ID' },
];

export function LanguageSwitcher() {
  const { locale, setLocale } = useTranslation();

  return (
    <div className="flex items-center gap-0.5 bg-muted rounded-lg p-0.5">
      {locales.map((l) => (
        <button
          key={l.id}
          onClick={() => setLocale(l.id)}
          className={cn(
            'px-3 py-1.5 text-xs font-semibold rounded-md transition-all',
            locale === l.id
              ? 'bg-white text-primary shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
