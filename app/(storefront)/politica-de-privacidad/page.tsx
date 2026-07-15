import Link from 'next/link'
import { LegalPage, H2, P, UL, LI, CalloutBox, DataTable } from '@/components/legal/legal-page'

export const metadata = {
  title: 'Política de Privacidad',
  description: 'Cómo recopilamos, usamos y protegemos tus datos personales en masGlobal.',
}

const THIRD_PARTIES: [string, string, string][] = [
  ['Stripe',                                  'Email del usuario, importe y descripción de la compra',                      'Procesamiento del pago; Stripe nunca nos reenvía datos de tarjeta'],
  ['Supabase',                                'Email, nombre, historial de pedidos, ICCIDs, datos de uso de eSIM',          'Base de datos y autenticación'],
  ['Proveedor de fulfillment de eSIM',        'ID del paquete, cantidad, ID interno del pedido',                            'Provisión de la eSIM, sin datos personales del usuario'],
  ['Resend',                                  'Email del usuario, ICCID de la eSIM, URL del código QR',                    'Envío de emails transaccionales (confirmación de compra y entrega del QR)'],
  ['Vercel',                                  'Datos de tráfico HTTP estándar (IPs a nivel de infraestructura de hosting)', 'Hosting e infraestructura, no configurados ni accesibles por nosotros directamente'],
]

export default function PoliticaPrivacidadPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Política de Privacidad"
      lastUpdated="22 de junio de 2026"
    >
      <P>másGlobal es un servicio de venta de eSIM para viajeros de la marca másG, operado por <strong>Linking Conet SAPI de CV</strong>. Esta política describe qué datos personales recopilamos, cómo los usamos y con quién los compartimos.</P>

      <H2>1. Datos que recopilamos</H2>

      <P><strong>Al crear una cuenta:</strong></P>
      <UL>
        <LI>Nombre completo</LI>
        <LI>Dirección de correo electrónico</LI>
        <LI>Contraseña: almacenada en forma cifrada a través de Supabase Auth. Nosotros nunca tenemos acceso al texto plano de tu contraseña.</LI>
      </UL>

      <P><strong>Al comprar un plan:</strong></P>
      <UL>
        <LI><strong>Datos de pago:</strong> no almacenamos ni procesamos número de tarjeta, CVV ni fecha de expiración. El pago se realiza íntegramente en la plataforma de Stripe. Nosotros solo recibimos identificadores de transacción opacos (<code style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, background: '#f0e8da', padding: '1px 4px', borderRadius: 3 }}>stripe_session_id</code>, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, background: '#f0e8da', padding: '1px 4px', borderRadius: 3 }}>stripe_payment_intent_id</code>) para vincular el pago a tu pedido.</LI>
        <LI>ICCID (número de identificación técnica de tu eSIM)</LI>
        <LI>Datos de uso de datos (GB consumidos / restantes): consultados en tiempo real a Roamify cuando los solicitas en tu perfil. No los almacenamos de forma continua.</LI>
      </UL>

      <P><strong>Cookies y tracking:</strong></P>
      <UL>
        <LI>Cookie de sesión (<code style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, background: '#f0e8da', padding: '1px 4px', borderRadius: 3 }}>sb-*</code>): necesaria para mantener tu sesión activa.</LI>
        <LI>Cookie de referido (<code style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, background: '#f0e8da', padding: '1px 4px', borderRadius: 3 }}>ref_slug</code>): si llegaste al sitio a través del link de un afiliado, guardamos su identificador durante 30 días para acreditar la comisión correspondiente.</LI>
      </UL>

      <CalloutBox color="#1B1F3B">
        <strong>Sin analítica ni publicidad.</strong> No usamos Google Analytics, Meta Pixel, ni ningún servicio de rastreo de comportamiento. No vendemos datos a terceros.
      </CalloutBox>

      <H2>2. Para qué usamos tus datos</H2>
      <UL>
        <LI>Crear y gestionar tu cuenta</LI>
        <LI>Procesar tu pedido y provisionar tu eSIM a través de Roamify</LI>
        <LI>Enviarte la confirmación de compra y el código QR por email</LI>
        <LI>Mostrarte el consumo de datos de tus eSIMs activos en tu perfil</LI>
        <LI>Calcular y acreditar comisiones del programa de referidos</LI>
      </UL>

      <H2>3. Con quién compartimos tus datos</H2>
      <DataTable rows={THIRD_PARTIES} />
      <P>No cedemos datos a terceros para fines comerciales o publicitarios.</P>

      <H2>4. Retención de datos</H2>
      <UL>
        <LI><strong>Datos de cuenta</strong> (email, nombre): se conservan mientras tu cuenta esté activa.</LI>
        <LI><strong>Datos de transacciones</strong> (pedidos, ICCIDs, montos): se conservan durante el tiempo requerido por las obligaciones fiscales aplicables en México.</LI>
        <LI><strong>Al solicitar eliminación de cuenta:</strong> procesamos la eliminación en un plazo de 30 días tras verificar tu identidad. Ver sección 6.</LI>
      </UL>

      <H2>5. Seguridad</H2>
      <UL>
        <LI>Toda comunicación usa HTTPS.</LI>
        <LI>Las contraseñas se almacenan cifradas: Supabase Auth gestiona el hashing.</LI>
        <LI>La base de datos usa Row Level Security (RLS): solo tú puedes leer tus propios pedidos y eSIMs.</LI>
        <LI>Los webhooks de Stripe y Roamify se verifican con firma criptográfica antes de procesarse.</LI>
      </UL>

      <H2>6. Tus derechos</H2>
      <P>Puedes ejercer los siguientes derechos en cualquier momento escribiendo a <a href="mailto:hola@masglobal.mx" style={{ color: '#E9004C', fontWeight: 700 }}>hola@masglobal.mx</a>:</P>
      <UL>
        <LI><strong>Acceso:</strong> solicitar una copia de los datos personales que tenemos sobre ti.</LI>
        <LI><strong>Rectificación:</strong> corregir datos incorrectos o incompletos.</LI>
        <LI><strong>Eliminación:</strong> solicitar la eliminación de tu cuenta y datos asociados. Procesamos estas solicitudes en un plazo de 30 días tras verificar tu identidad. Algunos datos de transacciones pueden conservarse por obligación legal.</LI>
        <LI><strong>Portabilidad:</strong> recibir tus datos en un formato estructurado y legible.</LI>
      </UL>
      <P>No existe actualmente un flujo de autoservicio para eliminación de cuenta; el proceso es manual vía email. Lo automatizaremos en una versión futura.</P>

      <H2>7. Cambios a esta política</H2>
      <P>Si realizamos cambios materiales a esta política, lo notificaremos por email con al menos 15 días de anticipación. El uso continuado del servicio tras esa fecha implica aceptación de la nueva versión.</P>

      <H2>8. Contacto</H2>
      <P>Para cualquier consulta sobre privacidad: <a href="mailto:hola@masglobal.mx" style={{ color: '#E9004C', fontWeight: 700 }}>hola@masglobal.mx</a></P>
    </LegalPage>
  )
}
