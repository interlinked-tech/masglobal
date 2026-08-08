# Handoff: másG WebApp (marca másGlobal)

## Overview
Sitio web/webapp de másG, operador móvil prepago (marca paraguas másGlobal). Incluye home con paquetes, portabilidad, recarga, suscripción recurrente, programa de afiliados, centro de ayuda y área de cliente "Mi másG". Tono: energético, directo, lenguaje calle/joven, inspirado en la estructura de navegación/estilo de tuenti.ec pero con identidad visual propia de másG.

## About the Design Files
Los archivos `.dc.html` incluidos son **referencias de diseño** construidas en un entorno de prototipado propio (HTML con estilos inline, sin frameworks de producción). No son código para copiar tal cual: úsalos para **recrear el diseño en el stack real del proyecto** (React/Next, Vue, etc. — si no hay stack elegido aún, recomendamos React + un CSS-in-JS o Tailwind). Todo el layout está en estilos inline con algunas `@media` en un `<style>` embebido — al recrear, conviene mover eso a un sistema de estilos real (tokens, componentes reutilizables).

## Fidelity
**Alta fidelidad (hifi)**: colores, tipografía, espaciados y textos están definidos y listos para producción. Reconstruir pixel-perfect usando estos valores. El contenido (nombres, montos, referidos, etc.) es **placeholder realista** — reemplazar con datos reales/API antes de lanzar.

## Design Tokens

### Colores de marca
| Rol | Hex |
|---|---|
| Magenta (primario / CTA) | `#E9004C` |
| Negro cálido (fondo oscuro / texto) | `#141310` |
| Naranja (acento) | `#FF6B1A` |
| Gris claro (superficies) | `#F4F4F4` |
| Gris medio (texto secundario) | `#6F7271` |
| Blanco | `#FFFFFF` |

### Criterio de uso (confirmado)
- **Magenta `#E9004C`**: solo botones/CTAs de acción (comprar, pagar, activar, iniciar sesión), estados de selección/checked, links y el ítem activo del nav. Nunca en texto puramente informativo.
- **Naranja `#FF6B1A`**: etiquetas de sección ("eyebrows"), badges, iconos, acentos decorativos y elementos de estilo de vida/aspiración (Travel eSIM, Afiliados).
- **Negro cálido `#141310`**: fondo de momentos de transacción/compromiso (pago, portabilidad, suscripción, login) — transmite seriedad/confianza.
- Las 7 páginas fueron auditadas y corregidas bajo este criterio (eyebrows que antes usaban magenta se movieron a naranja).

Colores de estado usados en los prototipos (no confirmados por marca, sugeridos para no confundir con magenta):
- Éxito: `#2FAE66`
- Advertencia/por vencer: `#B7883E` sobre fondo `rgba(255,107,26,0.1)`
- WhatsApp (botón flotante): `#25D366`

Grises de UI adicionales usados sobre fondo oscuro: `#1C1A15` (tarjetas sobre negro), `#2A2820`/`#3A362C` (bordes sobre negro), `#8A8C8B`/`#6F6D64`/`#B7B5AE` (textos secundarios sobre negro).

### Tipografía
- Encabezados: **Plus Jakarta Sans** (600/700/800)
- Cuerpo: **Inter** (400/500/600)
- Escala usada: hero 34-40px, H2 sección 22-36px, body 13.5-15px, labels/badges 12-13px uppercase con letter-spacing 0.6-1px.

### Radios y espaciado
- Botones: `border-radius: 999px` (pill) en casi todos los CTAs.
- Tarjetas: `16px-24px` de radio.
- Contenedor máx: `1180px-1320px` según página, `800px` en contenido de Ayuda.
- Gap estándar entre tarjetas/grids: `14-32px`.

## Screens / Views

### 1. Homepage (`másG Homepage.dc.html`)
- Header fijo (sticky) blanco, con logo, nav (Paquetes, Portabilidad, Suscripción, Travel eSIM, Afiliados, Ayuda) y botones fijos Recarga (magenta) + Mi másG (outline negro).
- Hero con CTA "comprar/activar paquete".
- Carrusel de 4 slides debajo del header.
- Sección Paquetes: grid de 4 columnas fijas en desktop (2 en tablet, 1 en móvil), destacando primero 4GB/12GB/24GB como "más comparados". Cada tarjeta: nombre, precio, gigas, redes sociales incluidas (iconos reales: Instagram, Facebook, Messenger, WhatsApp, X, Snapchat), roaming regional (MEX/EU/CAN) cuando aplica, y **dos botones de compra**: "eSIM" y "SIM física".
- Sección Portabilidad (banda de color, mismo tratamiento que Travel eSIM) que enlaza a la página dedicada.
- Sección Travel eSIM / másGlobal (eSIMs para viajeros).
- Sección Suscripción (mismo formato visual que Portabilidad/Travel eSIM, mismo color de banda) que enlaza a la página dedicada de checkout.
- Botón flotante de WhatsApp, fijo abajo a la derecha, en todas las páginas.
- Footer completo (ver sección Footer más abajo) en todas las páginas.

### 2. Portabilidad (`másG Portabilidad.dc.html`)
- Página dedicada (no modal permanente en home).
- Antes de mostrar el formulario: **pop-up obligatorio** con fondo rojo marca, título grande, que indica que se necesita una línea másG activa antes de portar, y remarca en negrita "Sin eso no podemos iniciar el trámite."
- Tras cerrar/confirmar el pop-up, se revela el formulario de portabilidad completo (datos personales, número a portar, operador donante, NIP, etc. — ver contenido en el archivo).
- El botón "Portabilidad" del header lleva siempre a esta página, y siempre debe mostrar el pop-up antes del formulario.

### 3. Recarga (`másG Recarga.dc.html`)
- Página dedicada, mismo look and feel del resto del sitio (fondo claro, mismo header/footer).
- Layout dos columnas: contenido informativo a la izquierda ("RECARGAS másG+ — másGigas, mejor servicio, así de simple", bullets de Activación inmediata / Pago 100% seguro / Recibo directo a tu correo) y formulario a la derecha — todo visible sin scroll en desktop.
- Flujo simulado de varios pasos: selección de paquete → checkbox de conformidad de pago ("Estoy conforme con realizar el siguiente pago...") antes de pagar → pago (Stripe simulado) → confirmación. Incluye botón de regreso entre pasos.
- El botón "Recarga" del header NO aparece dentro de esta misma página (para no duplicar la acción activa); en el resto de páginas sí, en rojo marca, siempre visible.

### 4. Suscripción (`másG Suscripción.dc.html`)
- Página dedicada de alta de suscripción recurrente con Stripe (simulado): datos de pago + selección de paquete que se cobra automáticamente cada mes.

### 5. Afiliados (`másG Afiliados.dc.html`)
- Página "sexy"/vendedora invitando a unirse al programa de afiliados y ganar dinero recomendando másG.
- Flujo de 4 pasos (incluye paso de registro para cobro de comisión).
- Botón principal "Quiero ganar con másG" enlaza a Mi másG (login/registro).
- El panel de afiliado (stats, enlace de referido, tabla de referidos recientes) **vive en Mi másG**, no en esta página.

### 6. Ayuda (`másG Ayuda.dc.html`)
- Centro de ayuda: hero oscuro con buscador, 6 categorías (Paquetes, Recargas, Portabilidad, Suscripción, Afiliados, Mi másG) con FAQs en acordeón, banda de contacto por WhatsApp.

### 7. Mi másG (`másG Mi másG.dc.html`)
- Pantalla de **login / registro** (toggle entre ambos modos) sobre fondo oscuro antes de acceder al dashboard.
- Dashboard (tras "iniciar sesión" simulado) con sidebar de navegación interna y secciones: Datos personales (nombre, apellido, correo), Mis líneas (lista de líneas asociadas con estado), Consumo (datos libres, datos RRSS, minutos, SMS — cada uno con barra de progreso), y Panel de afiliado (enlace de referido, estadísticas, tabla de referidos).
- Botón "Cerrar sesión" visible en el dashboard, regresa a la vista de login.

## Interactions & Behavior
- Header sticky en las 7 páginas; nav scrolleable horizontalmente en pantallas angostas.
- Botón "Recarga" del header: rojo marca, visible en toda navegación excepto dentro de la propia página de Recarga.
- Botón "Mi másG" del header: lleva siempre a la página Mi másG.
- Popup de portabilidad: debe interrumpir el flujo (modal bloqueante) cada vez que se entra a la página de Portabilidad, antes de exponer el formulario.
- Simulación de pago (Recarga/Suscripción): pasos secuenciales sin backend real, con estado en el componente (paso actual, selección de paquete, checkbox de conformidad).
- Login/registro de Mi másG: estado local simple (loggedIn boolean + authMode 'login'|'register'), sin backend real — reemplazar por auth real (JWT/OAuth/etc.) en implementación.
- Responsive: breakpoints en ~960-1000px (tablet: grids de 4→2 columnas, sidebar de Mi másG pasa a fila horizontal) y ~560-640px (móvil: grids a 1 columna).

## Assets
- Iconos de redes sociales (Instagram, Facebook, Messenger, WhatsApp, X, Snapchat) dibujados inline en SVG dentro de los archivos — reemplazar por el set de iconos oficial/librería del proyecto si se desea mayor fidelidad de marca.
- Icono de WhatsApp del botón flotante también en SVG inline.
- No hay fotografía en esta iteración (pendiente/placeholder) — se agregará en una fase posterior.

## Footer (presente en las 7 páginas)
Columnas: Marca+claim, Producto (Paquetes, Portabilidad, Recarga, Suscripción), Ayuda (Centro de ayuda, Cobertura, Puntos de venta, Contacto), Mi másG (Iniciar sesión, Crear cuenta, Consumo), Legal (Términos y Condiciones, Política de Privacidad, Registro de ofertas, Colaboración con la justicia, y submenú Legales: Política de Uso Justo, Código de Prácticas Comerciales, Contrato de Adhesión). Línea inferior: copyright + enlaces rápidos Términos/Privacidad/Legales.

## Files
- `másG Homepage.dc.html`
- `másG Portabilidad.dc.html`
- `másG Recarga.dc.html`
- `másG Suscripción.dc.html`
- `másG Afiliados.dc.html`
- `másG Ayuda.dc.html`
- `másG Mi másG.dc.html`

Abrir cada archivo directamente en el navegador para ver el diseño renderizado (son autocontenidos salvo Google Fonts vía CDN).

## Prompt sugerido para Claude Code

```
Recrea la webapp de másG (operador móvil prepago, marca paraguas másGlobal) en [FRAMEWORK ELEGIDO],
usando los archivos de design_handoff_masg_webapp/*.dc.html como referencia visual y de contenido
(son prototipos HTML de alta fidelidad, no código de producción — recréalos como componentes reales
del stack, con un sistema de diseño/tokens compartido en vez de estilos inline repetidos).

Sigue el README.md de esta carpeta para tokens de color/tipografía, estructura de cada pantalla,
interacciones esperadas y contenido exacto. Implementa como páginas/rutas separadas:
/ (home), /portabilidad, /recarga, /suscripcion, /afiliados, /ayuda, /mi-masg.

Reemplaza los datos placeholder por una capa de datos mockeada fácil de conectar a API real después.
Implementa el login/registro de Mi másG y el flujo de pago (Recarga/Suscripción) con estado real de
formulario y validación, dejando claramente marcados los puntos de integración con backend/Stripe real.
```
