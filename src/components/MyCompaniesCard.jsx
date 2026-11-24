import { useRef, useState } from 'react'
import { Building2, ClipboardList, FileUp, Globe, Loader2, Plus, Trash2 } from 'lucide-react'
import { useData } from '../context/DataContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import {
  filterValidEmpresas,
  normalizeDomain,
  parseCompaniesFromFile,
  parseCompaniesFromText,
} from '../utils/parsers.js'

export default function MyCompaniesCard() {
  const { empresas, addCompanies, deleteCompany } = useData()
  const { t } = useLanguage()
  const { toast } = useToast()

  const [mode, setMode] = useState('manual') // 'manual' | 'paste' | 'file'
  const [manual, setManual] = useState({
    nombre_empresa: '',
    sitio_web: '',
    sector: '',
    pais: '',
  })
  const [pasteText, setPasteText] = useState('')
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState({ current: 0, total: 0 })
  const [deletingId, setDeletingId] = useState(null)

  const fileInputRef = useRef(null)

  const validEmpresas = filterValidEmpresas(empresas)

  const submitCompanies = async (items) => {
    if (!items || items.length === 0) {
      toast.warning(t('companies.parseEmpty'))
      return false
    }
    setUploading(true)
    setProgress({ current: 0, total: items.length })
    try {
      const result = await addCompanies(items, (current, total) => {
        setProgress({ current, total })
      })
      if (result.ok) {
        toast.success(t('companies.addedSuccess', { count: result.added }))
        return true
      }
      return false
    } finally {
      setUploading(false)
      setProgress({ current: 0, total: 0 })
    }
  }

  const handleManualAdd = async (e) => {
    e.preventDefault()
    if (uploading) return
    const item = {
      nombre_empresa: manual.nombre_empresa.trim(),
      sitio_web: normalizeDomain(manual.sitio_web),
      sector: manual.sector.trim(),
      pais: manual.pais.trim(),
    }
    if (!item.nombre_empresa && !item.sitio_web) return
    const ok = await submitCompanies([item])
    if (ok) {
      setManual({ nombre_empresa: '', sitio_web: '', sector: '', pais: '' })
    }
  }

  const handlePasteImport = async () => {
    if (uploading) return
    const parsed = parseCompaniesFromText(pasteText)
    const ok = await submitCompanies(parsed)
    if (ok) {
      setPasteText('')
    }
  }

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file || uploading) return
    try {
      const parsed = await parseCompaniesFromFile(file)
      await submitCompanies(parsed)
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleDelete = async (rawId) => {
    if (deletingId !== null) return
    setDeletingId(rawId)
    try {
      const ok = await deleteCompany(rawId)
      if (ok) {
        toast.info(t('companies.deletedSuccess'))
      }
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0d131f]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                {t('companies.title')}
              </h2>
              <span className="font-mono-num rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs font-bold text-sky-600 dark:text-sky-400">
                {validEmpresas.length}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t('companies.subtitle')}</p>
          </div>
        </div>

        {/* Mode selector tabs */}
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setMode('manual')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'manual'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{t('companies.tabManual')}</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('paste')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'paste'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <ClipboardList className="h-3.5 w-3.5" />
            <span>{t('companies.tabPaste')}</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('file')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'file'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <FileUp className="h-3.5 w-3.5" />
            <span>{t('companies.tabFile')}</span>
          </button>
        </div>
      </div>

      {/* Input Area */}
      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
        {mode === 'manual' && (
          <form onSubmit={handleManualAdd} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <input
              type="text"
              required
              value={manual.nombre_empresa}
              onChange={(e) => setManual((p) => ({ ...p, nombre_empresa: e.target.value }))}
              placeholder={t('companies.namePlaceholder')}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <input
              type="text"
              value={manual.sitio_web}
              onChange={(e) => setManual((p) => ({ ...p, sitio_web: e.target.value }))}
              placeholder={t('companies.webPlaceholder')}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <input
              type="text"
              value={manual.sector}
              onChange={(e) => setManual((p) => ({ ...p, sector: e.target.value }))}
              placeholder={t('companies.sectorPlaceholder')}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <input
              type="text"
              value={manual.pais}
              onChange={(e) => setManual((p) => ({ ...p, pais: e.target.value }))}
              placeholder={t('companies.countryPlaceholder')}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <button
              type="submit"
              disabled={uploading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:opacity-60"
            >
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
              <span>{t('companies.addBtn')}</span>
            </button>
          </form>
        )}

        {mode === 'paste' && (
          <div className="space-y-3">
            <textarea
              rows={4}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder={t('companies.pastePlaceholder')}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {uploading && progress.total > 0
                  ? t('companies.addingProgress', progress)
                  : `${parseCompaniesFromText(pasteText).length} detectadas`}
              </span>
              <button
                type="button"
                disabled={uploading || !pasteText.trim()}
                onClick={handlePasteImport}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:opacity-60"
              >
                {uploading && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>{t('companies.pasteBtn')}</span>
              </button>
            </div>
          </div>
        )}

        {mode === 'file' && (
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-xs text-slate-600 dark:text-slate-300">{t('companies.fileHint')}</p>
            <div className="flex items-center gap-3">
              {uploading && progress.total > 0 && (
                <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                  {t('companies.addingProgress', progress)}
                </span>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.txt,.xlsx,.xls"
                onChange={handleFileChange}
                className="hidden"
                id="companies-file-upload"
              />
              <label
                htmlFor="companies-file-upload"
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500 ${
                  uploading ? 'pointer-events-none opacity-60' : ''
                }`}
              >
                {uploading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <FileUp className="h-4 w-4" />
                )}
                <span>{t('companies.chooseFile')}</span>
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400">
              <th className="px-4 py-3">{t('companies.colCompany')}</th>
              <th className="px-4 py-3">{t('companies.colDomain')}</th>
              <th className="px-4 py-3">{t('companies.colIndustry')}</th>
              <th className="px-4 py-3">{t('companies.colStatus')}</th>
              <th className="px-4 py-3 text-right">{t('companies.colActions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80">
            {validEmpresas.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400"
                >
                  {t('companies.empty')}
                </td>
              </tr>
            ) : (
              validEmpresas.map((row) => {
                const companyName = row.nombre_empresa || row.empresa || '—'
                const domain = row.sitio_web || row.dominio || '—'
                const sector = row.sector || row.industria || '—'
                const status = row.estado || 'Pendiente'
                const isDone = /procesad|complet|ok/i.test(String(status))

                return (
                  <tr
                    key={row.id}
                    className="transition hover:bg-slate-50 dark:hover:bg-slate-900/50"
                  >
                    <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                      {companyName}
                    </td>
                    <td className="px-4 py-3 font-mono-num text-xs text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Globe className="h-3.5 w-3.5 text-slate-400" />
                        {domain}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{sector}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          isDone
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                            : 'bg-sky-500/15 text-sky-700 dark:text-sky-400'
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        disabled={deletingId === row.id}
                        onClick={() => handleDelete(row.id)}
                        title={t('companies.deleteConfirm')}
                        aria-label={t('companies.deleteConfirm')}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-500 disabled:opacity-50"
                      >
                        {deletingId === row.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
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
