# UAIRA — Guía de desarrollo para Claude Code

## Stack

- **Framework:** Next.js 15/16 App Router — server components por defecto, `'use client'` solo cuando hay estado o eventos del navegador
- **Base de datos / Auth:** Supabase (PostgreSQL + RLS + auth con cookies). `createClient()` para componentes/rutas del usuario; `createServiceClient()` para operaciones admin en rutas API
- **Pagos:** Stripe Checkout hosted → `/api/checkout` crea la sesión → redirect → `/checkout/success?session_id=...`
- **Proveedor eSIM:** Roamify — datos de consumo vía `/api/esim/usage?iccid=...`
- **CSS:** Tailwind v4 (`@import "tailwindcss"`, `@theme inline` en `globals.css`). Para páginas de cara al cliente se usan **inline styles** sobre los tokens CSS para mayor control visual; Tailwind classes se usan en componentes shadcn y en `/admin`

---

## Sistema de diseño "Calor" — estándar de marca para todas las páginas públicas

Todo el frontend de cara al cliente (storefront) sigue el sistema **Calor**. Aplica por defecto a cualquier página nueva bajo `app/(storefront)/`.

### Paleta

| Token CSS              | Valor     | Uso                                      |
|------------------------|-----------|------------------------------------------|
| `--color-sand`         | `#fbf3e4` | Fondo base de todas las páginas públicas |
| `--color-sand-border`  | `#ecdcc2` | Bordes de cards y separadores            |
| `--color-blue-primary` | `#0d3b54` | Color principal: headings, CTAs oscuros  |
| `--color-blue-700`     | `#134b66` | Gradientes azules (hero, CTA bands)      |
| `--color-green-raiz`   | `#2f6f4e` | Raíz del Lugar, impacto, elementos verdes|
| `--color-lime`         | `#d3f00a` | Acento de énfasis, highlights, CTAs lime |
| `--color-red-cta`      | `#f9100c` | CTA principal ("Ver planes", "Comprar")  |
| `--color-ink-soft`     | `#3f5560` | Texto de cuerpo secundario               |
| `--color-muted-brand`  | `#6a7a82` | Texto terciario / placeholders           |

Colores semánticos de datos (barra de consumo eSIM):
- Verde `#1c6b3f` — >50% restante
- Ámbar `#d99000` — 20–50% restante
- Rojo `#f9100c` — <20% restante

Badges de estado eSIM:
- Activa: fg `#1c6b3f` / bg `#dff0e4`
- Pendiente: fg `#8a5a00` / bg `#fbeccb`
- Inactiva/Expirada: fg `#7a8890` / bg `#eef1f0`

### Tipografías

Definidas en `app/layout.tsx` como variables CSS:

| Variable           | Fuente               | Uso                                         |
|--------------------|----------------------|---------------------------------------------|
| `--font-bricolage` | Bricolage Grotesque  | Headings, números grandes, display (`h1`–`h3`) |
| `--font-sans`      | Hanken Grotesk       | Texto de cuerpo, párrafos, labels           |
| `--font-mono`      | Spline Sans Mono     | Eyebrows, ICCID, badges de categoría, fechas en tabla |

### Patrones de componentes

**Card estándar:**
```
background: #fff
border: 1.5px solid #ecdcc2
border-radius: 18–22px
padding: clamp(16px,2vw,22px)
```

**Botón rojo CTA principal:**
```
background: #f9100c | color: #fff | border-radius: 100px
box-shadow: 0 6px 14px -4px rgba(249,16,12,.45)
font-weight: 700
```

**Botón secundario (outline):**
```
background: #fff | color: #0d3b54
border: 1.5px solid #ecdcc2 (o #0d3b54 para mayor contraste)
border-radius: 100px
```

**Hero de sección:**
```
background: linear-gradient(160deg, #0d3b54, #134b66)
padding: clamp(52px,7vw,88px) clamp(20px,5vw,40px)
Eyebrow: font-mono, font-size 11px, letter-spacing .16em, uppercase, color rgba(211,240,10,.9)
Heading: font-bricolage, font-weight 800, letter-spacing -.035em
```

**Eyebrow (label sobre sección):**
```
font-family: var(--font-mono)
font-size: 11px | letter-spacing: .14em | text-transform: uppercase | color: #a08a6a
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

### Páginas existentes con Calor aplicado (referencia)

- `/` — landing
- `/packages` — grid de planes
- `/checkout/success` y `/checkout/cancel`
- `/account` — dashboard del usuario
- `/raiz-del-lugar` — programa de impacto
- `/que-es-esim` — guía educativa
- `/ayuda` — centro de ayuda (`'use client'`)
- `/partner` — dashboard de referidos (auth-gated)
- `/referidos` — landing pública de referidos

---

## Regla de integridad de datos — NO cifras inventadas

**Nunca publicar estadísticas aspiracionales o no verificadas.** Aplica a todo el sitio:

- No usar cifras de prototipos de diseño que no estén respaldadas por datos reales (ej. "+12k árboles", "9 comunidades", "84t sargazo recolectado por el programa").
- Para métricas del programa Raíz del Lugar: mantener texto honesto de "fase inicial, sin alianzas firmadas todavía" hasta que existan datos reales.
- Los datos del problema del sargazo sí son reales y verificables (16,000 toneladas / $150M anuales) — se pueden usar en contexto.
- Si el diseño incluye cifras que parecen inventadas, **preguntar antes de implementarlas**.

---

## Excepción: /admin

Las páginas bajo `app/(admin)/` quedan **fuera** del sistema Calor. Usan el estilo shadcn/Tailwind por defecto (neutro/funcional) ya que son de uso interno. No aplicar la paleta ni las tipografías de marca a rutas admin.

---

## Convenciones de código

- **Sin comentarios** salvo que el "por qué" sea no obvio (workarounds, invariantes ocultos).
- **Sin imports de lucide-react en páginas Calor** — usar SVGs inline para control total del trazo y color.
- **Sin shadcn `<Button>`, `<Card>`, `<Badge>`** en páginas de storefront — estilos inline sobre elementos nativos.
- `'use client'` solo cuando hay `useState`, `useEffect`, o event handlers (`onClick`, etc.).
- Para páginas con datos de Supabase que cambian frecuentemente: `export const dynamic = 'force-dynamic'`.
