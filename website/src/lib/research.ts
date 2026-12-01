// Stage 5+6 data access. Every array here is a verbatim export of an outputs/tables CSV (see build_data.py 3b).
import commodityJson from '../data/generated/commodity.json'
import opsJson from '../data/generated/ops_classes.json'
import financeJson from '../data/generated/finance.json'
import capacityJson from '../data/generated/capacity.json'
import pwJson from '../data/generated/portwatch.json'
import pwAgreeJson from '../data/generated/portwatch_agreement.json'
import fSysJson from '../data/generated/forecast_system.json'
import fPortsJson from '../data/generated/forecast_ports.json'
import capOutJson from '../data/generated/capacity_outlook.json'
import findingsJson from '../data/generated/findings.json'
import mumbaiJson from '../data/generated/mumbai_bridge.json'
import { panel } from './data'
import { series, type Point } from './series'

type N = number | null
export const commodity = commodityJson as { entity: string; commodity: string; fy: string; mt: N }[]
export const opsClasses = opsJson as { entity: string; indicator: string; window: string; class: string; unit: string; better: string }[]
export const finance = financeJson as { fy: string; entity: string; operating_ratio: N; rev_per_t_real: N; opex_per_t_real: N }[]
export const capacity = capacityJson as { entity: string; fy: string; cargo_mt: N; capacity_mt: N; utilisation_pct: N }[]
export const portwatch = pwJson as { geography: string; fy: string; official_mt: N; portwatch_mt: N; ratio: N }[]
export const pwAgreement = pwAgreeJson as { geography: string; cagr_official: N; cagr_portwatch: N; same_direction_of_4: N; mean_ratio: N }[]
export const forecastSystem = fSysJson as { fy: string; central: number; low80: number; high80: number }[]
export const forecastPorts = fPortsJson as { entity: string; fy: string; central: number; low80: number; high80: number; model: string }[]
export const capacityOutlook = capOutJson as { entity: string; capacity_mt: N; util_central: N; util_low80: N; util_high80: N; band: string | null }[]
export type Findings = {
  operations: { window: string; growth: string; verdict: string; classification: string }[]
  finance: { window: string; category: string; evidence: string }[]
  capacity: string | null
  outlook: string | null
  risk: string | null
  portwatch_confidence: string | null
}
export const findings = findingsJson as Record<string, Findings>
export const mumbaiBridge = mumbaiJson as { line: string; fy2024_25: string | number; fy2023_24: string | number; source: string; value_type: string; note: string | null }[]

const pts = <T extends { fy: string }>(rows: T[], key: keyof T): Point[] =>
  rows.filter((r) => typeof r[key] === 'number').map((r) => ({ fy: r.fy, v: r[key] as number })).sort((a, b) => a.fy.localeCompare(b.fy))

export const financeSeries = (entity: string, key: 'operating_ratio' | 'rev_per_t_real' | 'opex_per_t_real') =>
  pts(finance.filter((r) => r.entity === entity), key)
export const utilisationSeries = (entity: string) => pts(capacity.filter((r) => r.entity === entity), 'utilisation_pct')

/** PortWatch merges Mumbai and JNPA into one geography. */
export const pwGeography = (code: string) => (code === 'MbPA' || code === 'JNPA' ? 'MBPA_JNPA' : code)
export const pwSeries = (geo: string, key: 'official_mt' | 'portwatch_mt' | 'ratio') => pts(portwatch.filter((r) => r.geography === geo), key)

/** Compound annual growth between two panel years, calculated (same formula as report Module A). */
export function cagr(entity: string, field = 'cargo_handled', from = 'FY2010-11', to = 'FY2024-25'): N {
  const s = series(panel, entity, field)
  const a = s.find((p) => p.fy === from)?.v
  const b = s.find((p) => p.fy === to)?.v
  const years = Number(to.slice(2, 6)) - Number(from.slice(2, 6))
  return a && b && years > 0 ? 100 * ((b / a) ** (1 / years) - 1) : null
}

export const COMMODITIES = ['POL (crude & products)', 'Coal', 'Iron ore', 'Fertiliser', 'Fertiliser raw material', 'Foodgrains', 'Others (incl. containers)']

/** Commodity mix for the first and last year a port reports it. */
export function commodityEnds(entity: string) {
  const rows = commodity.filter((r) => r.entity === entity && r.mt !== null)
  const years = [...new Set(rows.map((r) => r.fy))].sort()
  const mix = (fy: string) => COMMODITIES.map((c) => ({ commodity: c, mt: rows.find((r) => r.fy === fy && r.commodity === c)?.mt ?? null }))
  return { years, first: years.length ? { fy: years[0], mix: mix(years[0]) } : null, last: years.length ? { fy: years[years.length - 1], mix: mix(years[years.length - 1]) } : null }
}

export const opsClass = (entity: string, indicator: string) => opsClasses.filter((r) => r.entity === entity && r.indicator === indicator)
