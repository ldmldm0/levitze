import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Coins,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  RefreshCw,
  Shield,
  X,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { useData } from '../context/DataContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { formatDurationMMSS } from '../utils/parsers.js'
import BrandLogo from './BrandLogo.jsx'
import LandingModals from './LandingModals.jsx'
import ThemeLangControls from './ThemeLangControls.jsx'

export default function PrivateTopbar() {
  const { email, isAdmin, role, logout } = useAuth()
  const {
    saldoCreditos,
    isRefreshing,
    searches,
    hasRunningSearch,
    nowTick,
    refreshAllData,
    dismissSearchTrack,
  } = useData()
  const { t } = useLanguage()
  const location = useLocation()
  const navigate = useNavigate()

  const [activityOpen, setActivityOpen] = useState(false)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedPlan, setSelectedPlan] = useState('')
  const popoverRef = useRef(null)

  useEffect(() => {
    const handleOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setActivityOpen(false)
      }
    }
    if (activityOpen) {
      document.addEventListener('mousedown', handleOutside)
    }
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [activityOpen])

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const visibleTracks = ['exploratoria', 'especifica']
    .map((key) => searches[key])
    .filter((track) => track && track.status !== 'idle')

  const hasErrorTrack = visibleTracks.some((tr) => tr.status === 'error')
  const hasCompletedTrack = visibleTracks.some((tr) => tr.status === 'completed')

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-[#070b12]/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6 lg:flex-nowrap">
          <div className="flex items-center gap-3.5">
            <Link to={isAdmin ? '/admin' : '/dashboard'} className="focus:outline-none">
              <BrandLogo compact />
            </Link>

            <nav className="flex items-center gap-1 whitespace-nowrap">
              <Link
                to="/dashboard"
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
                  location.pathname === '/dashboard'
                    ? 'bg-sky-500/15 text-sky-600 dark:text-sky-400'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                <LayoutDashboard className="h-4 w-4 shrink-0" />
                <span>{t('nav.dashboard')}</span>
              </Link>

              {isAdmin && (
                <Link
                  to="/admin"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
                    location.pathname === '/admin'
                      ? 'bg-sky-500/15 text-sky-600 dark:text-sky-400'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  <Shield className="h-4 w-4 shrink-0" />
                  <span>{t('nav.admin')}</span>
                </Link>
              )}
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:flex-nowrap">
            {/* Credits + Recargar Créditos */}
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 whitespace-nowrap dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-1 pr-1">
                <Coins className="h-3.5 w-3.5 text-emerald-500" />
                <span className="hidden text-xs font-medium text-slate-500 dark:text-slate-400 xl:inline">
                  {t('nav.creditsLabel')}:
                </span>
                <span className="font-mono-num text-xs font-bold text-slate-900 dark:text-white sm:text-sm">
                  {Number(saldoCreditos ?? 0).toLocaleString()}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveModal('packages')}
                className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-sky-500 whitespace-nowrap"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                <span>{t('nav.rechargeCredits')}</span>
              </button>
            </div>

            {/* Bell Button: Actividad en Vivo */}
            <div className="relative" ref={popoverRef}>
              <button
                type="button"
                onClick={() => setActivityOpen((prev) => !prev)}
                aria-expanded={activityOpen}
                className={`relative inline-flex h-9 items-center gap-2 rounded-xl border px-3 text-xs font-semibold transition whitespace-nowrap ${
                  hasRunningSearch
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/15 dark:text-emerald-300'
                    : hasErrorTrack
                      ? 'border-rose-500/40 bg-rose-500/10 text-rose-700 hover:bg-rose-500/15 dark:text-rose-300'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <span className="relative flex items-center justify-center">
                  <Bell className="h-4 w-4" />
                  {hasRunningSearch && (
                    <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5">
                      <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </span>
                  )}
                  {!hasRunningSearch && hasErrorTrack && (
                    <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-rose-500" />
                  )}
                  {!hasRunningSearch && !hasErrorTrack && hasCompletedTrack && (
                    <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  )}
                </span>
                <span className="hidden sm:inline">{t('nav.liveActivity')}</span>
              </button>

              {activityOpen && (
                <div className="absolute right-0 mt-2 w-80 origin-top-right rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-800 dark:bg-[#0d131f] sm:w-96 z-50">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-sky-500" />
                      <h3 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                        {t('activity.title')}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivityOpen(false)}
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-3 space-y-3">
                    {visibleTracks.length === 0 ? (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-4 text-center text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
                        {t('activity.noProcesses')}
                      </div>
                    ) : (
                      visibleTracks.map((track) => {
                        const label =
                          track.type === 'exploratoria'
                            ? t('activity.exploratoryLabel')
                            : t('activity.specificLabel')

                        const elapsedMs =
                          track.status === 'running'
                            ? Math.max(0, nowTick - (track.startedAt || nowTick))
                            : Math.max(0, (track.finishedAt || nowTick) - (track.startedAt || nowTick))

                        const mmss = formatDurationMMSS(elapsedMs)

                        const progressLine =
                          track.targetMeta && track.targetMeta > 0
                            ? t('activity.progressFound', {
                                found: track.foundCount ?? 0,
                                total: track.targetMeta,
                              })
                            : t('activity.processingGeneric')

                        return (
                          <div
                            key={track.type}
                            className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-900/70"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-slate-900 dark:text-white">
                                {label}
                              </span>
                              <div className="flex items-center gap-1.5">
                                {track.status === 'running' && (
                                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    {t('activity.statusRunning')}
                                  </span>
                                )}
                                {track.status === 'completed' && (
                                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                                    <CheckCircle2 className="h-3 w-3" />
                                    {t('activity.statusCompleted')}
                                  </span>
                                )}
                                {track.status === 'error' && (
                                  <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/30 bg-rose-500/15 px-2 py-0.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                                    <AlertCircle className="h-3 w-3" />
                                    {t('activity.statusError')}
                                  </span>
                                )}

                                {track.status !== 'running' && (
                                  <button
                                    type="button"
                                    onClick={() => dismissSearchTrack(track.type)}
                                    className="rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                                    title={t('modals.close')}
                                  >
                                    <X className="h-3 w-3" />
                                  </button>
                                )}
                              </div>
                            </div>

                            <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                              <span>{t('activity.elapsedLabel')}:</span>
                              <span className="font-mono-num font-semibold text-slate-800 dark:text-slate-200">
                                {mmss}
                              </span>
                            </div>

                            {track.status === 'running' && (
                              <p className="mt-1.5 text-xs font-medium text-sky-600 dark:text-sky-400">
                                {progressLine}
                              </p>
                            )}

                            {track.status === 'completed' && (
                              <p className="mt-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                                {t('activity.completedMsg')}
                              </p>
                            )}

                            {track.status === 'error' && track.errorMessage && (
                              <p className="mt-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-xs font-medium text-rose-600 dark:text-rose-300 break-words">
                                {track.errorMessage}
                              </p>
                            )}
                          </div>
                        )
                      })
                    )}

                    <button
                      type="button"
                      disabled={isRefreshing}
                      onClick={() => refreshAllData()}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
                      <span>
                        {isRefreshing ? t('activity.updatingNow') : t('activity.updateNow')}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <ThemeLangControls />

            {/* User identity + Logout */}
            <div className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs whitespace-nowrap dark:border-slate-800 dark:bg-slate-900 xl:flex">
              <span className="max-w-[140px] truncate font-medium text-slate-700 dark:text-slate-200">
                {email}
              </span>
              <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-bold uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {role}
              </span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title={t('nav.logout')}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition whitespace-nowrap hover:border-rose-500/40 hover:bg-rose-50 hover:text-rose-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-rose-950/30 dark:hover:text-rose-400"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t('nav.logout')}</span>
            </button>
          </div>
        </div>
      </header>

      <LandingModals
        activeModal={activeModal}
        selectedPlan={selectedPlan}
        defaultEmail={email || ''}
        onClose={() => setActiveModal(null)}
        onOpenQuote={(plan) => {
          if (plan) setSelectedPlan(plan)
          setActiveModal('quote')
        }}
      />
    </>
  )
}
