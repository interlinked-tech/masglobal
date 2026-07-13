import Link from 'next/link'
import { LegalPage, H2, P, UL, LI, CalloutBox, CookieTable } from '@/components/legal/legal-page'

export const metadata = {
  title: 'Política de Cookies',
  description: 'Información sobre las cookies que usa masGlobal y cómo controlarlas.',
}

const COOKIES: [string, string, string][] = [
  [
    'sb-* (varias)',
    'Mantiene tu sesión iniciada después de hacer login. Sin ella tendrías que autenticarte en cada página.',
    'Hasta 1 año (se renueva automáticamente mientras usas la sesión)',
  ],
  [
    'ref_slug',
    'Si llegaste al sitio a través del link de un afiliado, guarda su identificador para poder acreditarle la comisión si haces una compra.',
    '30 días o al completar la compra, lo que ocurra primero',
  ],
]

export default function PoliticaCookiesPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Política de Cookies"
      lastUpdated="22 de junio de 2026"
    >
      <P>Una <strong>cookie</strong> es un pequeño archivo de texto que tu navegador guarda cuando visitas un sitio web. Le permite al sitio recordar información entre visitas, por ejemplo, que ya iniciaste sesión.</P>

      <CalloutBox color="#E9004C">
        <strong>Resumen directo:</strong> masGlobal solo usa dos cookies, ambas funcionales. No usamos cookies de analítica, publicidad ni rastreo de comportamiento. No necesitas aceptar nada: las cookies que usamos son estrictamente necesarias para que el servicio funcione.
      </CalloutBox>

      <H2>Cookies que usamos</H2>
      <CookieTable rows={COOKIES} />

      <H2>Lo que NO usamos</H2>
      <UL>
        <LI><strong>Analítica de comportamiento:</strong> no usamos Google Analytics, Mixpanel, Amplitude ni ningún servicio similar. No rastreamos qué páginas visitas ni cómo navegas el sitio.</LI>
        <LI><strong>Publicidad y retargeting:</strong> no usamos Meta Pixel, Google Ads, TikTok Pixel ni ningún píxel publicitario. Tu visita a masGlobal no alimenta ningún sistema de anuncios.</LI>
        <LI><strong>Grabación de sesiones:</strong> no usamos Hotjar, FullStory ni herramientas similares.</LI>
        <LI><strong>Cookies de terceros de marketing:</strong> ninguna.</LI>
      </UL>

      <H2>Cómo controlar las cookies</H2>
      <P>Puedes eliminar o bloquear cookies desde la configuración de tu navegador:</P>
      <UL>
        <LI><strong>Chrome:</strong> Ajustes → Privacidad y seguridad → Cookies y otros datos de sitios</LI>
        <LI><strong>Safari:</strong> Preferencias → Privacidad → Gestionar datos del sitio web</LI>
        <LI><strong>Firefox:</strong> Ajustes → Privacidad y seguridad → Cookies y datos del sitio</LI>
      </UL>
      <P>Si bloqueas la cookie <code style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, background: '#f0e8da', padding: '1px 4px', borderRadius: 3 }}>sb-*</code>, tu sesión no se mantendrá y tendrás que autenticarte cada vez que visites el sitio.</P>

      <H2>Cambios a esta política</H2>
      <P>Si en el futuro incorporamos nuevas cookies, por ejemplo, de analítica para entender cómo mejorar el servicio, actualizaremos esta política y, si aplica bajo la regulación vigente, solicitaremos tu consentimiento antes de activarlas.</P>

      <H2>Contacto</H2>
      <P>Preguntas sobre cookies o privacidad: <a href="mailto:hola@masglobal.mx" style={{ color: '#E9004C', fontWeight: 700 }}>hola@masglobal.mx</a> · Ver también: <Link href="/politica-de-privacidad" style={{ color: '#E9004C', fontWeight: 700 }}>Política de Privacidad</Link></P>
    </LegalPage>
  )
}
