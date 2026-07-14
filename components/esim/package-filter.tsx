'use client'
import { useState, useEffect, useRef, useMemo } from 'react'
import type { CSSProperties } from 'react'
import Fuse from 'fuse.js'
import { DestinationCard } from './destination-card'
import { ALLOWED_DAYS } from '@/lib/catalog'
import type { DestinationGroup } from '@/types'

interface Props {
  initialDestinations:   DestinationGroup[]
  initialTotal:          number
  initialUnlimitedTotal: number
  initialDataTotal:      number
  initialAvailableDays:  number[]
  initialDestino?:       string | null
  initialPlanType?:      'unlimited' | 'data'
}

const PAGE_SIZE = 48

const GEO_TABS = [
  { value: 'any',      label: 'Todas'    },
  { value: 'popular',  label: 'Popular'  },
  { value: 'regional', label: 'Regional' },
  { value: 'global',   label: 'Global'   },
] as const
type GeoTab = (typeof GEO_TABS)[number]['value']

const DATA_SIZE_OPTIONS = [
  { label: 'Cualquier tamaño', value: 'any'  },
  { label: '1–3 GB',           value: '0-3'  },
  { label: '3–10 GB',          value: '3-10' },
  { label: '10+ GB',           value: '10+'  },
]

const REGION_ES: Record<string, string> = {
  Africa:                          'África',
  Antilles:                        'Antillas',
  Asia:                            'Asia',
  'Asia Lite':                     'Asia Lite',
  'Asia One Year':                 'Asia 1 año',
  'Asia Sprint':                   'Asia Sprint',
  Australasia:                     'Oceanía',
  Balkans:                         'Balcanes',
  'Caribbean Islands':             'Islas del Caribe',
  Europe:                          'Europa',
  'Europe & United States':        'Europa y EE.UU.',
  'Europe Lite':                   'Europa Lite',
  'Europe Plus':                   'Europa Plus',
  'Europe Sprint':                 'Europa Sprint',
  Global:                          'Todo el mundo',
  Mediterranean:                   'Mediterráneo',
  'Middle East':                   'Medio Oriente',
  'North America':                 'América del Norte',
  Oceania:                         'Oceanía',
  'South America':                 'América del Sur',
  'Southeast Asia':                'Sudeste Asiático',
  'Southeast Asia 4 Countries':    'Sudeste Asiático (4 países)',
  'Southeast Asia Premium':        'Sudeste Asiático Premium',
  'Walk the line - North America': 'Walk the line: Norteamérica',
  'Walk the line - South America': 'Walk the line: Sudamérica',
}

let _dn: Intl.DisplayNames | null = null
function esName(code: string): string {
  if (!code || !/^[A-Za-z]{2,3}$/.test(code)) return code
  if (!_dn) { try { _dn = new Intl.DisplayNames(['es'], { type: 'region' }) } catch { _dn = null } }
  try { return _dn?.of(code) ?? code } catch { return code }
}

function destLabel(dest: DestinationGroup): string {
  if (dest.geography === 'global')   return 'Todo el mundo'
  if (dest.geography === 'regional') return REGION_ES[dest.region] ?? dest.region
  if (dest.countries.length === 1)   return esName(dest.countries[0])
  return dest.countries.slice(0, 3).map(esName).join(', ')
}

function normalize(s: string): string {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

function dayLabel(d: number) { return d === 1 ? '1 día' : `${d} días` }

function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function CalorSelect({
  value, onChange, options,
}: {
  value: string
  onChange: (v: string) => void
  options: { label: string; value: string }[]
}) {
  return (
    <div style={{ position: 'relative', minWidth: 160, flex: '0 0 auto' }}>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          appearance: 'none', WebkitAppearance: 'none',
          background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 10,
          padding: '9px 36px 9px 12px', color: '#1B1F3B',
          fontFamily: 'var(--font-sans)', fontSize: 14, cursor: 'pointer',
          width: '100%', outline: 'none',
        }}
      >
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <span style={{
        position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
        color: '#6F7271', pointerEvents: 'none', fontSize: 12, lineHeight: 1,
      }}>▾</span>
    </div>
  )
}

export function PackageFilter({
  initialDestinations,
  initialTotal,
  initialUnlimitedTotal,
  initialDataTotal,
  initialAvailableDays,
  initialDestino,
  initialPlanType = 'unlimited',
}: Props) {
  const [geoTab,        setGeoTab       ] = useState<GeoTab>('any')
  const [planType,      setPlanType     ] = useState<'unlimited' | 'data'>(initialPlanType)
  const [duration,      setDuration     ] = useState('any')
  const [dataSize,      setDataSize     ] = useState('any')
  const [search,        setSearch       ] = useState<string>(() =>
    initialDestino && !/^[A-Z]{2}$/i.test(initialDestino) ? initialDestino : ''
  )
  const [searchFocused, setSearchFocused] = useState(false)

  // Full dataset from API (no text-search filter — that's done client-side via Fuse)
  const [allDests,      setAllDests     ] = useState<DestinationGroup[]>(initialDestinations)
  const [unlimitedTotal, setUnlimitedTotal] = useState(initialUnlimitedTotal)
  const [dataTotal,      setDataTotal    ] = useState(initialDataTotal)
  const [availableDays,  setAvailableDays] = useState(initialAvailableDays)
  const [visibleCount,   setVisibleCount ] = useState(PAGE_SIZE)
  const [loading,        setLoading      ] = useState(false)
  const [error,          setError        ] = useState<string | null>(null)
  const [expandedKey,    setExpandedKey  ] = useState<string | null>(null)

  const searchTimer  = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const mounted      = useRef(false)
  const autoExpanded = useRef(false)

  const durationOptions = [
    { label: 'Cualquier duración', value: 'any' },
    ...(availableDays.length > 0 ? availableDays : ALLOWED_DAYS)
      .map(d => ({ label: dayLabel(d), value: String(d) })),
  ]

  // Fuse.js index — rebuilt only when allDests changes (not on every keystroke)
  const fuseIndex = useMemo(() => {
    if (allDests.length === 0) return null
    const labeled = allDests.map(d => ({ dest: d, label: normalize(destLabel(d)) }))
    return new Fuse(labeled, {
      keys:           ['label'],
      threshold:      0.35,
      ignoreLocation: true,
      minMatchCharLength: 2,
    })
  }, [allDests])

  // Filtered set: Fuse.js when search active, full set otherwise
  const filteredDests = useMemo(() => {
    const q = search.trim()
    if (!q || !fuseIndex) return allDests
    return fuseIndex.search(normalize(q)).map(r => r.item.dest)
  }, [fuseIndex, search, allDests])

  // Reset visible count when the filtered set changes
  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [filteredDests])

  const destinations = filteredDests.slice(0, visibleCount)
  const hasMore      = visibleCount < filteredDests.length

  function buildUrl(promoteDestino?: string | null) {
    const params = new URLSearchParams({
      geography: geoTab,
      duration,
      type:      planType,
      region:    'all',
      dataSize,
    })
    if (promoteDestino) params.set('destino', promoteDestino)
    return `/api/destinations?${params}`
  }

  async function doFetch(promoteDestino?: string | null) {
    setLoading(true)
    setExpandedKey(null)
    setError(null)
    try {
      const res = await fetch(buildUrl(promoteDestino))
      if (!res.ok) {
        const text = await res.text().catch(() => 'Error desconocido')
        throw new Error(`API error ${res.status}: ${text.slice(0, 200)}`)
      }
      const json = await res.json() as {
        destinations:   DestinationGroup[]
        total:          number
        unlimitedTotal: number
        dataTotal:      number
        availableDays:  number[]
      }

      setAllDests(json.destinations ?? [])
      setUnlimitedTotal(json.unlimitedTotal ?? 0)
      setDataTotal(json.dataTotal ?? 0)
      if (json.availableDays?.length) setAvailableDays(json.availableDays)

      if (duration !== 'any' && json.availableDays?.length && !json.availableDays.includes(parseInt(duration))) {
        setDuration('any')
      }

      const total = json.total ?? 0
      if (total === 0) {
        if (planType === 'unlimited' && (json.dataTotal ?? 0) > 0) setPlanType('data')
        else if (planType === 'data' && (json.unlimitedTotal ?? 0) > 0) setPlanType('unlimited')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar los planes')
    } finally {
      setLoading(false)
    }
  }

  // Auto-expand deep-linked destination
  useEffect(() => {
    if (!initialDestino || autoExpanded.current || allDests.length === 0) return
    const upper = initialDestino.toUpperCase()
    const norm  = normalize(initialDestino)
    const match = allDests.find(d =>
      (d.countries.length === 1 && d.countries[0].toUpperCase() === upper) ||
      (d.geography === 'regional' && d.region.toUpperCase() === upper) ||
      normalize(destLabel(d)) === norm
    )
    if (!match) return
    autoExpanded.current = true
    setExpandedKey(match.key)

    // Ensure the destination is visible
    const idx = filteredDests.findIndex(d => d.key === match.key)
    if (idx >= visibleCount) setVisibleCount(idx + 1)

    setTimeout(() => {
      document.getElementById(`dest-${match.key}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 120)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allDests])

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      // Always fetch full dataset on mount (needed for Fuse.js to cover all destinations)
      doFetch(initialDestino)
      return
    }
    doFetch()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geoTab, planType, duration, dataSize])

  // Search is client-side only — no API call on search change
  // (filteredDests memo handles it)

  function tabBtn(value: GeoTab, label: string) {
    const active = geoTab === value
    return (
      <button
        key={value}
        onClick={() => setGeoTab(value)}
        style={{
          padding: '7px 16px', borderRadius: 100, border: 'none',
          background: active ? '#1B1F3B' : 'transparent',
          color: active ? '#fff' : '#6F7271',
          fontFamily: 'var(--font-sans)', fontSize: 13.5, fontWeight: 700,
          cursor: 'pointer', transition: 'background 0.15s, color 0.15s',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </button>
    )
  }

  function typeTabStyle(active: boolean): CSSProperties {
    return {
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '9px 18px', borderRadius: 100, cursor: 'pointer',
      fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 700,
      border: `1.5px solid ${active ? '#1B1F3B' : '#E0E0E0'}`,
      background: active ? '#1B1F3B' : '#fff',
      color: active ? '#fff' : '#1B1F3B',
      transition: 'all 0.15s',
    }
  }

  function typeTabCount(n: number, active: boolean) {
    return (
      <span style={{
        fontSize: 12, fontWeight: 600, lineHeight: 1,
        padding: '2px 7px', borderRadius: 20,
        background: active ? 'rgba(255,255,255,.18)' : '#F4F4F4',
        color: active ? 'rgba(255,255,255,.85)' : '#6F7271',
      }}>
        {loading ? '…' : n.toLocaleString()}
      </span>
    )
  }

  const resultCount = search.trim() ? filteredDests.length : allDests.length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Geography tabs ── */}
      <div style={{
        display: 'flex', gap: 2, overflowX: 'auto',
        background: '#F4F4F4', borderRadius: 100,
        padding: 3, width: 'fit-content',
      }}>
        {GEO_TABS.map(t => tabBtn(t.value, t.label))}
      </div>

      {/* ── Search + Duration (+ DataSize for data tab) ── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ position: 'relative', flex: '1 1 200px', minWidth: 0 }}>
          <span style={{
            position: 'absolute', left: 12, top: '50%',
            transform: 'translateY(-50%)', color: '#6F7271',
            pointerEvents: 'none', display: 'flex',
          }}>
            <SearchIcon />
          </span>
          <input
            type="search"
            placeholder="Buscar destino…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={{
              width: '100%', boxSizing: 'border-box',
              paddingLeft: 36, paddingRight: 12, paddingTop: 9, paddingBottom: 9,
              border: `1.5px solid ${searchFocused ? '#1B1F3B' : '#E0E0E0'}`, borderRadius: 10,
              background: '#fff', color: '#1B1F3B',
              fontFamily: 'var(--font-sans)', fontSize: 14, outline: 'none',
            }}
          />
        </div>

        {planType === 'data' && (
          <CalorSelect value={dataSize} onChange={setDataSize} options={DATA_SIZE_OPTIONS} />
        )}

        <CalorSelect value={duration} onChange={setDuration} options={durationOptions} />
      </div>

      {/* ── Plan type tabs ── */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button onClick={() => setPlanType('unlimited')} style={typeTabStyle(planType === 'unlimited')}>
          Planes Ilimitados
          {typeTabCount(unlimitedTotal, planType === 'unlimited')}
        </button>
        <button onClick={() => setPlanType('data')} style={typeTabStyle(planType === 'data')}>
          Planes por Datos
          {typeTabCount(dataTotal, planType === 'data')}
        </button>
      </div>

      {/* ── Results count ── */}
      <p style={{ fontSize: 13.5, color: '#6F7271', margin: 0, fontFamily: 'var(--font-sans)' }}>
        {loading
          ? 'Buscando…'
          : error
          ? null
          : `${resultCount.toLocaleString()} destino${resultCount !== 1 ? 's' : ''} encontrado${resultCount !== 1 ? 's' : ''}`}
      </p>

      {/* ── Error state ── */}
      {error && (
        <div style={{
          padding: '16px 20px', borderRadius: 12,
          background: '#fff5f5', border: '1.5px solid #fecaca',
          color: '#b91c1c', fontFamily: 'var(--font-sans)', fontSize: 14,
        }}>
          {error}
          <button
            onClick={() => doFetch()}
            style={{
              marginLeft: 12, fontWeight: 700, color: '#b91c1c',
              background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline',
            }}
          >
            Reintentar
          </button>
        </div>
      )}

      {/* ── Grid / skeleton / empty ── */}
      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16, alignItems: 'start' }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} style={{
              height: 180, background: '#fff', border: '1.5px solid #E0E0E0',
              borderRadius: 20, opacity: 0.5,
            }} />
          ))}
        </div>
      ) : !error && destinations.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px 24px', color: '#6F7271', fontFamily: 'var(--font-sans)' }}>
          {search.trim() ? (
            <span>
              {`Sin resultados para "${search}" en esta pestaña.`}
              {planType === 'unlimited' && dataTotal > 0 && (
                <> {' '}
                  <button
                    onClick={() => setPlanType('data')}
                    style={{ color: '#E9004C', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline', fontFamily: 'var(--font-sans)', fontSize: 'inherit' }}
                  >
                    Buscar en Planes por Datos
                  </button>
                </>
              )}
              {planType === 'data' && unlimitedTotal > 0 && (
                <> {' '}
                  <button
                    onClick={() => setPlanType('unlimited')}
                    style={{ color: '#E9004C', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline', fontFamily: 'var(--font-sans)', fontSize: 'inherit' }}
                  >
                    Buscar en Planes Ilimitados
                  </button>
                </>
              )}
            </span>
          ) : 'Ningún destino coincide con tus filtros.'}
        </div>
      ) : !error ? (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16, alignItems: 'start' }}>
            {destinations.map(dest => (
              <div key={dest.key} id={`dest-${dest.key}`}>
                <DestinationCard
                  dest={dest}
                  isExpanded={expandedKey === dest.key}
                  onToggle={() => setExpandedKey(expandedKey === dest.key ? null : dest.key)}
                />
              </div>
            ))}
          </div>
          {hasMore && (
            <div style={{ textAlign: 'center', marginTop: 8 }}>
              <button
                onClick={() => setVisibleCount(v => v + PAGE_SIZE)}
                style={{
                  padding: '11px 32px', borderRadius: 100,
                  border: '1.5px solid #E0E0E0', background: '#fff',
                  color: '#1B1F3B', fontFamily: 'var(--font-sans)',
                  fontSize: 14, fontWeight: 600, cursor: 'pointer',
                }}
              >
                Ver más destinos
              </button>
            </div>
          )}
        </>
      ) : null}
    </div>
  )
}
