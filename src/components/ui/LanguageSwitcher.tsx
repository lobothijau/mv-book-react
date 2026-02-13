import { useTranslation, type Locale } from '@/i18n';
import { cn } from '@/utils/cn';

const locales: { id: Locale; label: string; flag: string }[] = [
  { id: 'en', label: 'EN', flag: '/images/flags/flag-en.png' },
  { id: 'id', label: 'ID', flag: '/images/flags/flag-id.png' },
];

export function LanguageSwitcher() {
  const { locale, setLocale } = useTranslation();

  return (
    <div className="flex items-center gap-1 rounded-lg bg-primary-light py-1 px-2">
      {locales.map((l) => (
        <button
          key={l.id}
          onClick={() => setLocale(l.id)}
          className={cn(
            'flex w-[60px] items-center justify-center gap-1 rounded-lg py-1 px-[5px] transition-all',
            locale === l.id
              ? 'bg-white text-primary'
              : 'text-foreground hover:bg-white/50'
          )}
        >
          <img
            src={l.flag}
            alt={l.label}
            className="h-5 w-5 rounded-full object-cover"
          />
          <span className="text-base font-bold">{l.label}</span>
        </button>
      ))}
    </div>
  );
}
