import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  FileSpreadsheet,
  Layers,
  LogIn,
  ShieldCheck,
  Target,
} from 'lucide-react'
import BrandLogo from '../components/BrandLogo.jsx'
import LandingModals from '../components/LandingModals.jsx'
import ThemeLangControls from '../components/ThemeLangControls.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

const PREVIEW_ROWS = [
  {
    name: 'Mariana Gómez',
    role: 'VP of Revenue',
    company: 'Grupo Logístico Sur',
    domain: 'gls-latam.com',
  },
  {
    name: 'Carlos Mendoza',
    role: 'Director Comercial',
    company: 'NorteTech Industrial',
    domain: 'nortetech.io',
  },
  {
    name: 'Laura Benítez',
    role: 'Head of Procurement',
    company: 'Andes Supply Chain',
    domain: 'andessupply.com',
  },
  {
    name: 'Federico Ruiz',
    role: 'Chief Operating Officer',
    company: 'Vértice Fintech',
    domain: 'verticefin.com',
  },
]

export default function LandingPage() {
  const { t } = useLanguage()
  const [activeModal, setActiveModal] = useState(null) // 'how' | 'packages' | 'quote' | 'policy' | 'terms' | null
  const [selectedPlan, setSelectedPlan] = useState('')

  const openQuoteWithPlan = (plan = '') => {
    if (plan) setSelectedPlan(plan)
    setActiveModal('quote')
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc] text-slate-900 dark:bg-[#070b12] dark:text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#070b12]/85">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <BrandLogo showTagline />

          <nav className="hidden items-center gap-6 md:flex">
            <button
              type="button"
              onClick={() => setActiveModal('how')}
              className="text-sm font-medium text-slate-600 transition hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
            >
              {t('nav.howItWorks')}
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('packages')}
              className="text-sm font-medium text-slate-600 transition hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
            >
              {t('nav.creditPackages')}
            </button>
            <button
              type="button"
              onClick={() => openQuoteWithPlan()}
              className="text-sm font-medium text-slate-600 transition hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
            >
              {t('nav.requestAccess')}
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeLangControls />
            <Link
              to="/login"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 text-xs font-semibold text-white shadow-sm transition hover:bg-sky-500 sm:px-4 sm:text-sm"
            >
              <LogIn className="h-4 w-4" />
              <span>{t('nav.login')}</span>
            </Link>
          </div>
        </div>

        {/* Mobile modal links */}
        <div className="flex items-center justify-center gap-4 border-t border-slate-200/70 px-4 py-2 md:hidden dark:border-slate-800/70">
          <button
            type="button"
            onClick={() => setActiveModal('how')}
            className="text-xs font-semibold text-slate-600 dark:text-slate-300"
          >
            {t('nav.howItWorks')}
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('packages')}
            className="text-xs font-semibold text-slate-600 dark:text-slate-300"
          >
            {t('nav.creditPackages')}
          </button>
          <button
            type="button"
            onClick={() => openQuoteWithPlan()}
            className="text-xs font-semibold text-sky-600 dark:text-sky-400"
          >
            {t('nav.requestAccess')}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono-num text-xs font-semibold uppercase tracking-[0.14em] text-sky-600 dark:text-sky-400">
                {t('brand.tagline')}
              </p>

              <h1 className="mt-4 font-heading text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-slate-900 dark:text-white sm:text-5xl">
                {t('landing.heroTitle')}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                {t('landing.heroDesc')}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openQuoteWithPlan()}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-500"
                >
                  <span>{t('landing.ctaRequest')}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveModal('how')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <span>{t('landing.ctaHowItWorks')}</span>
                </button>

                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-sky-600 transition hover:text-sky-500 dark:text-sky-400"
                >
                  <span>{t('landing.ctaLogin')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-6 text-xs font-medium text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <span>{t('modals.creditRule')}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setActiveModal('packages')}
                  className="inline-flex items-center gap-1.5 text-sky-600 hover:underline dark:text-sky-400"
                >
                  <Layers className="h-4 w-4" />
                  <span>{t('nav.creditPackages')}</span>
                </button>
              </div>
            </div>

            {/* Right Interactive Intelligence Preview */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-[#0d131f]">
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/80">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <span className="font-heading text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                      {t('landing.previewTitle')}
                    </span>
                  </div>
                  <span className="font-mono-num rounded-md bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    {t('landing.previewStatus')}
                  </span>
                </div>

                <div className="divide-y divide-slate-200 dark:divide-slate-800/80">
                  <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <div className="col-span-4">{t('landing.previewColName')}</div>
                    <div className="col-span-3">{t('landing.previewColRole')}</div>
                    <div className="col-span-3">{t('landing.previewColCompany')}</div>
                    <div className="col-span-2 text-right">{t('landing.previewColStatus')}</div>
                  </div>
                  {PREVIEW_ROWS.map((item) => (
                    <div
                      key={item.name}
                      className="grid grid-cols-12 items-center gap-2 px-5 py-3.5 text-xs transition hover:bg-slate-50 dark:hover:bg-slate-900/50"
                    >
                      <div className="col-span-4 font-semibold text-slate-900 dark:text-white">
                        {item.name}
                      </div>
                      <div className="col-span-3 text-slate-600 dark:text-slate-300">
                        {item.role}
                      </div>
                      <div className="col-span-3">
                        <div className="font-medium text-slate-800 dark:text-slate-200">
                          {item.company}
                        </div>
                        <div className="font-mono-num text-[10px] text-slate-400">
                          {item.domain}
                        </div>
                      </div>
                      <div className="col-span-2 text-right">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" />
                          <span>{t('landing.previewVerified')}</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="border-t border-slate-200/80 bg-white/60 py-14 dark:border-slate-800/80 dark:bg-[#0a0f18]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {t('landing.sectionTitle')}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                {t('landing.sectionDesc')}
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <article className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d131f]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-slate-900 dark:text-white">
                  {t('landing.feature1Title')}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {t('landing.feature1Desc')}
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d131f]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-slate-900 dark:text-white">
                  {t('landing.feature2Title')}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {t('landing.feature2Desc')}
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d131f]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400">
                  <FileSpreadsheet className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-slate-900 dark:text-white">
                  {t('landing.feature3Title')}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {t('landing.feature3Desc')}
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* Clean 3-Column Corporate Footer */}
      <footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-[#070b12]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3">
          {/* Column 1: Brand */}
          <div>
            <BrandLogo showTagline />
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {t('landing.footerCol1Desc')}
            </p>
          </div>

          {/* Column 2: Platform */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {t('landing.footerCol2Title')}
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('how')}
                  className="hover:text-sky-600 dark:hover:text-sky-400"
                >
                  {t('nav.howItWorks')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('packages')}
                  className="hover:text-sky-600 dark:hover:text-sky-400"
                >
                  {t('nav.creditPackages')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openQuoteWithPlan()}
                  className="hover:text-sky-600 dark:hover:text-sky-400"
                >
                  {t('nav.requestAccess')}
                </button>
              </li>
              <li>
                <Link to="/login" className="hover:text-sky-600 dark:hover:text-sky-400">
                  {t('nav.login')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Support */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {t('landing.footerCol3Title')}
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('policy')}
                  className="hover:text-sky-600 dark:hover:text-sky-400"
                >
                  {t('nav.creditPolicy')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('terms')}
                  className="hover:text-sky-600 dark:hover:text-sky-400"
                >
                  {t('nav.terms')}
                </button>
              </li>
              <li className="pt-1 text-slate-500 dark:text-slate-500">
                {t('landing.footerContact')} · By Fiumi &amp; Levitze
              </li>
              <li className="text-[11px] text-slate-400 dark:text-slate-600">
                © {new Date().getFullYear()} PROSPEKTA. {t('landing.footerRights')}
              </li>
            </ul>
          </div>
        </div>
      </footer>

      <LandingModals
        activeModal={activeModal}
        selectedPlan={selectedPlan}
        onClose={() => setActiveModal(null)}
        onOpenQuote={openQuoteWithPlan}
      />
    </div>
  )
}
