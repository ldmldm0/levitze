import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Coins,
  LayoutDashboard,
  Loader2,
  Plus,
  RefreshCw,
  Shield,
  UserPlus,
  Users,
} from 'lucide-react'
import PrivateTopbar from '../components/PrivateTopbar.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { adminGestion } from '../services/api.js'

function extractClientsList(resData) {
  if (Array.isArray(resData)) return resData
  if (!resData || typeof resData !== 'object') return []
  const candidates = [
    resData.clientes,
    resData.usuarios,
    resData.users,
    resData.data,
    resData.lista,
    resData.items,
  ]
  for (const list of candidates) {
    if (Array.isArray(list)) return list
  }
  return []
}

export default function AdminPage() {
  const { idCliente } = useAuth()
  const { t } = useLanguage()
  const { toast } = useToast()

  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(false)
  const [creating, setCreating] = useState(false)
  const [creditInputs, setCreditInputs] = useState({})
  const [updatingEmail, setUpdatingEmail] = useState(null)

  const [newUser, setNewUser] = useState({
    email: '',
    nombre: '',
    empresa: '',
    password: '',
    rol: 'cliente',
    saldo_creditos: 300,
  })

  const fetchClients = useCallback(async () => {
    if (!idCliente) return
    setLoading(true)
    try {
      const res = await adminGestion({
        accion: 'listar',
        admin_email: idCliente,
        id_cliente: idCliente,
      })
      if (res.ok && res.data) {
        setClients(extractClientsList(res.data))
      } else if (res.error) {
        toast.error(res.error)
      }
    } finally {
      setLoading(false)
    }
  }, [idCliente, toast])

  useEffect(() => {
    fetchClients()
  }, [fetchClients])

  const handleCreateUser = async (e) => {
    e.preventDefault()
    if (creating) return
    setCreating(true)
    try {
      const targetEmail = newUser.email.trim().toLowerCase()
      const res = await adminGestion({
        accion: 'crear',
        admin_email: idCliente,
        id_cliente: targetEmail,
        email: targetEmail,
        nombre: newUser.nombre.trim(),
        empresa: newUser.empresa.trim(),
        password: newUser.password,
        rol: newUser.rol,
        saldo_creditos: Number(newUser.saldo_creditos) || 0,
      })

      if (res.ok) {
        toast.success(t('admin.actionSuccess'))
        setNewUser({
          email: '',
          nombre: '',
          empresa: '',
          password: '',
          rol: 'cliente',
          saldo_creditos: 300,
        })
        await fetchClients()
      } else {
        toast.error(res.error || t('admin.actionError'))
      }
    } finally {
      setCreating(false)
    }
  }

  const handleAddCredits = async (clientRow) => {
    const targetEmail = String(clientRow.email || clientRow.id_cliente || '').trim().toLowerCase()
    if (!targetEmail || updatingEmail) return
    const delta = Number(creditInputs[targetEmail] || 0)
    if (!delta || Number.isNaN(delta)) return

    setUpdatingEmail(targetEmail)
    try {
      const res = await adminGestion({
        accion: 'actualizar_creditos',
        admin_email: idCliente,
        id_cliente: targetEmail,
        email: targetEmail,
        creditos_agregar: delta,
        saldo_creditos: Number(clientRow.saldo_creditos ?? clientRow.creditos ?? 0) + delta,
      })
      if (res.ok) {
        toast.success(t('admin.actionSuccess'))
        setCreditInputs((prev) => ({ ...prev, [targetEmail]: '' }))
        await fetchClients()
      } else {
        toast.error(res.error || t('admin.actionError'))
      }
    } finally {
      setUpdatingEmail(null)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 dark:bg-[#070b12] dark:text-slate-100">
      <PrivateTopbar />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-heading text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {t('admin.title')}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">{t('admin.subtitle')}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl border border-sky-500/35 bg-sky-500/10 px-4 py-2 text-sm font-semibold text-sky-700 transition hover:bg-sky-500/20 dark:text-sky-300"
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>{t('admin.goToDashboard')}</span>
            </Link>

            <button
              type="button"
              disabled={loading}
              onClick={fetchClients}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <RefreshCw className={`h-4 w-4 text-sky-500 ${loading ? 'animate-spin' : ''}`} />
              <span>{t('admin.refreshBtn')}</span>
            </button>
          </div>
        </div>

        {/* Create / Save Client Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0d131f]">
          <div className="flex items-center gap-2.5">
            <UserPlus className="h-5 w-5 text-sky-500" />
            <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
              {t('admin.createUserTitle')}
            </h2>
          </div>

          <form onSubmit={handleCreateUser} className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t('admin.emailLabel')} *
              </label>
              <input
                type="email"
                required
                value={newUser.email}
                onChange={(e) => setNewUser((p) => ({ ...p, email: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t('admin.nameLabel')}
              </label>
              <input
                type="text"
                value={newUser.nombre}
                onChange={(e) => setNewUser((p) => ({ ...p, nombre: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t('admin.companyLabel')}
              </label>
              <input
                type="text"
                value={newUser.empresa}
                onChange={(e) => setNewUser((p) => ({ ...p, empresa: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t('admin.passwordLabel')} *
              </label>
              <input
                type="password"
                required
                value={newUser.password}
                onChange={(e) => setNewUser((p) => ({ ...p, password: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t('admin.roleLabel')}
              </label>
              <select
                value={newUser.rol}
                onChange={(e) => setNewUser((p) => ({ ...p, rol: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                <option value="cliente">cliente</option>
                <option value="admin">admin</option>
                <option value="superadmin">superadmin</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t('admin.creditsLabel')}
              </label>
              <input
                type="number"
                min={0}
                value={newUser.saldo_creditos}
                onChange={(e) => setNewUser((p) => ({ ...p, saldo_creditos: e.target.value }))}
                className="font-mono-num w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div className="flex justify-end sm:col-span-2 lg:col-span-6">
              <button
                type="submit"
                disabled={creating}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:opacity-60"
              >
                {creating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
                <span>{t('admin.createBtn')}</span>
              </button>
            </div>
          </form>
        </section>

        {/* Clients Table */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0d131f]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-emerald-500" />
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                {t('admin.clientsTableTitle')}
              </h2>
              <span className="font-mono-num rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs font-bold text-sky-600 dark:text-sky-400">
                {clients.length}
              </span>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[740px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400">
                  <th className="px-4 py-3">{t('admin.colClient')}</th>
                  <th className="px-4 py-3">{t('admin.colCompany')}</th>
                  <th className="px-4 py-3">{t('admin.colRole')}</th>
                  <th className="px-4 py-3">{t('admin.colCredits')}</th>
                  <th className="px-4 py-3 text-right">{t('admin.colActions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80">
                {clients.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400"
                    >
                      {t('admin.noClients')}
                    </td>
                  </tr>
                ) : (
                  clients.map((client, idx) => {
                    const clientEmail = String(
                      client.email || client.id_cliente || `client-${idx}`,
                    ).toLowerCase()
                    const clientName = client.nombre || client.nombre_completo || clientEmail
                    const companyName = client.empresa || '—'
                    const roleVal = String(client.rol || client.role || 'cliente').toLowerCase()
                    const creditsVal = Number(client.saldo_creditos ?? client.creditos ?? 0)

                    return (
                      <tr
                        key={client.id ?? clientEmail}
                        className="transition hover:bg-slate-50 dark:hover:bg-slate-900/50"
                      >
                        <td className="px-4 py-3">
                          <div className="font-semibold text-slate-900 dark:text-white">
                            {clientName}
                          </div>
                          <div className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                            {clientEmail}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                          {companyName}
                        </td>
                        <td className="px-4 py-3">
                          <span className="rounded-md bg-slate-200 px-2 py-0.5 text-xs font-bold uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            {roleVal}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-mono-num inline-flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400">
                            <Coins className="h-4 w-4" />
                            {creditsVal.toLocaleString()}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-2">
                            <input
                              type="number"
                              value={creditInputs[clientEmail] ?? ''}
                              onChange={(e) =>
                                setCreditInputs((p) => ({ ...p, [clientEmail]: e.target.value }))
                              }
                              placeholder={t('admin.addCreditsPlaceholder')}
                              className="font-mono-num w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                            />
                            <button
                              type="button"
                              disabled={updatingEmail === clientEmail || !creditInputs[clientEmail]}
                              onClick={() => handleAddCredits(client)}
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-50"
                            >
                              {updatingEmail === clientEmail && (
                                <Loader2 className="h-3 w-3 animate-spin" />
                              )}
                              <span>{t('admin.applyCreditsBtn')}</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}
