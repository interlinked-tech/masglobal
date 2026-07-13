import Link from 'next/link'
import { LegalPage, H2, P, UL, LI, CalloutBox } from '@/components/legal/legal-page'

export const metadata = {
  title: 'Política de Reembolsos',
  description: 'Condiciones de reembolso para planes de eSIM masGlobal.',
}

export default function PoliticaReembolsosPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Política de Reembolsos"
      lastUpdated="22 de junio de 2026"
    >
      <CalloutBox color="#E9004C">
        <strong>Resumen:</strong> Aceptamos reembolso completo si tu eSIM nunca fue activado y la solicitud la haces dentro de los 14 días naturales desde la compra. Si el eSIM ya fue activado y consumió datos, no aplica reembolso.
      </CalloutBox>

      <H2>1. Cuándo aplica un reembolso</H2>
      <P>Procesamos reembolso completo al método de pago original cuando se cumplen <strong>todas</strong> las siguientes condiciones:</P>
      <UL>
        <LI>Han pasado <strong>14 días naturales o menos</strong> desde la fecha de tu compra.</LI>
        <LI>El eSIM <strong>nunca fue activado</strong>, es decir, no se ha consumido ningún dato a través de él. Verificamos esto en nuestro sistema en el momento de tu solicitud.</LI>
      </UL>

      <H2>2. Cuándo no aplica un reembolso</H2>
      <UL>
        <LI><strong>El eSIM ya fue activado</strong> y se han consumido datos, aunque sea una cantidad mínima.</LI>
        <LI><strong>Han pasado más de 14 días</strong> desde la fecha de compra, independientemente del estado del eSIM.</LI>
        <LI><strong>El plan ya expiró</strong> por alcanzar su fecha de vencimiento.</LI>
        <LI><strong>Incompatibilidad del dispositivo.</strong> Es responsabilidad del usuario verificar que su teléfono es compatible con eSIM y está desbloqueado de red antes de comprar. Consulta nuestra guía en <Link href="/que-es-esim" style={{ color: '#E9004C', fontWeight: 700 }}>/que-es-esim</Link>.</LI>
        <LI><strong>Calidad o cobertura de red en destino.</strong> La velocidad y disponibilidad de la red dependen del operador local en cada país, factores fuera de nuestro control. No ofrecemos reembolso por insatisfacción con la velocidad de conexión.</LI>
      </UL>

      <H2>3. Problemas de entrega del QR</H2>
      <P>Si no recibiste el código QR por email después de tu compra, o si el QR no funciona al escanearlo, <strong>primero contáctanos</strong>: lo resolvemos. Si después de nuestros intentos de solución el problema persiste y el eSIM nunca pudo instalarse, aplicamos reembolso completo sin restricción de plazo.</P>
      <P>Revisa también la carpeta de spam. El email de entrega llega desde <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13, background: '#f0e8da', padding: '2px 5px', borderRadius: 4 }}>no-reply@masglobal.mx</code>.</P>

      <H2>4. Cómo solicitar un reembolso</H2>
      <P>Escribe a <a href="mailto:hola@masglobal.mx" style={{ color: '#E9004C', fontWeight: 700 }}>hola@masglobal.mx</a> con el asunto <strong>"Solicitud de reembolso"</strong> e incluye:</P>
      <UL>
        <LI>El email de tu cuenta masGlobal.</LI>
        <LI>El ID de tu pedido (lo encuentras en <Link href="/cuenta" style={{ color: '#E9004C', fontWeight: 700 }}>Mis eSIMs</Link> o en el email de confirmación).</LI>
        <LI>Una descripción breve del motivo.</LI>
      </UL>
      <P>Respondemos en un plazo máximo de <strong>3 días hábiles</strong>.</P>

      <H2>5. Procesamiento del reembolso</H2>
      <P>Los reembolsos aprobados se acreditan en el mismo método de pago que usaste (tarjeta de crédito o débito vía Stripe). El tiempo de acreditación lo determina tu banco, habitualmente entre 3 y 7 días hábiles tras la aprobación de nuestra parte.</P>

      <H2>6. Contacto</H2>
      <P>¿Tienes dudas sobre esta política? Escríbenos a <a href="mailto:hola@masglobal.mx" style={{ color: '#E9004C', fontWeight: 700 }}>hola@masglobal.mx</a> o visita nuestro <Link href="/ayuda" style={{ color: '#E9004C', fontWeight: 700 }}>Centro de Ayuda</Link>.</P>
    </LegalPage>
  )
}
