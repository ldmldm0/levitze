import { Building2, Coins, Compass, RefreshCw, Target } from 'lucide-react'
import MyCompaniesCard from '../components/MyCompaniesCard.jsx'
import PrivateTopbar from '../components/PrivateTopbar.jsx'
import ResultsTableSection from '../components/ResultsTableSection.jsx'
import SearchFormsPanel from '../components/SearchFormsPanel.jsx'
import { useData } from '../context/DataContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function DashboardPage() {
  const {
    saldoCreditos,
    historialExploratorio,
    resultadosLista,
    empresas,
    isRefreshing,
    refreshAllData,
  } = useData()
  const { t } = useLanguage()

  const kpis = [
    {
      label: t('dashboard.kpiCredits'),
      value: Number(saldoCreditos ?? 0).toLocaleString(),
      icon: Coins,
      accent: 'text-emerald-500 bg-emerald-500/15',
    },
    {
      label: t('dashboard.kpiExploratory'),
      value: historialExploratorio.length.toLocaleString(),
      icon: Compass,
      accent: 'text-sky-500 bg-sky-500/15',
    },
    {
      label: t('dashboard.kpiSpecific'),
      value: resultadosLista.length.toLocaleString(),
      icon: Target,
      accent: 'text-emerald-500 bg-emerald-500/15',
    },
    {
      label: t('dashboard.kpiCompanies'),
      value: empresas.length.toLocaleString(),
      icon: Building2,
      accent: 'text-sky-500 bg-sky-500/15',
    },
  ]

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 dark:bg-[#070b12] dark:text-slate-100">
      <PrivateTopbar />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        {/* Page Heading + Parallel Refresh Button */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t('dashboard.title')}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t('dashboard.subtitle')}
            </p>
          </div>

          <button
            type="button"
            disabled={isRefreshing}
            onClick={() => refreshAllData()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <RefreshCw className={`h-4 w-4 text-sky-500 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? t('dashboard.refreshingBtn') : t('dashboard.refreshBtn')}</span>
          </button>
        </div>

        {/* KPI Cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => {
            const Icon = kpi.icon
            return (
              <div
                key={kpi.label}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0d131f]"
              >
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {kpi.label}
                  </p>
                  <p className="font-mono-num mt-1.5 text-2xl font-bold text-slate-900 dark:text-white">
                    {kpi.value}
                  </p>
                </div>
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${kpi.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            )
          })}
        </section>

        {/* Independent Exploratory & Specific Search Forms */}
        <SearchFormsPanel />

        {/* My Loaded Companies */}
        <MyCompaniesCard />

        {/* Prospecting Results Tables & Dynamic Filters */}
        <ResultsTableSection />
      </main>
    </div>
  )
}
