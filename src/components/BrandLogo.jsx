import { useLanguage } from '../context/LanguageContext.jsx'

export default function BrandLogo({ showTagline = false, compact = false }) {
  const { t } = useLanguage()

  return (
    <div className="flex items-center gap-3 select-none">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-900 shadow-sm dark:border-slate-700/80 dark:bg-slate-900">
        <svg viewBox="0 0 64 64" fill="none" className="h-6 w-6" aria-hidden="true">
          <path
            d="M16 48V16H33C40.73 16 47 21.82 47 29C47 36.18 40.73 42 33 42H25V48H16Z"
            fill="#0EA5E9"
            fillOpacity="0.18"
            stroke="#38BDF8"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="33" cy="29" r="5" fill="#10B981" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <div className="flex items-baseline gap-2">
          <span className="font-heading text-base font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-lg">
            {t('brand.name')}
          </span>
          {!compact && (
            <span className="hidden text-xs font-medium text-sky-600 dark:text-sky-400 sm:inline">
              {t('brand.subtitle')}
            </span>
          )}
        </div>
        {showTagline && (
          <span className="text-[11px] font-medium tracking-wide text-slate-500 dark:text-slate-400">
            {t('brand.tagline')}
          </span>
        )}
      </div>
    </div>
  )
}
