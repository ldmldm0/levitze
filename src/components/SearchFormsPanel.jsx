import { useState } from 'react'
import { Building2, Compass, Info, Loader2, Play, Target } from 'lucide-react'
import { useData } from '../context/DataContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { EXPLORATORY_QUANTITY_OPTIONS } from '../utils/parsers.js'

export default function SearchFormsPanel() {
  const { empresas, searches, startExploratorySearch, startSpecificSearch } = useData()
  const { t } = useLanguage()

  const expRunning = searches.exploratoria.status === 'running'
  const specRunning = searches.especifica.status === 'running'

  const [expForm, setExpForm] = useState({
    industria: '',
    pais: '',
    tamano_empresa: '',
    cargos_objetivo: '',
    palabras_clave: '',
    cantidad_resultados: EXPLORATORY_QUANTITY_OPTIONS[1], // "11 a 50"
  })

  const [specForm, setSpecForm] = useState({
    cargos_objetivo: '',
    enfoque_contactos: '',
    palabras_clave: '',
  })

  const handleExploratorySubmit = async (e) => {
    e.preventDefault()
    if (expRunning) return
    await startExploratorySearch({
      industria: expForm.industria.trim(),
      pais: expForm.pais.trim(),
      tamano_empresa: expForm.tamano_empresa.trim(),
      cargos_objetivo: expForm.cargos_objetivo.trim(),
      palabras_clave: expForm.palabras_clave.trim(),
      cantidad_resultados: expForm.cantidad_resultados,
    })
  }

  const handleSpecificSubmit = async (e) => {
    e.preventDefault()
    if (specRunning || empresas.length === 0) return
    await startSpecificSearch({
      cargos_objetivo: specForm.cargos_objetivo.trim(),
      enfoque_contactos: specForm.enfoque_contactos.trim(),
      palabras_clave: specForm.palabras_clave.trim(),
    })
  }

  return (
    <section className="grid gap-6 lg:grid-cols-2">
      {/* 1. Búsqueda Exploratoria */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0d131f]">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                  {t('dashboard.exploratoryTitle')}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('dashboard.exploratorySubtitle')}
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleExploratorySubmit} className="mt-5 space-y-3.5">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('dashboard.industryLabel')}
                </label>
                <input
                  type="text"
                  required
                  value={expForm.industria}
                  onChange={(e) => setExpForm((p) => ({ ...p, industria: e.target.value }))}
                  placeholder={t('dashboard.industryPlaceholder')}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('dashboard.countryLabel')}
                </label>
                <input
                  type="text"
                  required
                  value={expForm.pais}
                  onChange={(e) => setExpForm((p) => ({ ...p, pais: e.target.value }))}
                  placeholder={t('dashboard.countryPlaceholder')}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('dashboard.companySizeLabel')}
                </label>
                <input
                  type="text"
                  value={expForm.tamano_empresa}
                  onChange={(e) => setExpForm((p) => ({ ...p, tamano_empresa: e.target.value }))}
                  placeholder={t('dashboard.companySizePlaceholder')}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('dashboard.quantityLabel')}
                </label>
                <select
                  value={expForm.cantidad_resultados}
                  onChange={(e) =>
                    setExpForm((p) => ({ ...p, cantidad_resultados: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  {EXPLORATORY_QUANTITY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t('dashboard.rolesLabel')}
              </label>
              <input
                type="text"
                required
                value={expForm.cargos_objetivo}
                onChange={(e) => setExpForm((p) => ({ ...p, cargos_objetivo: e.target.value }))}
                placeholder={t('dashboard.rolesPlaceholder')}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t('dashboard.keywordsLabel')}
              </label>
              <input
                type="text"
                value={expForm.palabras_clave}
                onChange={(e) => setExpForm((p) => ({ ...p, palabras_clave: e.target.value }))}
                placeholder={t('dashboard.keywordsPlaceholder')}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            {expRunning && (
              <div className="flex items-start gap-2.5 rounded-xl border border-sky-500/35 bg-sky-500/10 px-3.5 py-3 text-xs leading-relaxed text-sky-800 dark:text-sky-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                <span>{t('dashboard.runningNotice')}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={expRunning}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {expRunning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{t('dashboard.runningButton')}</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  <span>{t('dashboard.startExploratory')}</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* 2. Búsqueda Específica */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0d131f]">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <Target className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                  {t('dashboard.specificTitle')}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('dashboard.specificSubtitle')}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900/70">
            <span className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <Building2 className="h-4 w-4 text-emerald-500" />
              <span>{t('dashboard.specificCompaniesHint')}</span>
            </span>
            <span className="font-mono-num rounded-md bg-emerald-500/15 px-2 py-0.5 font-bold text-emerald-600 dark:text-emerald-400">
              {empresas.length}
            </span>
          </div>

          <form onSubmit={handleSpecificSubmit} className="mt-4 space-y-3.5">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t('dashboard.rolesLabel')}
              </label>
              <input
                type="text"
                required
                value={specForm.cargos_objetivo}
                onChange={(e) => setSpecForm((p) => ({ ...p, cargos_objetivo: e.target.value }))}
                placeholder={t('dashboard.rolesPlaceholder')}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t('dashboard.specificDepthLabel')}
              </label>
              <input
                type="text"
                value={specForm.enfoque_contactos}
                onChange={(e) => setSpecForm((p) => ({ ...p, enfoque_contactos: e.target.value }))}
                placeholder={t('dashboard.specificDepthPlaceholder')}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t('dashboard.keywordsLabel')}
              </label>
              <input
                type="text"
                value={specForm.palabras_clave}
                onChange={(e) => setSpecForm((p) => ({ ...p, palabras_clave: e.target.value }))}
                placeholder={t('dashboard.keywordsPlaceholder')}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            {empresas.length === 0 && !specRunning && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-700 dark:text-amber-300">
                {t('dashboard.specificNoCompaniesWarning')}
              </div>
            )}

            {specRunning && (
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-3 text-xs leading-relaxed text-emerald-800 dark:text-emerald-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{t('dashboard.runningNotice')}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={specRunning || empresas.length === 0}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {specRunning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{t('dashboard.runningButton')}</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  <span>{t('dashboard.startSpecific')}</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
