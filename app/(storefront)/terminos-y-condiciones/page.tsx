import Link from 'next/link'
import { LegalPage, H2, P, UL, LI, CalloutBox } from '@/components/legal/legal-page'

export const metadata = {
  title: 'Términos y Condiciones',
  description: 'Condiciones de uso del servicio de eSIM UAIRA.',
}

export default function TerminosCondicionesPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Términos y Condiciones"
      lastUpdated="22 de junio de 2026"
    >
      <P>Al crear una cuenta o realizar una compra en UAIRA, aceptas estos términos. Si no estás de acuerdo, no uses el servicio.</P>

      <H2>1. Descripción del servicio</H2>
      <P>UAIRA vende planes de datos eSIM para uso en viajes internacionales. Al comprar, recibes un código QR que instalas en tu dispositivo, sin tarjeta SIM física, sin contrato, sin permanencia. Los planes son de prepago: pagas por el paquete que eliges y lo usas cuando quieras.</P>

      <H2>2. Requisitos para usar el servicio</H2>
      <UL>
        <LI><strong>Dispositivo compatible con eSIM.</strong> Ejemplos: iPhone XS o posterior, Samsung Galaxy S20 o posterior, Google Pixel 3 o posterior. La lista no es exhaustiva: verifica con el fabricante o tu operador si tu modelo es compatible.</LI>
        <LI><strong>Dispositivo desbloqueado de red.</strong> Si compraste tu teléfono con un operador y está bloqueado a su red, el eSIM de UAIRA no funcionará hasta que lo desbloquees.</LI>
      </UL>
      <CalloutBox>
        Es <strong>tu responsabilidad verificar la compatibilidad de tu dispositivo antes de comprar</strong>. Si tienes dudas, revisa nuestra guía en <Link href="/que-es-esim" style={{ color: '#2f6f4e', fontWeight: 700 }}>¿Qué es una eSIM?</Link> o escríbenos antes de hacer el pedido. No aceptamos reembolsos por incompatibilidad de dispositivo.
      </CalloutBox>

      <H2>3. Proceso de compra y entrega</H2>
      <UL>
        <LI>El precio mostrado en el sitio es el precio final en USD, sin cargos adicionales.</LI>
        <LI>El pago se procesa a través de Stripe. UAIRA nunca recibe ni almacena datos de tu tarjeta.</LI>
        <LI>Una vez confirmado el pago, recibes el código QR de instalación por email en cuestión de segundos. El eSIM también queda disponible en tu cuenta, en <Link href="/cuenta" style={{ color: '#2f6f4e', fontWeight: 700 }}>Mis eSIMs</Link>.</LI>
        <LI>Si no recibes el email en 10 minutos, revisa tu carpeta de spam o escríbenos a <a href="mailto:hola@uaira.mx" style={{ color: '#2f6f4e', fontWeight: 700 }}>hola@uaira.mx</a>.</LI>
      </UL>

      <H2>4. Activación y uso</H2>
      <UL>
        <LI>Instala el eSIM en casa con conexión Wi-Fi antes de viajar.</LI>
        <LI><strong>La validez del plan comienza cuando el eSIM se activa</strong> (primer uso de datos en destino), no cuando lo instalas. Puedes instalarlo con antelación sin preocupación.</LI>
        <LI>El saldo de datos no es transferible a un plan nuevo cuando el actual expire.</LI>
        <LI>El QR de instalación es de un solo uso: una vez escaneado e instalado, el código queda inválido. Si borras el eSIM de tu dispositivo accidentalmente, escríbenos.</LI>
      </UL>

      <H2>5. Cobertura y calidad de red</H2>
      <P>UAIRA provisiona eSIMs a través de Roamify, que opera con operadores locales en cada destino. La disponibilidad de red, velocidad y cobertura dependen de esos operadores, factores fuera de nuestro control directo.</P>
      <P>Los planes muestran los países cubiertos, pero la cobertura puede variar entre zonas urbanas y rurales dentro de un mismo país. <strong>No garantizamos velocidades mínimas ni cobertura en ubicaciones específicas.</strong></P>

      <H2>6. Reembolsos</H2>
      <P>Las condiciones de reembolso están detalladas en nuestra <Link href="/politica-de-reembolsos" style={{ color: '#2f6f4e', fontWeight: 700 }}>Política de Reembolsos</Link>. En resumen: aceptamos reembolso completo si el eSIM nunca fue activado y la solicitud se hace dentro de los 14 días naturales desde la compra.</P>

      <H2>7. Programa Raíz del Lugar</H2>
      <P>El 5% de cada compra se destina al programa de impacto social y medioambiental <Link href="/raiz-del-lugar" style={{ color: '#2f6f4e', fontWeight: 700 }}>Raíz del Lugar</Link>. Esta contribución ya está incluida en el precio que ves, no es un cargo adicional ni un donativo opcional.</P>
      <P>El programa está en fase inicial. Ver el estado actual en <Link href="/raiz-del-lugar" style={{ color: '#2f6f4e', fontWeight: 700 }}>/raiz-del-lugar</Link>.</P>

      <H2>8. Cuenta de usuario</H2>
      <UL>
        <LI>Eres responsable de mantener la confidencialidad de tu contraseña.</LI>
        <LI>No puedes ceder tu cuenta a otra persona.</LI>
        <LI>Nos reservamos el derecho de suspender cuentas que usen el servicio de forma abusiva o fraudulenta.</LI>
      </UL>

      <H2>9. Programa de referidos</H2>
      <P>Las condiciones del programa de referidos están disponibles en <Link href="/referidos" style={{ color: '#2f6f4e', fontWeight: 700 }}>/referidos</Link>. UAIRA puede modificar o descontinuar el programa con aviso previo.</P>

      <H2>10. Limitación de responsabilidad</H2>
      <P>UAIRA no es responsable por:</P>
      <UL>
        <LI>Problemas de cobertura, velocidad o disponibilidad de red en destino.</LI>
        <LI>Incompatibilidad del dispositivo del usuario con eSIM o con la red en destino.</LI>
        <LI>Pérdida de acceso a datos por instalación o activación incorrecta del eSIM por parte del usuario.</LI>
        <LI>Daños indirectos, pérdida de beneficios o perjuicios derivados de la falta de conectividad.</LI>
        <LI>Interrupciones de servicio causadas por terceros (Roamify, operadores locales, Stripe, Supabase).</LI>
      </UL>
      <P>En ningún caso nuestra responsabilidad total excederá el monto pagado por la compra específica que dio origen al reclamo.</P>

      <H2>11. Privacidad</H2>
      <P>El tratamiento de tus datos personales está descrito en nuestra <Link href="/politica-de-privacidad" style={{ color: '#2f6f4e', fontWeight: 700 }}>Política de Privacidad</Link> y <Link href="/politica-de-cookies" style={{ color: '#2f6f4e', fontWeight: 700 }}>Política de Cookies</Link>.</P>

      <H2>12. Modificaciones a estos términos</H2>
      <P>Podemos actualizar estos términos. Para cambios materiales, notificaremos por email con al menos 30 días de anticipación. El uso continuado del servicio tras esa fecha implica aceptación de los nuevos términos.</P>

      <H2>13. Jurisdicción</H2>
      <P>Estos términos se rigen por las leyes de México. Para cualquier controversia, las partes se someten a los tribunales competentes de Ciudad de México, salvo disposición legal en contrario.</P>

      <H2>14. Contacto</H2>
      <P>Dudas sobre estos términos: <a href="mailto:hola@uaira.mx" style={{ color: '#2f6f4e', fontWeight: 700 }}>hola@uaira.mx</a></P>
    </LegalPage>
  )
}
