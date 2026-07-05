import { Resend } from 'resend'
import type { Esim, Order, User } from '@/types'

function getResend() {
  if (!process.env.RESEND_API_KEY) throw new Error('RESEND_API_KEY is not set')
  return new Resend(process.env.RESEND_API_KEY)
}

export async function sendOrderConfirmation(
  user: User,
  order: Order,
  firstName: string,
  planName: string,
  destination: string,
): Promise<void> {
  const numeroPedido = order.id.slice(0, 8).toUpperCase()
  const total = `$${order.total_usd.toFixed(2)} USD`
  const fecha = new Date(order.created_at).toLocaleDateString('es-MX', {
    day: 'numeric', month: 'long', year: 'numeric',
  })

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Recibimos tu pedido</title>
</head>
<body style="margin:0; padding:0; background-color:#fbf3e4; font-family:'Hanken Grotesk', Arial, Helvetica, sans-serif;">

<div style="display:none; max-height:0; overflow:hidden; opacity:0;">
  Tu pago se procesó correctamente. Tu eSIM está en camino.
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#fbf3e4; padding:32px 0;">
  <tr>
    <td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px; width:100%; background-color:#ffffff; border-radius:16px; overflow:hidden;">

        <tr>
          <td align="center" style="padding:32px 24px 8px 24px;">
            <img src="https://uaira.mx/logo-uaira.png" alt="UAIRA" width="120" style="display:block; height:auto;">
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:0 24px;">
            <p style="font-family:'Spline Sans Mono', 'Courier New', monospace; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#2f6f4e; margin:0;">
              Pedido confirmado ✓
            </p>
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:12px 24px 24px 24px;">
            <h1 style="font-family:'Bricolage Grotesque', Georgia, serif; font-size:28px; line-height:1.2; color:#0d3b54; margin:0; font-weight:700;">
              ¡Gracias, ${firstName}!
            </h1>
            <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:16px; line-height:1.5; color:#0d3b54; margin:16px 0 0 0;">
              Tu pago se procesó correctamente. En los próximos minutos vas a recibir un segundo correo con tu eSIM lista para instalar.
            </p>
          </td>
        </tr>

        <tr>
          <td style="padding:8px 24px 32px 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#fbf3e4; border-radius:12px;">
              <tr>
                <td style="padding:24px;">
                  <p style="font-family:'Spline Sans Mono', 'Courier New', monospace; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#0d3b54; margin:0 0 16px 0;">
                    Resumen de tu pedido
                  </p>
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="padding:8px 0; border-bottom:1px solid #e4dac6;">
                        <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:13px; color:#0d3b54; opacity:0.6; margin:0;">Plan</p>
                        <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:15px; color:#0d3b54; font-weight:700; margin:2px 0 0 0;">${planName}</p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:8px 0; border-bottom:1px solid #e4dac6;">
                        <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:13px; color:#0d3b54; opacity:0.6; margin:0;">Destino</p>
                        <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:15px; color:#0d3b54; font-weight:700; margin:2px 0 0 0;">${destination}</p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:8px 0; border-bottom:1px solid #e4dac6;">
                        <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:13px; color:#0d3b54; opacity:0.6; margin:0;">Total</p>
                        <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:15px; color:#0d3b54; font-weight:700; margin:2px 0 0 0;">${total}</p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:8px 0; border-bottom:1px solid #e4dac6;">
                        <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:13px; color:#0d3b54; opacity:0.6; margin:0;">Número de pedido</p>
                        <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:15px; color:#0d3b54; font-weight:700; margin:2px 0 0 0;">${numeroPedido}</p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:8px 0;">
                        <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:13px; color:#0d3b54; opacity:0.6; margin:0;">Fecha</p>
                        <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:15px; color:#0d3b54; font-weight:700; margin:2px 0 0 0;">${fecha}</p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:0 24px 32px 24px;">
            <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:15px; line-height:1.6; color:#0d3b54; margin:0;">
              Ya puedes empezar a organizar tu viaje. Nosotros nos encargamos de que llegues conectado. 5% de esta compra ya está apoyando comunidades locales a través de <strong>Raíz del Lugar</strong>. 🌱
            </p>
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:8px 24px 32px 24px; border-top:1px solid #fbf3e4;">
            <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:15px; line-height:1.6; color:#0d3b54; margin:24px 0 16px 0;">
              ¿Alguna duda? Escríbenos por WhatsApp.
            </p>
            <a href="https://wa.me/5215665418388" style="display:inline-block; font-family:'Hanken Grotesk', Arial, sans-serif; font-size:14px; font-weight:700; color:#ffffff; background-color:#2f6f4e; padding:12px 24px; border-radius:8px; text-decoration:none;">
              📲 Escríbenos por WhatsApp
            </a>
            <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:16px; color:#0d3b54; margin:28px 0 0 0;">
              <strong>El equipo de UAIRA</strong>
            </p>
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:24px; border-top:1px solid #fbf3e4;">
            <p style="font-family:'Spline Sans Mono', 'Courier New', monospace; font-size:11px; color:#0d3b54; opacity:0.6; margin:0 0 8px 0;">
              HECHO EN LATAM
            </p>
            <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:12px; color:#0d3b54; opacity:0.6; margin:0;">
              UAIRA · <a href="https://instagram.com/somos.uaira" style="color:#0d3b54;">@somos.uaira</a>
            </p>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>

</body>
</html>`

  await getResend().emails.send({
    from: 'UAIRA <no-reply@uaira.mx>',
    to: user.email,
    subject: `Recibimos tu pedido: UAIRA #${numeroPedido}`,
    html,
  })
}

export async function sendEsimDelivery(
  user: User,
  esims: Esim[],
  planName: string,
  destination: string,
  firstName: string,
): Promise<void> {
  const firstEsim = esims[0]
  const qrUrl = firstEsim?.qr_url

  const qrBlock = qrUrl
    ? `<tr>
        <td align="center" style="padding:32px 24px 8px 24px;">
          <p style="font-family:'Spline Sans Mono', 'Courier New', monospace; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#0d3b54; margin:0 0 16px 0;">
            Tu código QR
          </p>
          <img src="${qrUrl}" alt="Código QR de tu eSIM" width="220" height="220" style="display:block; border:8px solid #fbf3e4; border-radius:12px;">
        </td>
      </tr>`
    : `<tr>
        <td align="center" style="padding:32px 24px 8px 24px;">
          <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:15px; color:#0d3b54; margin:0;">
            Tu código QR llegará en un mensaje separado en los próximos minutos.
          </p>
        </td>
      </tr>`

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Tu eSIM UAIRA ha llegado</title>
</head>
<body style="margin:0; padding:0; background-color:#fbf3e4; font-family:'Hanken Grotesk', Arial, Helvetica, sans-serif;">

<div style="display:none; max-height:0; overflow:hidden; opacity:0;">
  Tu eSIM ya está lista para instalar. Escanea el QR y actívala al llegar a tu destino.
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#fbf3e4; padding:32px 0;">
  <tr>
    <td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px; width:100%; background-color:#ffffff; border-radius:16px; overflow:hidden;">

        <tr>
          <td align="center" style="padding:32px 24px 8px 24px;">
            <img src="https://uaira.mx/logo-uaira.png" alt="UAIRA" width="120" style="display:block; height:auto;">
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:0 24px;">
            <p style="font-family:'Spline Sans Mono', 'Courier New', monospace; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#2f6f4e; margin:0;">
              eSIM con corazón ❤
            </p>
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:12px 24px 24px 24px;">
            <h1 style="font-family:'Bricolage Grotesque', Georgia, serif; font-size:28px; line-height:1.2; color:#0d3b54; margin:0; font-weight:700;">
              ¡Hola ${firstName}!<br>Tu eSIM UAIRA ha llegado.
            </h1>
            <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:16px; line-height:1.5; color:#0d3b54; margin:16px 0 0 0;">
              Tu eSIM para <strong>${planName}</strong> ya está lista. En unos minutos vas a estar conectado en <strong>${destination}</strong>. Sin filas, sin SIM física, sin complicaciones.
            </p>
          </td>
        </tr>

        <tr>
          <td>
            <img src="https://uaira.mx/images/andreea-pop-V32AcJFktGQ-unsplash.jpg" alt="Amigos disfrutando su viaje conectados" width="600" style="display:block; width:100%; height:auto;">
          </td>
        </tr>

        ${qrBlock}

        <tr>
          <td style="padding:32px 24px 8px 24px;">
            <h2 style="font-family:'Bricolage Grotesque', Georgia, serif; font-size:20px; color:#0d3b54; margin:0 0 20px 0; font-weight:700;">
              Instálala en 3 pasos ✦
            </h2>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td width="36" valign="top" style="padding-bottom:16px;">
                  <span style="display:inline-block; width:28px; height:28px; background-color:#d3f00a; color:#0d3b54; font-family:'Spline Sans Mono', monospace; font-size:13px; font-weight:700; text-align:center; line-height:28px; border-radius:50%;">01</span>
                </td>
                <td valign="top" style="padding-bottom:16px; padding-left:8px;">
                  <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:15px; color:#0d3b54; margin:0;">
                    <strong>Escanea el QR:</strong> Ve a Ajustes → Datos móviles → Agregar eSIM, y escanea el código de arriba.
                  </p>
                </td>
              </tr>
              <tr>
                <td width="36" valign="top" style="padding-bottom:16px;">
                  <span style="display:inline-block; width:28px; height:28px; background-color:#d3f00a; color:#0d3b54; font-family:'Spline Sans Mono', monospace; font-size:13px; font-weight:700; text-align:center; line-height:28px; border-radius:50%;">02</span>
                </td>
                <td valign="top" style="padding-bottom:16px; padding-left:8px;">
                  <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:15px; color:#0d3b54; margin:0;">
                    <strong>Confirma la instalación:</strong> Tu teléfono reconoce el perfil automáticamente. Dale "Continuar" y listo.
                  </p>
                </td>
              </tr>
              <tr>
                <td width="36" valign="top">
                  <span style="display:inline-block; width:28px; height:28px; background-color:#d3f00a; color:#0d3b54; font-family:'Spline Sans Mono', monospace; font-size:13px; font-weight:700; text-align:center; line-height:28px; border-radius:50%;">03</span>
                </td>
                <td valign="top" style="padding-left:8px;">
                  <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:15px; color:#0d3b54; margin:0;">
                    <strong>Actívala al llegar:</strong> No la actives antes de tu vuelo. Se activa sola al detectar la red en ${destination}, así aprovechas cada día de tu plan.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td style="padding:32px 24px 8px 24px;">
            <h2 style="font-family:'Bricolage Grotesque', Georgia, serif; font-size:20px; color:#0d3b54; margin:0 0 16px 0; font-weight:700;">
              Tips para tu viaje
            </h2>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#fbf3e4; border-radius:12px;">
              <tr>
                <td style="padding:20px;">
                  <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:14px; line-height:1.7; color:#0d3b54; margin:0;">
                    ✓ Mantén tu SIM física activa para llamadas y SMS. La eSIM es solo para datos, así que puedes usar ambas al mismo tiempo.<br>
                    ✓ Activa el roaming de datos en Ajustes apenas instales la eSIM, o no vas a tener conexión.<br>
                    ✓ Descarga lo que necesites offline antes de salir (mapas, música, boarding pass).<br>
                    ✓ Guarda este correo. Si necesitas reinstalar la eSIM después, el QR sigue siendo válido.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td style="padding:32px 0 0 0;">
            <img src="https://uaira.mx/images/artesana-raiz.jpg" alt="Artesana tejiendo, representando a las comunidades que apoya Raíz del Lugar" width="600" style="display:block; width:100%; height:auto;">
          </td>
        </tr>
        <tr>
          <td style="padding:24px 24px 8px 24px; background-color:#0d3b54;">
            <p style="font-family:'Spline Sans Mono', 'Courier New', monospace; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#d3f00a; margin:0 0 12px 0;">
              5% a raíz
            </p>
            <h2 style="font-family:'Bricolage Grotesque', Georgia, serif; font-size:20px; color:#fbf3e4; margin:0 0 12px 0; font-weight:700;">
              Tu viaje también conecta con algo más grande
            </h2>
            <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:15px; line-height:1.6; color:#fbf3e4; margin:0 0 20px 0;">
              Cada compra en UAIRA destina el 5% a <strong>Raíz del Lugar</strong>, nuestro programa que apoya directamente a comunidades locales en los destinos que visitas. No es una promesa vacía: es dinero real que llega a proyectos concretos, gracias a viajeros como tú.
            </p>
            <a href="https://uaira.mx/raiz-del-lugar" style="display:inline-block; font-family:'Hanken Grotesk', Arial, sans-serif; font-size:14px; font-weight:700; color:#0d3b54; background-color:#d3f00a; padding:12px 24px; border-radius:8px; text-decoration:none;">
              Conoce más sobre Raíz del Lugar →
            </a>
          </td>
        </tr>

        <tr>
          <td style="padding:0 24px 32px 24px; background-color:#0d3b54;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:28px; background-color:#fbf3e4; border-radius:12px;">
              <tr>
                <td style="padding:24px;">
                  <h2 style="font-family:'Bricolage Grotesque', Georgia, serif; font-size:19px; color:#0d3b54; margin:0 0 12px 0; font-weight:700;">
                    ¿Y si ganaras dinero cada vez que alguien viaja gracias a ti?
                  </h2>
                  <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:15px; line-height:1.6; color:#0d3b54; margin:0 0 20px 0;">
                    Únete a nuestro programa de referidos y gana el <strong>10% de cada venta</strong> que generes. Comparte tu link, y cada vez que un amigo compre su eSIM con UAIRA, tú ganas.
                  </p>
                  <a href="https://uaira.mx/referidos" style="display:inline-block; font-family:'Hanken Grotesk', Arial, sans-serif; font-size:14px; font-weight:700; color:#fbf3e4; background-color:#2f6f4e; padding:12px 24px; border-radius:8px; text-decoration:none;">
                    Quiero ser afiliado →
                  </a>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:32px 24px;">
            <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:15px; line-height:1.6; color:#0d3b54; margin:0 0 16px 0;">
              ¿Dudas con la instalación? Responde este correo o escríbenos por WhatsApp. Estamos para ayudarte.
            </p>
            <a href="https://wa.me/5215665418388" style="display:inline-block; font-family:'Hanken Grotesk', Arial, sans-serif; font-size:14px; font-weight:700; color:#ffffff; background-color:#2f6f4e; padding:12px 24px; border-radius:8px; text-decoration:none;">
              📲 Escríbenos por WhatsApp
            </a>
            <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:16px; color:#0d3b54; margin:28px 0 0 0;">
              ¡Buen viaje!<br>
              <strong>El equipo de UAIRA</strong>
            </p>
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:24px; border-top:1px solid #fbf3e4;">
            <p style="font-family:'Spline Sans Mono', 'Courier New', monospace; font-size:11px; color:#0d3b54; opacity:0.6; margin:0 0 8px 0;">
              HECHO EN LATAM
            </p>
            <p style="font-family:'Hanken Grotesk', Arial, sans-serif; font-size:12px; color:#0d3b54; opacity:0.6; margin:0;">
              UAIRA · <a href="https://instagram.com/somos.uaira" style="color:#0d3b54;">@somos.uaira</a>
            </p>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>

</body>
</html>`

  await getResend().emails.send({
    from: 'UAIRA <no-reply@uaira.mx>',
    to: user.email,
    subject: 'Tu eSIM UAIRA ha llegado ✈️',
    html,
  })
}
