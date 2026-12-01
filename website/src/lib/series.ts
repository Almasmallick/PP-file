// Pure derivations from generated/panel.json. No numbers live here, only arithmetic
// the report already uses; scripts/check-home-data.mjs re-checks every one against claims.json.

export type PanelRow = { entity: string; level: string; fy: string } & Record<string, number | string | null>
export type Point = { fy: string; v: number }

// SUM12 finance = the 11 single ports + Kolkata's two docks (SMP has no finance row; report Module B).
export const SUM12_FINANCE = ['ChPA', 'CoPA', 'DPA', 'JNPA', 'KPL', 'MbPA', 'MoPA', 'NMPA', 'PPA', 'VOCPA', 'VPA', 'KDS', 'HDC']
// Turnaround time definition changed in FY2019-20; the two periods are never joined (report Decisions, A2.1).
export const TRT_BREAK_FY = 'FY2019-20'

const num = (x: unknown): number | null => (typeof x === 'number' && Number.isFinite(x) ? x : null)

export function fys(panel: PanelRow[]): string[] {
  return [...new Set(panel.map((r) => r.fy))].sort()
}

export function series(panel: PanelRow[], entity: string, field: string): Point[] {
  return panel
    .filter((r) => r.entity === entity && num(r[field]) !== null)
    .map((r) => ({ fy: r.fy, v: num(r[field]) as number }))
    .sort((a, b) => a.fy.localeCompare(b.fy))
}

/** Major ports' share of all-India cargo, % (ALL / INDIA). */
export function majorShare(panel: PanelRow[]): Point[] {
  const india = new Map(series(panel, 'INDIA', 'cargo_handled').map((p) => [p.fy, p.v]))
  return series(panel, 'ALL', 'cargo_handled')
    .filter((p) => india.has(p.fy))
    .map((p) => ({ fy: p.fy, v: (100 * p.v) / (india.get(p.fy) as number) }))
}

/** Calculated SUM12 operating ratio, % = operating expenditure / operating income. */
export function sum12OperatingRatio(panel: PanelRow[]): Point[] {
  return fys(panel).flatMap((fy) => {
    const rows = panel.filter((r) => r.fy === fy && SUM12_FINANCE.includes(r.entity))
    const exp = rows.map((r) => num(r.operating_expenditure))
    const inc = rows.map((r) => num(r.operating_income))
    if (rows.length !== SUM12_FINANCE.length || exp.includes(null) || inc.includes(null)) return []
    const sum = (xs: (number | null)[]) => xs.reduce<number>((a, x) => a + (x as number), 0)
    return [{ fy, v: (100 * sum(exp)) / sum(inc) }]
  })
}

/** All-major turnaround time in two separate periods, split at the definition break. */
export function trtPeriods(panel: PanelRow[]): [Point[], Point[]] {
  const s = series(panel, 'ALL', 'turnaround_time')
  return [s.filter((p) => p.fy < TRT_BREAK_FY), s.filter((p) => p.fy >= TRT_BREAK_FY)]
}

export const avg2 = (s: Point[], a: string, b: string): number | null => {
  const x = s.find((p) => p.fy === a)?.v
  const y = s.find((p) => p.fy === b)?.v
  return x === undefined || y === undefined ? null : (x + y) / 2
}
