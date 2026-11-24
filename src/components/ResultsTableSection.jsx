import { useMemo, useState } from 'react'
import {
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  EyeOff,
  FileSpreadsheet,
  Filter,
  Mail,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { useData } from '../context/DataContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import {
  exportRecordsToCsv,
  exportRecordsToXlsx,
  formatFechaDisplay,
  getRecordField,
  isDateToday,
  isWithinDateRange,
  isWithinLastDays,
} from '../utils/parsers.js'

const DEFAULT_FILTERS = {
  dateMode: 'all', // 'all' | 'today' | 'last7' | 'range'
  dateFrom: '',
  dateTo: '',
  industria: 'all',
  tamano: 'all',
  verificacion: 'all',
  query: '',
}

function getRowUniqueKey(row, index) {
  const id = getRecordField(row, ['id', 'id_resultado', 'id_contacto'])
  if (id !== '') return String(id)
  const email = getRecordField(row, ['email', 'correo', 'email_corporativo'])
  const name = getRecordField(row, ['nombre_completo', 'nombre', 'contacto'])
  return `row-${index}-${email}-${name}`
}

function getRowBackendId(row) {
  const raw = getRecordField(row, ['id', 'id_resultado', 'id_contacto'])
  if (raw === '') return null
  const num = Number(raw)
  return !Number.isNaN(num) && num > 0 ? num : raw
}

export default function ResultsTableSection() {
  const { historialExploratorio, resultadosLista, hideResults } = useData()
  const { lang, t } = useLanguage()
  const { toast } = useToast()

  const [activeTab, setActiveTab] = useState('exploratoria') // 'exploratoria' | 'especifica'
  const [filtersByTab, setFiltersByTab] = useState({
    exploratoria: { ...DEFAULT_FILTERS },
    especifica: { ...DEFAULT_FILTERS },
  })
  const [selectedKeysByTab, setSelectedKeysByTab] = useState({
    exploratoria: new Set(),
    especifica: new Set(),
  })
  const [hiding, setHiding] = useState(false)

  const rawRows = activeTab === 'exploratoria' ? historialExploratorio : resultadosLista
  const filters = filtersByTab[activeTab]
  const selectedKeys = selectedKeysByTab[activeTab]

  const updateFilter = (patch) => {
    setFiltersByTab((prev) => ({
      ...prev,
      [activeTab]: { ...prev[activeTab], ...patch },
    }))
  }

  const clearFilters = () => {
    setFiltersByTab((prev) => ({
      ...prev,
      [activeTab]: { ...DEFAULT_FILTERS },
    }))
  }

  // Dynamic options extracted from 100% of current tab records
  const filterOptions = useMemo(() => {
    const industries = new Set()
    const sizes = new Set()
    const verifications = new Set()

    for (const row of rawRows) {
      const ind = String(getRecordField(row, ['industria', 'sector', 'industry'])).trim()
      const size = String(
        getRecordField(row, ['tamano', 'tamaño', 'tamano_empresa', 'size', 'empleados']),
      ).trim()
      const ver = String(
        getRecordField(row, ['verificacion', 'estado_verificacion', 'verificado', 'email_status', 'estado']),
      ).trim()

      if (ind) industries.add(ind)
      if (size) sizes.add(size)
      if (ver) verifications.add(ver)
    }

    return {
      industries: Array.from(industries).sort(),
      sizes: Array.from(sizes).sort(),
      verifications: Array.from(verifications).sort(),
    }
  }, [rawRows])

  // Combinable filters (shows 100% of matching records without slicing to 20)
  const filteredRows = useMemo(() => {
    const q = filters.query.trim().toLowerCase()

    return rawRows.filter((row) => {
      const fechaVal = getRecordField(row, ['fecha_creacion', 'created_at', 'fecha'])

      if (filters.dateMode === 'today' && !isDateToday(fechaVal)) return false
      if (filters.dateMode === 'last7' && !isWithinLastDays(fechaVal, 7)) return false
      if (
        filters.dateMode === 'range' &&
        (filters.dateFrom || filters.dateTo) &&
        !isWithinDateRange(fechaVal, filters.dateFrom, filters.dateTo)
      ) {
        return false
      }

      const ind = String(getRecordField(row, ['industria', 'sector', 'industry'])).trim()
      if (filters.industria !== 'all' && ind !== filters.industria) return false

      const size = String(
        getRecordField(row, ['tamano', 'tamaño', 'tamano_empresa', 'size', 'empleados']),
      ).trim()
      if (filters.tamano !== 'all' && size !== filters.tamano) return false

      const ver = String(
        getRecordField(row, ['verificacion', 'estado_verificacion', 'verificado', 'email_status', 'estado']),
      ).trim()
      if (filters.verificacion !== 'all' && ver !== filters.verificacion) return false

      if (q) {
        const searchable = [
          getRecordField(row, ['nombre_completo', 'nombre', 'contacto', 'name']),
          getRecordField(row, ['cargo', 'puesto', 'titulo', 'title']),
          getRecordField(row, ['empresa', 'nombre_empresa', 'company']),
          getRecordField(row, ['sitio_web', 'dominio', 'domain']),
          getRecordField(row, ['email', 'correo', 'email_corporativo']),
          ind,
        ]
          .join(' ')
          .toLowerCase()
        if (!searchable.includes(q)) return false
      }

      return true
    })
  }, [rawRows, filters])

  const isFiltered =
    filters.dateMode !== 'all' ||
    filters.industria !== 'all' ||
    filters.tamano !== 'all' ||
    filters.verificacion !== 'all' ||
    filters.query.trim() !== ''

  const countBadgeText = isFiltered
    ? t('results.countFiltered', { filtered: filteredRows.length, total: rawRows.length })
    : t('results.countTotal', { total: rawRows.length })

  const allFilteredKeys = useMemo(
    () => filteredRows.map((row, idx) => getRowUniqueKey(row, idx)),
    [filteredRows],
  )

  const allVisibleSelected =
    allFilteredKeys.length > 0 && allFilteredKeys.every((key) => selectedKeys.has(key))

  const toggleSelectAll = () => {
    setSelectedKeysByTab((prev) => {
      const nextSet = new Set(prev[activeTab])
      if (allVisibleSelected) {
        allFilteredKeys.forEach((k) => nextSet.delete(k))
      } else {
        allFilteredKeys.forEach((k) => nextSet.add(k))
      }
      return { ...prev, [activeTab]: nextSet }
    })
  }

  const toggleRowSelect = (rowKey) => {
    setSelectedKeysByTab((prev) => {
      const nextSet = new Set(prev[activeTab])
      if (nextSet.has(rowKey)) {
        nextSet.delete(rowKey)
      } else {
        nextSet.add(rowKey)
      }
      return { ...prev, [activeTab]: nextSet }
    })
  }

  const selectedRecords = useMemo(() => {
    if (selectedKeys.size === 0) return []
    return filteredRows.filter((row, idx) => selectedKeys.has(getRowUniqueKey(row, idx)))
  }, [filteredRows, selectedKeys])

  const exportTargetRecords = selectedRecords.length > 0 ? selectedRecords : filteredRows

  const handleExportCsv = () => {
    if (exportTargetRecords.length === 0) return
    exportRecordsToCsv(
      exportTargetRecords,
      `prospekta_${activeTab}_${new Date().toISOString().slice(0, 10)}.csv`,
    )
    toast.success(t('results.exportedSuccess', { count: exportTargetRecords.length }))
  }

  const handleExportXlsx = () => {
    if (exportTargetRecords.length === 0) return
    exportRecordsToXlsx(
      exportTargetRecords,
      `prospekta_${activeTab}_${new Date().toISOString().slice(0, 10)}.xlsx`,
    )
    toast.success(t('results.exportedSuccess', { count: exportTargetRecords.length }))
  }

  const handleHideIds = async (recordsToHide) => {
    const ids = recordsToHide.map(getRowBackendId).filter((id) => id !== null)
    if (ids.length === 0 || hiding) return
    setHiding(true)
    try {
      const ok = await hideResults(ids, activeTab)
      if (ok) {
        setSelectedKeysByTab((prev) => ({ ...prev, [activeTab]: new Set() }))
        toast.info(t('results.hiddenSuccess'))
      }
    } finally {
      setHiding(false)
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0d131f]">
      {/* Header + Title Badge + Independent Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
            {t('results.title')}
          </h2>
          <span className="font-mono-num inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/15 px-3 py-0.5 text-xs font-bold text-sky-700 dark:text-sky-300">
            {countBadgeText}
          </span>
        </div>

        {/* Independent Tabs */}
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setActiveTab('exploratoria')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              activeTab === 'exploratoria'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <span>{t('results.tabExploratory')}</span>
            <span className="font-mono-num rounded bg-sky-500/15 px-1.5 py-0.5 text-[11px] font-bold text-sky-600 dark:text-sky-400">
              {historialExploratorio.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('especifica')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              activeTab === 'especifica'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <span>{t('results.tabSpecific')}</span>
            <span className="font-mono-num rounded bg-emerald-500/15 px-1.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              {resultadosLista.length}
            </span>
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="mt-5 space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Date Selector + Counter right next to date selector */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Calendar className="h-4 w-4 text-sky-500" />
              <select
                value={filters.dateMode}
                onChange={(e) => updateFilter({ dateMode: e.target.value })}
                aria-label="Date filter"
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                <option value="all">{t('results.dateAll')}</option>
                <option value="today">{t('results.dateToday')}</option>
                <option value="last7">{t('results.dateLast7')}</option>
                <option value="range">{t('results.dateRange')}</option>
              </select>
            </div>

            <span className="font-mono-num rounded-lg border border-sky-500/25 bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-700 dark:text-sky-300">
              {countBadgeText}
            </span>

            {filters.dateMode === 'range' && (
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <span>{t('results.dateFrom')}:</span>
                  <input
                    type="date"
                    value={filters.dateFrom}
                    onChange={(e) => updateFilter({ dateFrom: e.target.value })}
                    className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </label>
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <span>{t('results.dateTo')}:</span>
                  <input
                    type="date"
                    value={filters.dateTo}
                    onChange={(e) => updateFilter({ dateTo: e.target.value })}
                    className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </label>
              </div>
            )}
          </div>

          {/* Export & Bulk Delete Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {selectedRecords.length > 0 && (
              <button
                type="button"
                disabled={hiding}
                onClick={() => handleHideIds(selectedRecords)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-500/20 disabled:opacity-50 dark:text-rose-400"
              >
                <EyeOff className="h-3.5 w-3.5" />
                <span>{t('results.hideSelected', { count: selectedRecords.length })}</span>
              </button>
            )}

            <button
              type="button"
              disabled={exportTargetRecords.length === 0}
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Download className="h-3.5 w-3.5 text-sky-500" />
              <span>
                {t('results.exportCsv')} ({exportTargetRecords.length})
              </span>
            </button>

            <button
              type="button"
              disabled={exportTargetRecords.length === 0}
              onClick={handleExportXlsx}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-50"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              <span>
                {t('results.exportXlsx')} ({exportTargetRecords.length})
              </span>
            </button>
          </div>
        </div>

        {/* Combinable attribute filters */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={filters.query}
              onChange={(e) => updateFilter({ query: e.target.value })}
              placeholder={t('results.searchPlaceholder')}
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-8 pr-3 text-xs text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <select
              value={filters.industria}
              onChange={(e) => updateFilter({ industria: e.target.value })}
              aria-label={t('results.filterIndustry')}
              className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <option value="all">
                {t('results.filterIndustry')}: {t('results.filterAll')}
              </option>
              {filterOptions.industries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={filters.tamano}
              onChange={(e) => updateFilter({ tamano: e.target.value })}
              aria-label={t('results.filterSize')}
              className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <option value="all">
                {t('results.filterSize')}: {t('results.filterAllM')}
              </option>
              {filterOptions.sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <select
              value={filters.verificacion}
              onChange={(e) => updateFilter({ verificacion: e.target.value })}
              aria-label={t('results.filterVerification')}
              className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <option value="all">
                {t('results.filterVerification')}: {t('results.filterAll')}
              </option>
              {filterOptions.verifications.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>

            {isFiltered && (
              <button
                type="button"
                onClick={clearFilters}
                title={t('results.clearFilters')}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Table (100% of filtered records, NO truncation) */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[920px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400">
              <th className="w-10 px-3 py-3">
                <input
                  type="checkbox"
                  checked={allVisibleSelected}
                  onChange={toggleSelectAll}
                  aria-label="Select all visible rows"
                  className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                />
              </th>
              <th className="px-3 py-3">{t('results.colContact')}</th>
              <th className="px-3 py-3">{t('results.colRole')}</th>
              <th className="px-3 py-3">{t('results.colCompany')}</th>
              <th className="px-3 py-3">{t('results.colEmail')}</th>
              <th className="px-3 py-3">{t('results.colIndustrySize')}</th>
              <th className="px-3 py-3">{t('results.colVerification')}</th>
              <th className="px-3 py-3">{t('results.colDate')}</th>
              <th className="px-3 py-3 text-right">{t('results.colActions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80">
            {filteredRows.length === 0 ? (
              <tr>
                <td
                  colSpan={9}
                  className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400"
                >
                  {t('results.emptyTable')}
                </td>
              </tr>
            ) : (
              filteredRows.map((row, idx) => {
                const rowKey = getRowUniqueKey(row, idx)
                const isSelected = selectedKeys.has(rowKey)
                const contactName =
                  getRecordField(row, ['nombre_completo', 'nombre', 'contacto', 'name']) || '—'
                const roleTitle = getRecordField(row, ['cargo', 'puesto', 'titulo', 'title']) || '—'
                const company =
                  getRecordField(row, ['empresa', 'nombre_empresa', 'company']) || '—'
                const domain = getRecordField(row, ['sitio_web', 'dominio', 'domain'])
                const emailVal = getRecordField(row, ['email', 'correo', 'email_corporativo'])
                const phoneVal = getRecordField(row, ['telefono', 'whatsapp', 'phone'])
                const linkedinVal = getRecordField(row, ['linkedin', 'linkedin_url', 'perfil_linkedin'])
                const indVal = getRecordField(row, ['industria', 'sector', 'industry']) || '—'
                const sizeVal = getRecordField(row, [
                  'tamano',
                  'tamaño',
                  'tamano_empresa',
                  'size',
                  'empleados',
                ])
                const verVal =
                  getRecordField(row, [
                    'verificacion',
                    'estado_verificacion',
                    'verificado',
                    'email_status',
                    'estado',
                  ]) || 'Verificado'
                const fechaVal = getRecordField(row, ['fecha_creacion', 'created_at', 'fecha'])
                const isNewToday = isDateToday(fechaVal)
                const isVerifiedBadge = /verific|valid|ok|true|activo/i.test(String(verVal))
                const backendId = getRowBackendId(row)

                return (
                  <tr
                    key={rowKey}
                    className={`transition hover:bg-slate-50 dark:hover:bg-slate-900/50 ${
                      isSelected ? 'bg-sky-500/5 dark:bg-sky-500/10' : ''
                    }`}
                  >
                    <td className="px-3 py-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleRowSelect(rowKey)}
                        aria-label={`Select ${contactName}`}
                        className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                      />
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {contactName}
                        </span>
                        {isNewToday && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                            <Sparkles className="h-2.5 w-2.5" />
                            {t('results.badgeNew')}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-xs text-slate-700 dark:text-slate-300">
                      {roleTitle}
                    </td>
                    <td className="px-3 py-3">
                      <div className="font-medium text-slate-900 dark:text-slate-100">{company}</div>
                      {domain && (
                        <div className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400">
                          {domain}
                        </div>
                      )}
                    </td>
                    <td className="px-3 py-3">
                      {emailVal ? (
                        <a
                          href={`mailto:${emailVal}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-sky-600 hover:underline dark:text-sky-400"
                        >
                          <Mail className="h-3 w-3 shrink-0" />
                          <span>{emailVal}</span>
                        </a>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                        {phoneVal && <span className="font-mono-num">{phoneVal}</span>}
                        {linkedinVal && (
                          <a
                            href={
                              String(linkedinVal).startsWith('http')
                                ? linkedinVal
                                : `https://${linkedinVal}`
                            }
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-0.5 text-sky-600 hover:underline dark:text-sky-400"
                          >
                            <span>LinkedIn</span>
                            <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-xs">
                      <div className="text-slate-700 dark:text-slate-200">{indVal}</div>
                      {sizeVal && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {sizeVal}
                        </div>
                      )}
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isVerifiedBadge
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {isVerifiedBadge && <CheckCircle2 className="h-3 w-3" />}
                        <span>{String(verVal)}</span>
                      </span>
                    </td>
                    <td className="px-3 py-3 font-mono-num text-xs text-slate-600 dark:text-slate-400">
                      {formatFechaDisplay(fechaVal, lang)}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <button
                        type="button"
                        disabled={hiding || backendId === null}
                        onClick={() => handleHideIds([row])}
                        title={t('results.hideSingle')}
                        aria-label={t('results.hideSingle')}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-500 disabled:opacity-40"
                      >
                        <EyeOff className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
