# REBRANDING_TODO — masGlobal

Referencias de UAIRA que requieren accion manual o aun no se pudieron resolver automaticamente.

---

## Pendientes criticos (bloquean el lanzamiento)

### 1. Logo
- [ ] Agregar `/public/logo-masglobal.png` con el logo real de masG/masGlobal.
  - El codigo ya apunta a `/logo-masglobal.png` en navbar, footer y `components/layout/logo.tsx`.
  - Hasta que exista el archivo, el logo aparecera roto.

### 2. Favicon / OG image
- [ ] Reemplazar `/public/` con favicon real de masGlobal (actualmente usa el default de Next.js).
- [ ] Agregar imagen `og:image` real en `app/layout.tsx` (metadata.openGraph.images).
  - El dominio provisional es `masglobal.mx` — configurar cuando el dominio este activo.

### 3. Supabase
- [ ] Crear proyecto Supabase nuevo para masGlobal (no comparte DB con UAIRA).
- [ ] Correr las migraciones del schema en el nuevo proyecto.
- [ ] Actualizar `supabase/.temp/linked-project.json` con el nuevo project ID.
- [ ] Variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.

### 4. Stripe
- [ ] Crear cuenta/proyecto Stripe para masGlobal.
- [ ] Variables: `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`.
- [ ] Crear los productos/precios en Stripe (si aplica).

### 5. Roamify
- [ ] Crear cuenta de proveedor eSIM para masGlobal (o verificar si se puede reutilizar).
- [ ] Variables: `ROAMIFY_API_KEY`, `ROAMIFY_WEBHOOK_SECRET`.

### 6. Email transaccional (Resend)
- [ ] Crear cuenta Resend con el dominio `masglobal.mx`.
- [ ] Verificar el dominio para poder enviar desde `no-reply@masglobal.mx` y `hola@masglobal.mx`.
- [ ] Variable: `RESEND_API_KEY`.
- [ ] En los emails HTML de `services/notification.ts`, las imagenes referenciadas como `https://masglobal.mx/images/...` no existiran hasta que el dominio este activo y las imagenes subidas. Actualizar las URLs o usar un CDN.

### 7. WhatsApp / Twilio
- [ ] Crear numero WhatsApp Business para masGlobal (actualmente usa `+52 1 56 6541 8388` de UAIRA).
- [ ] Actualizar el numero de WhatsApp en `app/layout.tsx` (boton flotante, href `https://wa.me/...`).
- [ ] Variables: `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM`, `TWILIO_TEMPLATE_WELCOME_SID`.
- [ ] Crear template de WhatsApp aprobado para masGlobal.

### 8. Instagram / Redes sociales
- [ ] El footer apunta a `https://instagram.com/masglobal` — crear o actualizar al handle real.
- [ ] El `aria-label` dice "masGlobal en Instagram" — correcto, pero el URL puede cambiar.

---

## Pendientes de diseno (no bloquean, pero visualmente pendientes)

### 9. Colores en inline styles (legacy del fork)
Muchos componentes de storefront usan colores hardcodeados del sistema "Calor" de UAIRA en lugar de los nuevos tokens CSS de masGlobal. Los tokens en `globals.css` ya estan remapeados (backward-compat), pero los inline styles con hex literal aun muestran colores del sistema anterior. Archivos con mayor impacto visual:

- `app/(storefront)/page.tsx` — hero, cards de "Como funciona", seccion "Por que masGlobal"
- `app/(storefront)/referidos/page.tsx` — hero gradient `#0d3b54`/`#134b66`
- `app/(storefront)/ayuda/page.tsx` — hero y cards
- `components/esim/cart-drawer.tsx` — boton de pago (`#f9100c`)
- `components/esim/package-card.tsx` — colores de tarjeta
- `components/esim/destination-card.tsx` — tints de destino
- `app/(storefront)/cuenta/page.tsx` — colores residuales `#fbf3e4`, `#0d3b54`

### 10. Programa de impacto / social
- La pagina `/raiz-del-lugar` ahora redirige a `/` pero el contenido original esta preservado en el archivo.
- Referencias al "5% a Raiz del Lugar" han sido removidas o marcadas con `TODO` en:
  - `app/(storefront)/page.tsx` (seccion oculta con `{false && ...}`)
  - `components/esim/cart-drawer.tsx`
  - `components/account/account-esims.tsx`
  - `app/(storefront)/checkout/success/page.tsx`
  - `app/(storefront)/cuenta/page.tsx`
  - `app/(storefront)/afiliados/page.tsx`
  - `components/landing/landing-faq.tsx`
  - `services/notification.ts` (bloque de email)
- Cuando se defina el programa de impacto de masGlobal, buscar todos los `TODO: programa social masGlobal` en el codebase.

### 11. Imagenes del storefront
- `/public/images/artesana-raiz.jpg` — imagen del programa de UAIRA, aun referenciada en la seccion oculta de `page.tsx`. Reemplazar o eliminar cuando se defina el programa masGlobal.
- Las imagenes de afiliados en `/public/images/afiliados/` pueden necesitar actualizacion de marca.

---

## Configuracion de proyecto

### 12. Variables de entorno
- [ ] Crear `.env.local` con todas las variables para el ambiente de desarrollo masGlobal.
- [ ] Actualizar variables en Vercel para produccion cuando el proyecto este listo.
- Variables clave: `NEXT_PUBLIC_APP_URL=https://masglobal.mx`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_CLARITY_ID`.

### 13. Sentry
- [ ] Crear proyecto Sentry para masGlobal.
- [ ] Variable: `SENTRY_DSN` (en `sentry.*.config.ts`).

### 14. Google Analytics / Clarity
- [ ] Crear propiedad GA4 para masGlobal.
- [ ] Crear proyecto Clarity para masGlobal.
- [ ] Variables: `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_CLARITY_ID`.

### 15. Dominio
- [ ] Configurar dominio `masglobal.mx` en Vercel.
- [ ] Actualizar `NEXT_PUBLIC_APP_URL` al dominio final.

---

## Resuelto en este rebranding

- [x] Nombre del proyecto en `package.json`: `masglobal`
- [x] Nombre del proyecto en `supabase/config.toml`: `masglobal`
- [x] Metadatos SEO en `app/layout.tsx`: title `masGlobal`, description actualizada
- [x] Fuentes: Plus Jakarta Sans (headings) + Inter (body) — ya activo en `app/layout.tsx`
- [x] Paleta en `app/globals.css`: tokens masGlobal con backward-compat
- [x] Logo: referencias actualizadas a `/logo-masglobal.png` en navbar, footer, logo.tsx
- [x] Copy "UAIRA" → "masGlobal" en todas las paginas de storefront
- [x] Emails transaccionales: marca, fuentes, colores y URLs actualizados
- [x] WhatsApp agent: nombre de marca, emails y URL por defecto actualizados
- [x] Cron de cierre de conversaciones: nombre de marca actualizado
- [x] Paginas legales: referencias de marca y emails actualizados
- [x] Raiz del Lugar: seccion ocultada con `TODO` en landing y componentes; pagina redirige a `/`
- [x] Instagram: handle provisional `masglobal` (actualizar al real cuando este creado)
- [x] README.md: actualizado a masGlobal
- [x] CLAUDE.md: sistema de diseno actualizado a paleta y tipografias masGlobal
