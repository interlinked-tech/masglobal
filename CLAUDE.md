# masGlobal — Guía de desarrollo para Claude Code

## Stack

- **Framework:** Next.js 15/16 App Router — server components por defecto, `'use client'` solo cuando hay estado o eventos del navegador
- **Base de datos / Auth:** Supabase (PostgreSQL + RLS + auth con cookies). `createClient()` para componentes/rutas del usuario; `createServiceClient()` para operaciones admin en rutas API
- **Pagos:** Stripe Checkout hosted → `/api/checkout` crea la sesión → redirect → `/checkout/success?session_id=...`
- **Proveedor eSIM:** Roamify — datos de consumo vía `/api/esim/usage?iccid=...`
- **CSS:** Tailwind v4 (`@import "tailwindcss"`, `@theme inline` en `globals.css`). Para páginas de cara al cliente se usan **inline styles** sobre los tokens CSS para mayor control visual; Tailwind classes se usan en componentes shadcn y en `/admin`

---

## Sistema de diseño "Calor" — estándar de marca para todas las páginas públicas

Todo el frontend de cara al cliente (storefront) sigue el sistema **masGlobal**. Aplica por defecto a cualquier página nueva bajo `app/(storefront)/`.

### Paleta

| Token CSS              | Valor     | Uso                                         |
|------------------------|-----------|---------------------------------------------|
| `--color-magenta`      | `#E9004C` | Color hero / acento primario / CTAs         |
| `--color-navy`         | `#141310` | Negro cálido: texto principal, fondos oscuros|
| `--color-gold`         | `#FF6B1A` | Naranja: acento secundario / badges / highlights |
| `--color-bg`           | `#F4F4F4` | Fondo gris claro                            |
| `--color-gray-mid`     | `#6F7271` | Texto secundario / placeholders             |

Aliases backward-compat (inline styles existentes usan tokens anteriores remapeados):
- `--color-sand` → `#F4F4F4` (era `#fbf3e4`)
- `--color-blue-primary` → `#141310` (era `#0d3b54`)
- `--color-red-cta` → `#E9004C` (era `#f9100c`)
- `--color-lime` → `#FF6B1A` (era `#d3f00a`)

Colores semanticos de datos eSIM (sin cambio: funcionales, no de marca):
- Verde `#1c6b3f` — >50% restante
- Ambar `#d99000` — 20-50% restante
- Rojo `#f9100c` — <20% restante

### Tipografias

Definidas en `app/layout.tsx` como variables CSS:

| Variable           | Fuente              | Uso                                             |
|--------------------|---------------------|-------------------------------------------------|
| `--font-bricolage` | Plus Jakarta Sans   | Headings, numeros grandes, display (`h1`-`h3`)  |
| `--font-sans`      | Inter               | Texto de cuerpo, parrafos, labels               |
| `--font-mono`      | Spline Sans Mono    | Eyebrows, ICCID, badges de categoria, fechas    |

### Patrones de componentes

**Card estandar:**
```
background: #fff
border: 1.5px solid #E0E0E0
border-radius: 18-22px
padding: clamp(16px,2vw,22px)
```

**Boton magenta CTA principal:**
```
background: #E9004C | color: #fff | border-radius: 100px
box-shadow: 0 6px 14px -4px rgba(233,0,76,.45)
font-weight: 700
```

**Boton secundario (outline):**
```
background: #fff | color: #141310
border: 1.5px solid #E0E0E0 (o #141310 para mayor contraste)
border-radius: 100px
```

**Hero de seccion:**
```
background: linear-gradient(160deg, #141310, #1e1b17)
padding: clamp(52px,7vw,88px) clamp(20px,5vw,40px)
Eyebrow: font-mono, font-size 11px, letter-spacing .16em, uppercase, color rgba(255,107,26,.9)
Heading: font-bricolage, font-weight 700, letter-spacing -.035em
```

**Eyebrow (label sobre seccion):**
```
font-family: var(--font-mono)
font-size: 11px | letter-spacing: .14em | text-transform: uppercase | color: #6F7271
```

**Foto placeholder (cuando no hay imagen real):**
```
background: <tint color del destino>
background-image: repeating-linear-gradient(135deg, rgba(255,255,255,.10) 0 2px, transparent 2px 11px)
```
Label en mono 6.5px sobre la imagen.

**Textura de fondo en hero verde/azul:**
```
background-image: repeating-linear-gradient(135deg, rgba(255,255,255,.04) 0 2px, transparent 2px 11px)
```

**Espaciado fluid:**  
Usar `clamp()` para padding y font-size en lugar de breakpoints. Ejemplo: `clamp(20px,5vw,40px)`.

### Páginas existentes con sistema masGlobal aplicado (referencia)

- `/` — landing
- `/planes` — grid de planes
- `/checkout/success` y `/checkout/cancel`
- `/cuenta` — dashboard del usuario
- `/que-es-esim` — guia educativa
- `/ayuda` — centro de ayuda (`'use client'`)
- `/afiliados` — dashboard de referidos (auth-gated)
- `/referidos` — landing publica de referidos
- `/raiz-del-lugar` — redirige a `/` (TODO: programa social masGlobal)

---

## Regla de integridad de datos — NO cifras inventadas

**Nunca publicar estadísticas aspiracionales o no verificadas.** Aplica a todo el sitio:

- No usar cifras de prototipos de diseño que no estén respaldadas por datos reales.
- No usar datos del programa Raíz del Lugar (UAIRA) en el copy de masGlobal.
- Si el diseño incluye cifras que parecen inventadas, **preguntar antes de implementarlas**.

---

## Excepción: /admin

Las páginas bajo `app/(admin)/` quedan **fuera** del sistema masGlobal. Usan el estilo shadcn/Tailwind por defecto (neutro/funcional) ya que son de uso interno. No aplicar la paleta ni las tipografias de marca a rutas admin.

---

## Convenciones de código

- **Sin comentarios** salvo que el "por qué" sea no obvio (workarounds, invariantes ocultos).
- **Sin imports de lucide-react en páginas Calor** — usar SVGs inline para control total del trazo y color.
- **Sin shadcn `<Button>`, `<Card>`, `<Badge>`** en páginas de storefront — estilos inline sobre elementos nativos.
- `'use client'` solo cuando hay `useState`, `useEffect`, o event handlers (`onClick`, etc.).
- Para páginas con datos de Supabase que cambian frecuentemente: `export const dynamic = 'force-dynamic'`.
