# masGlobal — Plataforma eSIM

masGlobal es una plataforma de eSIM para viajeros bajo la marca **másG** de Interlinked. Permite comprar planes de datos para mas de 200 destinos sin tarjeta SIM física.

Este repositorio es un fork de UAIRA, adaptado a la nueva marca. Los ambientes de Supabase, Stripe, Roamify y demás servicios son independientes y se deben aprovisionar por separado.

## Stack

- **Framework:** Next.js 16 App Router
- **Base de datos / Auth:** Supabase (PostgreSQL + RLS)
- **Pagos:** Stripe Checkout
- **Proveedor eSIM:** Roamify
- **CSS:** Tailwind v4 + inline styles

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Variables de entorno

Copia `.env.example` a `.env.local` y completa los valores con las credenciales de los servicios masGlobal.

## Pendientes post-fork

Ver `REBRANDING_TODO.md` para la lista completa de tareas de rebranding que requieren accion manual.
