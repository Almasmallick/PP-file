// Same Web Mercator as scripts/build_map.mjs; constants come from india_map.json so the two cannot drift.
export type Projection = { lon0: number; lat_top: number; k: number }

const merc = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * (180 / Math.PI)

export function project(p: Projection, lat: number, lon: number): [number, number] {
  return [(lon - p.lon0) * p.k, (merc(p.lat_top) - merc(lat)) * p.k]
}

/** Map units per kilometre at a latitude (Mercator stretches by 1/cos(lat)). */
export function unitsPerKm(p: Projection, lat: number): number {
  return p.k / (111.32 * Math.cos((lat * Math.PI) / 180))
}

/** Marker radius in map units: area proportional to cargo. */
export const radius = (cargo: number, maxCargo: number, rMax: number) => rMax * Math.sqrt(Math.max(0, cargo) / maxCargo)
