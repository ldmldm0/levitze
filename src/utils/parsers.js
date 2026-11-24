import * as XLSX from 'xlsx'

export const EXPLORATORY_QUANTITY_OPTIONS = [
  '1 a 10',
  '11 a 50',
  '51 a 200',
  '201 a 500',
  '501 a 1.000',
  'Más de 1.000',
]

export function parseCantidadMeta(rangeStr) {
  const s = String(rangeStr || '').trim()
  if (!s) return null
  if (s.includes('Más de 1.000') || s.toLowerCase().includes('more than')) return 1000
  const matches = s.replace(/\./g, '').match(/\d+/g)
  if (!matches || matches.length === 0) return null
  return Number(matches[matches.length - 1])
}

export function parseEstadoBusqueda(estadoRaw) {
  const raw = String(estadoRaw ?? '').trim()
  const lower = raw.toLowerCase()

  if (!raw || lower === 'idle' || lower === 'inactivo' || lower === 'ninguno') {
    return { phase: 'idle', raw, found: null, meta: null }
  }

  if (lower === 'completado' || lower === 'completed' || lower === 'finalizado') {
    return { phase: 'completado', raw, found: null, meta: null }
  }

  if (lower.startsWith('procesando')) {
    const afterColon = raw.includes(':') ? raw.slice(raw.indexOf(':') + 1).trim() : ''
    if (afterColon.includes('/') || afterColon.includes(':')) {
      const parts = afterColon.split(/[/:]/).map((p) => Number(p.replace(/[^\d]/g, '')))
      const validParts = parts.filter((n) => !Number.isNaN(n) && n >= 0)
      if (validParts.length >= 2) {
        return {
          phase: 'procesando',
          raw,
          found: validParts[0],
          meta: validParts[1] || null,
        }
      }
    }
    const numericMeta = Number(afterColon.replace(/[^\d]/g, ''))
    return {
      phase: 'procesando',
      raw,
      found: null,
      meta: !Number.isNaN(numericMeta) && numericMeta > 0 ? numericMeta : null,
    }
  }

  return { phase: lower, raw, found: null, meta: null }
}

export function formatDurationMMSS(ms) {
  const totalSec = Math.max(0, Math.floor((ms || 0) / 1000))
  const mins = Math.floor(totalSec / 60)
  const secs = totalSec % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function filterValidEmpresas(list) {
  if (!Array.isArray(list)) return []
  return list.filter((item) => {
    if (!item || typeof item !== 'object') return false
    const rawId = item.id
    if (rawId === undefined || rawId === null) return false
    const strId = String(rawId).trim()
    if (!strId || strId === '—' || strId === '-' || strId === 'null' || strId === 'undefined') {
      return false
    }
    const numId = Number(strId)
    if (!Number.isNaN(numId) && numId <= 0) return false
    const hasNameOrDomain =
      String(item.nombre_empresa || item.empresa || '').trim() !== '' ||
      String(item.sitio_web || item.dominio || '').trim() !== ''
    return hasNameOrDomain || !Number.isNaN(numId)
  })
}

export function normalizeDomain(input) {
  const raw = String(input || '').trim()
  if (!raw) return ''
  return raw
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .split('/')[0]
    .trim()
}

function looksLikeDomain(val) {
  const clean = String(val || '').trim()
  return /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/i.test(clean)
}

function domainToCompanyName(domain) {
  const clean = normalizeDomain(domain)
  if (!clean) return ''
  const base = clean.split('.')[0] || clean
  return base.charAt(0).toUpperCase() + base.slice(1)
}

function mapRawFieldsToCompany(cells, headerMap = null) {
  if (!Array.isArray(cells)) return null
  const cleaned = cells.map((c) => String(c ?? '').trim())
  if (cleaned.every((c) => !c)) return null

  let nombre_empresa = ''
  let sitio_web = ''
  let sector = ''
  let pais = ''

  if (headerMap) {
    nombre_empresa = headerMap.nameIdx >= 0 ? cleaned[headerMap.nameIdx] || '' : ''
    sitio_web = headerMap.webIdx >= 0 ? cleaned[headerMap.webIdx] || '' : ''
    sector = headerMap.sectorIdx >= 0 ? cleaned[headerMap.sectorIdx] || '' : ''
    pais = headerMap.countryIdx >= 0 ? cleaned[headerMap.countryIdx] || '' : ''
  } else {
    const [c0 = '', c1 = '', c2 = '', c3 = ''] = cleaned
    if (cleaned.length === 1) {
      if (looksLikeDomain(c0)) {
        sitio_web = normalizeDomain(c0)
        nombre_empresa = domainToCompanyName(sitio_web)
      } else {
        nombre_empresa = c0
      }
    } else {
      if (looksLikeDomain(c0) && !looksLikeDomain(c1)) {
        sitio_web = normalizeDomain(c0)
        nombre_empresa = c1 || domainToCompanyName(sitio_web)
      } else {
        nombre_empresa = c0
        sitio_web = normalizeDomain(c1)
      }
      sector = c2
      pais = c3
    }
  }

  sitio_web = normalizeDomain(sitio_web)
  if (!nombre_empresa && sitio_web) {
    nombre_empresa = domainToCompanyName(sitio_web)
  }

  if (!nombre_empresa && !sitio_web) return null

  return {
    nombre_empresa: nombre_empresa.trim(),
    sitio_web: sitio_web.trim(),
    sector: sector.trim(),
    pais: pais.trim(),
  }
}

function detectHeaderMap(row) {
  if (!Array.isArray(row)) return null
  const lower = row.map((c) =>
    String(c ?? '')
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\s-]+/g, '_'),
  )

  const nameIdx = lower.findIndex((h) =>
    ['nombre_empresa', 'nombre', 'empresa', 'company', 'company_name', 'name', 'razon_social'].includes(h),
  )
  const webIdx = lower.findIndex((h) =>
    ['sitio_web', 'web', 'dominio', 'domain', 'website', 'url', 'dominio_web', 'web_domain'].includes(h),
  )
  const sectorIdx = lower.findIndex((h) =>
    ['sector', 'industria', 'industry', 'rubro'].includes(h),
  )
  const countryIdx = lower.findIndex((h) =>
    ['pais', 'country', 'ubicacion', 'location'].includes(h),
  )

  if (nameIdx >= 0 || webIdx >= 0) {
    return { nameIdx, webIdx, sectorIdx, countryIdx }
  }
  return null
}

export function parseCompaniesFromRows(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return []
  const headerMap = detectHeaderMap(rows[0])
  const startIdx = headerMap ? 1 : 0
  const result = []

  for (let i = startIdx; i < rows.length; i++) {
    const mapped = mapRawFieldsToCompany(rows[i], headerMap)
    if (mapped) result.push(mapped)
  }
  return result
}

export function parseCompaniesFromText(text) {
  const lines = String(text || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)

  if (lines.length === 0) return []

  const rows = lines.map((line) => {
    const delimiter = line.includes('\t')
      ? '\t'
      : line.includes(';')
        ? ';'
        : line.includes('|')
          ? '|'
          : ','
    return line.split(delimiter).map((cell) => cell.replace(/^["']|["']$/g, '').trim())
  })

  return parseCompaniesFromRows(rows)
}

export async function parseCompaniesFromFile(file) {
  if (!file) return []
  const name = String(file.name || '').toLowerCase()
  if (name.endsWith('.txt')) {
    const text = await file.text()
    return parseCompaniesFromText(text)
  }

  const buffer = await file.arrayBuffer()
  const workbook = XLSX.read(buffer, { type: 'array' })
  const firstSheetName = workbook.SheetNames[0]
  if (!firstSheetName) return []
  const sheet = workbook.Sheets[firstSheetName]
  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' })
  return parseCompaniesFromRows(rows)
}

export function parseFechaCreacion(value) {
  if (value === undefined || value === null || value === '') return null
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value
  }
  if (typeof value === 'number') {
    const d = new Date(value)
    return Number.isNaN(d.getTime()) ? null : d
  }
  const str = String(value).trim()
  if (!str) return null

  // Match DD/MM/YYYY or DD-MM-YYYY
  const dmy = str.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/)
  if (dmy) {
    const day = Number(dmy[1])
    const month = Number(dmy[2]) - 1
    const year = Number(dmy[3])
    const hour = Number(dmy[4] || 0)
    const min = Number(dmy[5] || 0)
    const sec = Number(dmy[6] || 0)
    const parsed = new Date(year, month, day, hour, min, sec)
    return Number.isNaN(parsed.getTime()) ? null : parsed
  }

  // Match YYYY-MM-DD (treat pure date as local calendar day to avoid UTC shift)
  const ymdOnly = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)
  if (ymdOnly) {
    const parsed = new Date(Number(ymdOnly[1]), Number(ymdOnly[2]) - 1, Number(ymdOnly[3]))
    return Number.isNaN(parsed.getTime()) ? null : parsed
  }

  const d = new Date(str)
  return Number.isNaN(d.getTime()) ? null : d
}

export function toLocalYMD(date) {
  if (!date) return ''
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function isDateToday(fechaVal) {
  const parsed = parseFechaCreacion(fechaVal)
  if (!parsed) return false
  return toLocalYMD(parsed) === toLocalYMD(new Date())
}

export function isWithinLastDays(fechaVal, days = 7) {
  const parsed = parseFechaCreacion(fechaVal)
  if (!parsed) return false
  const now = new Date()
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const itemMidnight = new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate()).getTime()
  const diffDays = Math.floor((todayMidnight - itemMidnight) / (24 * 60 * 60 * 1000))
  return diffDays >= 0 && diffDays < days
}

export function isWithinDateRange(fechaVal, desdeYmd, hastaYmd) {
  const parsed = parseFechaCreacion(fechaVal)
  if (!parsed) return false
  const itemYmd = toLocalYMD(parsed)
  if (desdeYmd && itemYmd < desdeYmd) return false
  if (hastaYmd && itemYmd > hastaYmd) return false
  return true
}

export function formatFechaDisplay(fechaVal, lang = 'es') {
  const parsed = parseFechaCreacion(fechaVal)
  if (!parsed) return String(fechaVal || '—')
  try {
    return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(parsed)
  } catch {
    return toLocalYMD(parsed)
  }
}

export function getRecordField(row, keys) {
  for (const key of keys) {
    if (row && row[key] !== undefined && row[key] !== null && String(row[key]).trim() !== '') {
      return row[key]
    }
  }
  return ''
}

export function buildExportRows(records) {
  return records.map((row) => ({
    ID: getRecordField(row, ['id', 'id_resultado', 'id_contacto']),
    Nombre: getRecordField(row, ['nombre_completo', 'nombre', 'contacto', 'name', 'full_name']),
    Cargo: getRecordField(row, ['cargo', 'puesto', 'titulo', 'title', 'role']),
    Empresa: getRecordField(row, ['empresa', 'nombre_empresa', 'company', 'company_name']),
    Dominio: getRecordField(row, ['sitio_web', 'dominio', 'domain', 'website']),
    Email: getRecordField(row, ['email', 'correo', 'email_corporativo']),
    Telefono: getRecordField(row, ['telefono', 'whatsapp', 'phone']),
    LinkedIn: getRecordField(row, ['linkedin', 'linkedin_url', 'perfil_linkedin']),
    Industria: getRecordField(row, ['industria', 'sector', 'industry']),
    Tamano: getRecordField(row, ['tamano', 'tamaño', 'tamano_empresa', 'size', 'empleados']),
    Pais: getRecordField(row, ['pais', 'ubicacion', 'country']),
    Verificacion: getRecordField(row, ['verificacion', 'estado_verificacion', 'verificado', 'email_status', 'estado']),
    Fecha_Creacion: getRecordField(row, ['fecha_creacion', 'created_at', 'fecha']),
  }))
}

export function exportRecordsToXlsx(records, filename = 'prospekta_resultados.xlsx') {
  const exportData = buildExportRows(records)
  const worksheet = XLSX.utils.json_to_sheet(exportData)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Resultados')
  XLSX.writeFile(workbook, filename)
}

export function exportRecordsToCsv(records, filename = 'prospekta_resultados.csv') {
  const exportData = buildExportRows(records)
  const worksheet = XLSX.utils.json_to_sheet(exportData)
  const csv = XLSX.utils.sheet_to_csv(worksheet)
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
