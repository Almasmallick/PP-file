// The site's only door to generated data. Pages quote numbers through claim(), never by typing them.
import panelJson from '../data/generated/panel.json'
import portsJson from '../data/generated/ports.json'
import manifestJson from '../data/generated/manifest.json'
import claimsJson from '../data/generated/claims.json'
import approvedJson from '../../release/approved-downloads.json'
import type { PanelRow } from './series'

export type Claim = { claim: string; value: number | null; period: string | null; source: string }
export type Port = (typeof portsJson)[number]
export type Download = { path: string; sha256: string; status: string; approved?: string; note?: string; label?: string }

const claims = claimsJson as Record<string, Claim>

export const panel = panelJson as PanelRow[]
export const ports: Port[] = portsJson
export const manifest = manifestJson
export const downloads = (approvedJson as Download[]).filter((d) => d.status === 'APPROVED')

/** A verified report claim by check_id. Throws on a missing id so a renamed claim fails loudly in dev. */
export function claim(id: string): Claim {
  const c = claims[id]
  if (!c) throw new Error(`claim ${id} not in claims.json`)
  return c
}

const nf = (digits: number) => new Intl.NumberFormat('en-IN', { minimumFractionDigits: digits, maximumFractionDigits: digits })

/** Format a claim's value; a null value reads "not available", never 0. */
export function fmt(id: string, digits = 1): string {
  const v = claim(id).value
  return v === null ? 'not available' : nf(digits).format(v)
}

// Values that round to zero print as 0, never "-0.0".
export const fmtNum = (v: number, digits = 1) => nf(digits).format(Math.abs(v) < 0.5 * 10 ** -digits ? 0 : v)
