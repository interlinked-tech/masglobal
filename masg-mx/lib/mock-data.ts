// Replace with Supabase query when backend is ready.
// Each Package field maps 1:1 to a `packages` table column.

export type Package = {
  id: string
  name: string
  gb: string
  gbValue: number
  price: string
  priceValue: number   // USD — will map to Stripe price_id lookup
  period: string
  newLineGb: string
  popular: boolean
  cardBorderColor: string
  badge: string
  giftLine: string
  features: string[]
  socialNetworks: string[]
}

export type Slide = {
  tag: string
  title: string
  desc: string
}

export type TrustItem = {
  iconKey: 'bolt' | 'eye' | 'card' | 'phone'
  title: string
  desc: string
}

export const PACKAGES: Package[] = [
  {
    id: 'mini',
    name: 'másG Mini',
    gb: '5 GB',
    gbValue: 5,
    price: '$7.99',
    priceValue: 7.99,
    period: 'mes',
    newLineGb: '2 GB',
    popular: false,
    cardBorderColor: 'rgba(255,255,255,0.1)',
    badge: 'Gigas multiplicados × 3 meses',
    giftLine: '2 GB base + 3 GB de regalo por 3 meses',
    features: ['Llamadas y SMS ilimitados', 'Roaming Regional (MEX, EU, CAN)'],
    socialNetworks: ['Instagram', 'Facebook', 'Messenger', 'WhatsApp', 'X', 'Snapchat'],
  },
  {
    id: 'full',
    name: 'másG Full',
    gb: '12 GB',
    gbValue: 12,
    price: '$12.99',
    priceValue: 12.99,
    period: 'mes',
    newLineGb: '5 GB',
    popular: false,
    cardBorderColor: 'rgba(255,255,255,0.1)',
    badge: 'Gigas multiplicados × 6 meses',
    giftLine: '6 GB base + 6 GB de regalo por 6 meses',
    features: ['Llamadas y SMS ilimitados', 'Roaming Regional (MEX, EU, CAN)'],
    socialNetworks: ['Instagram', 'Facebook', 'Messenger', 'WhatsApp', 'X', 'Snapchat'],
  },
  {
    id: 'pro',
    name: 'másG Pro',
    gb: '24 GB',
    gbValue: 24,
    price: '$18.99',
    priceValue: 18.99,
    period: 'mes',
    newLineGb: '12 GB',
    popular: true,
    cardBorderColor: 'rgba(233,0,76,0.5)',
    badge: 'Gigas multiplicados × 12 meses',
    giftLine: '12 GB base + 12 GB de regalo por 1 año',
    features: ['Llamadas y SMS ilimitados', 'Roaming Regional (MEX, EU, CAN)'],
    socialNetworks: ['Instagram', 'Facebook', 'Messenger', 'WhatsApp', 'X', 'Snapchat'],
  },
  {
    id: 'ultra',
    name: 'másG Ultra',
    gb: '50 GB',
    gbValue: 50,
    price: '$29.99',
    priceValue: 29.99,
    period: 'mes',
    newLineGb: '25 GB',
    popular: false,
    cardBorderColor: 'rgba(255,255,255,0.1)',
    badge: 'Gigas multiplicados × 12 meses',
    giftLine: '25 GB base + 25 GB de regalo por 1 año',
    features: ['Llamadas y SMS ilimitados', 'Roaming Regional (MEX, EU, CAN)'],
    socialNetworks: ['Instagram', 'Facebook', 'Messenger', 'WhatsApp', 'X', 'Snapchat'],
  },
]

export const SLIDES: Slide[] = [
  {
    tag: 'Refiere y gana',
    title: 'Trae a un panita, gana megas los dos',
    desc: 'Comparte tu código y ambos reciben datos extra al instante.',
  },
  {
    tag: 'Redes libres',
    title: 'Redes sociales sin gastar tu paquete',
    desc: 'Instagram, TikTok y WhatsApp corren aparte de tus datos.',
  },
  {
    tag: 'Roaming regional',
    title: 'Cruza la frontera sin perder señal',
    desc: 'Cobertura en la región incluida en tus planes Full e Ilimitado.',
  },
  {
    tag: 'Fin de semana',
    title: 'Doble de megas todos los findes',
    desc: 'Sábado y domingo tu paquete rinde el doble, sin costo extra.',
  },
]

export const TRUST_ITEMS: TrustItem[] = [
  { iconKey: 'bolt',  title: 'Activación al toque',  desc: 'Sin filas, sin papeleo. Todo desde la app.' },
  { iconKey: 'eye',   title: 'Cobertura nacional',    desc: 'Señal donde te muevas, en toda la ciudad.' },
  { iconKey: 'card',  title: 'Recarga en segundos',   desc: 'Múltiples métodos de pago disponibles.' },
  { iconKey: 'phone', title: 'Soporte real',          desc: 'Ayuda humana cuando la necesitas.' },
]

export const TRAVEL_COUNTRIES = ['México', 'Estados Unidos', 'Canadá', 'Europa']

// ── Paquetes de recarga (telefonía prepago MX) ────────────────────────────────
// Distintos de PACKAGES (eSIM/SIM). Price en MXN.
// Replace with Supabase query from `recarga_packages` table when backend is ready.

export type RecargaPackage = {
  id: string
  name: string
  gbNum: string   // display-only (e.g. "12", "∞")
  gb: string      // "12 GB" | "Ilimitado"
  tagline: string
  price: string   // formatted "$230"
  priceValue: number
  days: string    // "30 días" | "7 días"
  features: string[]
  badge?: string  // e.g. "Más popular"
}

export type RecargaGroup = {
  label: string
  items: RecargaPackage[]
}

const STD = ['Minutos y SMS ilimitados', 'Redes sociales ilimitadas', 'MX, EE.UU. y Canadá']

export const RECARGA_FEATURED: RecargaPackage[] = [
  { id: 'lite4',  name: 'MASGIGA LITE', gbNum: '4',  gb: '4 GB',  tagline: 'Ideal para uso ligero',                        price: '$160', priceValue: 160, days: '30 días', features: STD },
  { id: 'plus12', name: 'MASGIGA PLUS', gbNum: '12', gb: '12 GB', tagline: 'El favorito, mejor relación precio-datos', badge: 'Más popular', price: '$230', priceValue: 230, days: '30 días', features: STD },
  { id: 'max24',  name: 'MASGIGA MAX',  gbNum: '24', gb: '24 GB', tagline: 'Para quien no se desconecta',                   price: '$350', priceValue: 350, days: '30 días', features: STD },
]

export const RECARGA_GROUPS: RecargaGroup[] = [
  {
    label: 'Otros paquetes mensuales',
    items: [
      { id: 'lite1',   name: 'MASGIGA LITE 1GB',      gbNum: '1',  gb: '1 GB',      price: '$100',   priceValue: 100,  days: '30 días', features: ['100 min, 50 SMS', '614MB solo redes, uso nacional'] },
      { id: 'lite2',   name: 'MASGIGA LITE 2GB',      gbNum: '2',  gb: '2 GB',      price: '$120',   priceValue: 120,  days: '30 días', features: STD },
      { id: 'start5',  name: 'MASGIGA START',         gbNum: '5',  gb: '5 GB',      price: '$180',   priceValue: 180,  days: '30 días', features: STD },
      { id: 'full15',  name: 'MASGIGA FULL',          gbNum: '15', gb: '15 GB',     price: '$250',   priceValue: 250,  days: '30 días', features: STD },
      { id: 'pro35',   name: 'MASGIGA PRO',           gbNum: '35', gb: '35 GB',     price: '$450',   priceValue: 450,  days: '30 días', features: STD },
      { id: 'elite50', name: 'MASGIGA ELITE',         gbNum: '50', gb: '50 GB',     price: '$550',   priceValue: 550,  days: '30 días', features: STD },
      { id: 'ilim',    name: 'MASGIGA ILIMITADO',     gbNum: '∞',  gb: 'Ilimitado', price: '$650',   priceValue: 650,  days: '30 días', features: ['50GB vel. plena + 50GB reducida', ...STD] },
    ],
  },
  {
    label: 'Paquetes por días',
    items: [
      { id: 'd7',  name: 'MASG 7 DÍAS',            gbNum: '6',  gb: '6 GB',  price: '$90',  priceValue: 90,  days: '7 días',  features: STD },
      { id: 'd15', name: 'MASGIGA 10GB × 15 DÍAS', gbNum: '10', gb: '10 GB', price: '$180', priceValue: 180, days: '15 días', features: STD },
      { id: 'd20', name: 'MASGIGA 8GB × 20 DÍAS',  gbNum: '8',  gb: '8 GB',  price: '$200', priceValue: 200, days: '20 días', features: STD },
    ],
  },
  {
    label: 'Planes anuales · 12 meses',
    items: [
      { id: 'anual4',  name: 'MASGIGA ANUAL 4GB',  gbNum: '4',  gb: '4 GB',  price: '$2,000', priceValue: 2000, days: '30 días', features: STD },
      { id: 'anual12', name: 'MASGIGA ANUAL 12GB', gbNum: '12', gb: '12 GB', price: '$2,600', priceValue: 2600, days: '30 días', features: STD },
      { id: 'anual24', name: 'MASGIGA ANUAL 24GB', gbNum: '24', gb: '24 GB', price: '$3,500', priceValue: 3500, days: '30 días', features: STD },
    ],
  },
  {
    label: 'Planes eternos · 24 meses',
    items: [
      { id: 'eterna4',  name: 'MASGIGA ETERNA 4GB',  gbNum: '4',  gb: '4 GB',  price: '$3,600', priceValue: 3600, days: '30 días', features: STD },
      { id: 'eterna12', name: 'MASGIGA ETERNA 12GB', gbNum: '12', gb: '12 GB', price: '$4,500', priceValue: 4500, days: '30 días', features: STD },
      { id: 'eterna24', name: 'MASGIGA ETERNA 24GB', gbNum: '24', gb: '24 GB', price: '$5,900', priceValue: 5900, days: '30 días', features: STD },
    ],
  },
]
