import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Coins,
  Cpu,
  FileSpreadsheet,
  Search,
  Send,
  ShieldCheck,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { enviarContactoLead } from '../services/api.js'
import Modal from './Modal.jsx'

export const PLAN_OPTIONS = [
  'PyMEs / Inicio - 300 créditos',
  'Crecimiento - 1.000 créditos',
  'Corporativo - +2.000 créditos',
]

export default function LandingModals({
  activeModal,
  selectedPlan,
  defaultEmail = '',
  onClose,
  onOpenQuote,
}) {
  const { t } = useLanguage()
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    nombre_completo: '',
    empresa: '',
    correo_corporativo: defaultEmail || '',
    telefono_whatsapp: '',
    plan_interes: PLAN_OPTIONS[1],
    mensaje: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submittedOk, setSubmittedOk] = useState(false)

  useEffect(() => {
    if (selectedPlan) {
      setFormData((prev) => ({ ...prev, plan_interes: selectedPlan }))
    }
  }, [selectedPlan])

  useEffect(() => {
    if (activeModal === 'quote') {
      setSubmittedOk(false)
      if (defaultEmail) {
        setFormData((prev) =>
          prev.correo_corporativo ? prev : { ...prev, correo_corporativo: defaultEmail },
        )
      }
    }
  }, [activeModal, defaultEmail])

  const handleQuoteSubmit = async (e) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    try {
      const res = await enviarContactoLead({
        nombre_completo: formData.nombre_completo.trim(),
        empresa: formData.empresa.trim(),
        correo_corporativo: formData.correo_corporativo.trim().toLowerCase(),
        email: formData.correo_corporativo.trim().toLowerCase(),
        telefono_whatsapp: formData.telefono_whatsapp.trim(),
        telefono: formData.telefono_whatsapp.trim(),
        plan_interes: formData.plan_interes,
        mensaje: formData.mensaje.trim(),
      })

      if (res.ok) {
        setSubmittedOk(true)
        toast.success(t('modals.quoteSuccess'))
        setFormData({
          nombre_completo: '',
          empresa: '',
          correo_corporativo: '',
          telefono_whatsapp: '',
          plan_interes: selectedPlan || PLAN_OPTIONS[1],
          mensaje: '',
        })
      } else {
        toast.error(res.error || t('modals.quoteError'))
      }
    } finally {
      setSubmitting(false)
    }
  }

  const howSteps = [
    {
      icon: Search,
      title: t('modals.step1Title'),
      desc: t('modals.step1Desc'),
    },
    {
      icon: Cpu,
      title: t('modals.step2Title'),
      desc: t('modals.step2Desc'),
    },
    {
      icon: FileSpreadsheet,
      title: t('modals.step3Title'),
      desc: t('modals.step3Desc'),
    },
  ]

  const plans = [
    {
      id: PLAN_OPTIONS[0],
      name: t('modals.plan1Name'),
      credits: t('modals.plan1Credits'),
      desc: t('modals.plan1Desc'),
      bullets: t('modals.plan1Bullets'),
      popular: false,
    },
    {
      id: PLAN_OPTIONS[1],
      name: t('modals.plan2Name'),
      credits: t('modals.plan2Credits'),
      desc: t('modals.plan2Desc'),
      bullets: t('modals.plan2Bullets'),
      popular: true,
    },
    {
      id: PLAN_OPTIONS[2],
      name: t('modals.plan3Name'),
      credits: t('modals.plan3Credits'),
      desc: t('modals.plan3Desc'),
      bullets: t('modals.plan3Bullets'),
      popular: false,
    },
  ]

  const policySections = t('modals.policySections')
  const termsSections = t('modals.termsSections')

  return (
    <>
      {/* 1. Cómo funciona */}
      <Modal
        isOpen={activeModal === 'how'}
        onClose={onClose}
        title={t('modals.howTitle')}
        subtitle={t('modals.howSubtitle')}
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4">
          {howSteps.map((step, idx) => {
            const Icon = step.icon
            return (
              <div
                key={idx}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-semibold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.desc}
                  </p>
                </div>
              </div>
            )
          })}

          <div className="flex justify-end pt-3">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-500"
            >
              <span>{t('landing.ctaRequest')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Modal>

      {/* 2. Paquetes de Créditos */}
      <Modal
        isOpen={activeModal === 'packages'}
        onClose={onClose}
        title={t('modals.packagesTitle')}
        subtitle={t('modals.packagesSubtitle')}
        maxWidth="max-w-4xl"
      >
        <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300">
          <Coins className="h-4 w-4 shrink-0 text-emerald-500" />
          <span>{t('modals.creditRule')}</span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between rounded-2xl border p-5 transition ${
                plan.popular
                  ? 'border-sky-500/60 bg-sky-500/5 dark:border-sky-400/50 dark:bg-sky-950/20'
                  : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                    {plan.name}
                  </h3>
                  {plan.popular && (
                    <span className="rounded-full bg-sky-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      {t('modals.popularBadge')}
                    </span>
                  )}
                </div>

                <div className="mt-3 font-heading text-2xl font-extrabold text-sky-600 dark:text-sky-400">
                  {plan.credits}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {plan.desc}
                </p>

                <ul className="mt-4 space-y-2">
                  {Array.isArray(plan.bullets) &&
                    plan.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{b}</span>
                      </li>
                    ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenQuote(plan.id)}
                className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  plan.popular
                    ? 'bg-sky-600 text-white hover:bg-sky-500'
                    : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700'
                }`}
              >
                <span>{t('modals.choosePlan')}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </Modal>

      {/* 3. Solicitar Acceso / Cotización */}
      <Modal
        isOpen={activeModal === 'quote'}
        onClose={onClose}
        title={t('modals.quoteTitle')}
        subtitle={t('modals.quoteSubtitle')}
        maxWidth="max-w-xl"
      >
        {submittedOk ? (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {t('modals.quoteSuccess')}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500"
            >
              {t('modals.close')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleQuoteSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('modals.fieldFullName')} *
                </label>
                <input
                  type="text"
                  required
                  value={formData.nombre_completo}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, nombre_completo: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('modals.fieldCompany')} *
                </label>
                <input
                  type="text"
                  required
                  value={formData.empresa}
                  onChange={(e) => setFormData((p) => ({ ...p, empresa: e.target.value }))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('modals.fieldCorpEmail')} *
                </label>
                <input
                  type="email"
                  required
                  value={formData.correo_corporativo}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, correo_corporativo: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('modals.fieldPhone')} *
                </label>
                <input
                  type="text"
                  required
                  value={formData.telefono_whatsapp}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, telefono_whatsapp: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t('modals.fieldPlan')}
              </label>
              <select
                value={formData.plan_interes}
                onChange={(e) => setFormData((p) => ({ ...p, plan_interes: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {PLAN_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
                <option value={t('modals.planCustomOption')}>
                  {t('modals.planCustomOption')}
                </option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t('modals.fieldMessage')}
              </label>
              <textarea
                rows={3}
                value={formData.mensaje}
                onChange={(e) => setFormData((p) => ({ ...p, mensaje: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? t('modals.submittingQuote') : t('modals.submitQuote')}</span>
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* 4. Política de Créditos */}
      <Modal
        isOpen={activeModal === 'policy'}
        onClose={onClose}
        title={t('modals.policyTitle')}
        subtitle={t('modals.policySubtitle')}
        maxWidth="max-w-xl"
      >
        <div className="space-y-4">
          {Array.isArray(policySections) &&
            policySections.map((sec, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <h3 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                  {sec.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {sec.body}
                </p>
              </div>
            ))}
        </div>
      </Modal>

      {/* 5. Términos del Servicio */}
      <Modal
        isOpen={activeModal === 'terms'}
        onClose={onClose}
        title={t('modals.termsTitle')}
        subtitle={t('modals.termsSubtitle')}
        maxWidth="max-w-xl"
      >
        <div className="space-y-4">
          {Array.isArray(termsSections) &&
            termsSections.map((sec, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <h3 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                  {sec.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {sec.body}
                </p>
              </div>
            ))}

          <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-100/70 px-4 py-3 text-xs text-slate-500 dark:border-slate-800/80 dark:bg-slate-900/40 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-slate-400" />
              <span>{t('modals.techCreditLabel')}</span>
            </span>
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {t('modals.techCreditValue')}
            </span>
          </div>
        </div>
      </Modal>
    </>
  )
}
