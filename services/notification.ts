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
  itemResults: Array<{ planName: string; destination: string; price: number }>,
): Promise<void> {
  const numeroPedido = order.id.slice(0, 8).toUpperCase()
  const total = `$${order.total_usd.toFixed(2)} USD`
  const fecha = new Date(order.created_at).toLocaleDateString('es-MX', {
    day: 'numeric', month: 'long', year: 'numeric',
  })

  const itemRows = itemResults.map(item => `
    <tr>
      <td style="padding:10px 0; border-bottom:1px solid #e4dac6;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="vertical-align:top;">
              <p style="font-family:'Inter', Arial, sans-serif; font-size:15px; color:#1B1F3B; font-weight:700; margin:0;">${item.planName}</p>
              <p style="font-family:'Inter', Arial, sans-serif; font-size:13px; color:#6F7271; margin:3px 0 0 0;">${item.destination}</p>
            </td>
            <td style="vertical-align:top; text-align:right; white-space:nowrap; padding-left:16px;">
              <p style="font-family:'Inter', Arial, sans-serif; font-size:15px; color:#1B1F3B; font-weight:700; margin:0;">$${item.price.toFixed(2)} USD</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `).join('')

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Recibimos tu pedido</title>
</head>
<body style="margin:0; padding:0; background-color:#F4F4F4; font-family:'Inter', Arial, Helvetica, sans-serif;">

<div style="display:none; max-height:0; overflow:hidden; opacity:0;">
  Tu pago se procesó correctamente. Tu eSIM está en camino.
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F4F4F4; padding:32px 0;">
  <tr>
    <td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px; width:100%; background-color:#ffffff; border-radius:16px; overflow:hidden;">

        <tr>
          <td align="center" style="padding:32px 24px 8px 24px;">
            <img src="https://masglobal.mx/logo-masglobal.png" alt="masGlobal" width="120" style="display:block; height:auto;">
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:0 24px;">
            <p style="font-family:'Spline Sans Mono', 'Courier New', monospace; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#1B1F3B; margin:0;">
              Pedido confirmado ✓
            </p>
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:12px 24px 24px 24px;">
            <h1 style="font-family:'Plus Jakarta Sans', Arial, sans-serif; font-size:28px; line-height:1.2; color:#1B1F3B; margin:0; font-weight:700;">
              ¡Gracias, ${firstName}!
            </h1>
            <p style="font-family:'Inter', Arial, sans-serif; font-size:16px; line-height:1.5; color:#1B1F3B; margin:16px 0 0 0;">
              Tu pago se procesó correctamente. En los próximos minutos vas a recibir un segundo correo con tu${itemResults.length > 1 ? 's eSIMs listas' : ' eSIM lista'} para instalar.
            </p>
          </td>
        </tr>

        <tr>
          <td style="padding:8px 24px 32px 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F4F4F4; border-radius:12px;">
              <tr>
                <td style="padding:24px;">
                  <p style="font-family:'Spline Sans Mono', 'Courier New', monospace; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#1B1F3B; margin:0 0 16px 0;">
                    Resumen de tu pedido
                  </p>
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                    ${itemRows}
                    <tr>
                      <td style="padding:10px 0; border-bottom:1px solid #e4dac6;">
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                          <tr>
                            <td style="vertical-align:top;">
                              <p style="font-family:'Inter', Arial, sans-serif; font-size:13px; color:#1B1F3B; opacity:0.6; margin:0;">Total</p>
                            </td>
                            <td style="vertical-align:top; text-align:right; white-space:nowrap; padding-left:16px;">
                              <p style="font-family:'Inter', Arial, sans-serif; font-size:16px; color:#E9004C; font-weight:700; margin:0;">${total}</p>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:10px 0; border-bottom:1px solid #e4dac6;">
                        <p style="font-family:'Inter', Arial, sans-serif; font-size:13px; color:#1B1F3B; opacity:0.6; margin:0;">Número de pedido</p>
                        <p style="font-family:'Inter', Arial, sans-serif; font-size:15px; color:#1B1F3B; font-weight:700; margin:2px 0 0 0;">${numeroPedido}</p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:10px 0;">
                        <p style="font-family:'Inter', Arial, sans-serif; font-size:13px; color:#1B1F3B; opacity:0.6; margin:0;">Fecha</p>
                        <p style="font-family:'Inter', Arial, sans-serif; font-size:15px; color:#1B1F3B; font-weight:700; margin:2px 0 0 0;">${fecha}</p>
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
            <p style="font-family:'Inter', Arial, sans-serif; font-size:15px; line-height:1.6; color:#1B1F3B; margin:0;">
              Ya puedes empezar a organizar tu viaje. Nos encargamos de que llegues conectado a donde vayas.
            </p>
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:8px 24px 32px 24px; border-top:1px solid #fbf3e4;">
            <p style="font-family:'Inter', Arial, sans-serif; font-size:15px; line-height:1.6; color:#1B1F3B; margin:24px 0 16px 0;">
              ¿Alguna duda? Escríbenos por WhatsApp.
            </p>
            <a href="https://wa.me/5215665418388" style="display:inline-block; font-family:'Inter', Arial, sans-serif; font-size:14px; font-weight:700; color:#ffffff; background-color:#1B1F3B; padding:12px 24px; border-radius:8px; text-decoration:none;">
              📲 Escríbenos por WhatsApp
            </a>
            <p style="font-family:'Inter', Arial, sans-serif; font-size:16px; color:#1B1F3B; margin:28px 0 0 0;">
              <strong>El equipo de masGlobal</strong>
            </p>
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:24px; border-top:1px solid #fbf3e4;">
            <p style="font-family:'Spline Sans Mono', 'Courier New', monospace; font-size:11px; color:#1B1F3B; opacity:0.6; margin:0 0 8px 0;">
              HECHO EN LATAM
            </p>
            <p style="font-family:'Inter', Arial, sans-serif; font-size:12px; color:#1B1F3B; opacity:0.6; margin:0;">
              masGlobal · <a href="https://masglobal.mx" style="color:#1B1F3B;">masglobal.mx</a>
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
    from: 'masGlobal <no-reply@masglobal.mx>',
    to: user.email,
    subject: `Recibimos tu pedido: masGlobal #${numeroPedido}`,
    html,
  })
}

export async function sendEsimDelivery(
  user: User,
  itemResults: Array<{ planName: string; destination: string; esims: Esim[] }>,
  firstName: string,
): Promise<void> {
  const totalEsims = itemResults.reduce((sum, r) => sum + r.esims.length, 0)
  const isMulti = totalEsims > 1

  const esimBlocks = itemResults.flatMap(({ planName, destination, esims }) =>
    esims.map(esim => {
      const qrUrl = esim.qr_url
      const iosLink = esim.ios_quick_install
      const androidLink = esim.android_quick_install

      const qrSection = qrUrl
        ? `<tr>
            <td align="center" style="padding:16px 0 8px 0;">
              <img src="${qrUrl}" alt="QR — ${destination}" width="200" height="200"
                   style="display:block; border:8px solid #F4F4F4; border-radius:12px;">
            </td>
           </tr>`
        : `<tr>
            <td style="padding:16px 0 8px 0;">
              <p style="font-family:'Inter', Arial, sans-serif; font-size:14px; color:#6F7271; margin:0; text-align:center;">
                Tu código QR llegará en un mensaje separado.
              </p>
            </td>
           </tr>`

      const installSection = (iosLink || androidLink)
        ? `<tr>
            <td align="center" style="padding:8px 0 0 0;">
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  ${iosLink ? `
                  <td style="padding-right:8px;">
                    <a href="${iosLink}" style="display:inline-block; font-family:'Inter', Arial, sans-serif; font-size:13px; font-weight:600; color:#1B1F3B; background:#F4F4F4; padding:8px 16px; border-radius:8px; text-decoration:none;">
                      📱 iPhone
                    </a>
                  </td>` : ''}
                  ${androidLink ? `
                  <td>
                    <a href="${androidLink}" style="display:inline-block; font-family:'Inter', Arial, sans-serif; font-size:13px; font-weight:600; color:#1B1F3B; background:#F4F4F4; padding:8px 16px; border-radius:8px; text-decoration:none;">
                      🤖 Android
                    </a>
                  </td>` : ''}
                </tr>
              </table>
            </td>
           </tr>`
        : ''

      return `
        <tr>
          <td style="padding:20px 24px 24px 24px; border-top:2px solid #F4F4F4;">
            <p style="font-family:'Spline Sans Mono', 'Courier New', monospace; font-size:10px; letter-spacing:0.12em; text-transform:uppercase; color:#6F7271; margin:0 0 4px 0;">
              ${destination}
            </p>
            <p style="font-family:'Plus Jakarta Sans', Arial, sans-serif; font-size:16px; color:#1B1F3B; font-weight:700; margin:0;">
              ${planName}
            </p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              ${qrSection}
              ${installSection}
            </table>
          </td>
        </tr>
      `
    })
  ).join('')

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Tu${isMulti ? 's eSIMs masGlobal han llegado' : ' eSIM masGlobal ha llegado'}</title>
</head>
<body style="margin:0; padding:0; background-color:#F4F4F4; font-family:'Inter', Arial, Helvetica, sans-serif;">

<div style="display:none; max-height:0; overflow:hidden; opacity:0;">
  Tu${isMulti ? 's eSIMs ya están listas' : ' eSIM ya está lista'} para instalar. Escanea el QR y actívala al llegar a tu destino.
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F4F4F4; padding:32px 0;">
  <tr>
    <td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px; width:100%; background-color:#ffffff; border-radius:16px; overflow:hidden;">

        <tr>
          <td align="center" style="padding:32px 24px 8px 24px;">
            <img src="https://masglobal.mx/logo-masglobal.png" alt="masGlobal" width="120" style="display:block; height:auto;">
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:0 24px;">
            <p style="font-family:'Spline Sans Mono', 'Courier New', monospace; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#1B1F3B; margin:0;">
              eSIM con corazón ❤
            </p>
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:12px 24px 24px 24px;">
            <h1 style="font-family:'Plus Jakarta Sans', Arial, sans-serif; font-size:28px; line-height:1.2; color:#1B1F3B; margin:0; font-weight:700;">
              ¡Hola ${firstName}!<br>Tu${isMulti ? `s ${totalEsims} eSIMs masGlobal han llegado.` : ' eSIM masGlobal ha llegado.'}
            </h1>
            <p style="font-family:'Inter', Arial, sans-serif; font-size:16px; line-height:1.5; color:#1B1F3B; margin:16px 0 0 0;">
              ${isMulti
                ? `Tus ${totalEsims} eSIMs ya están listas para instalar. Sin filas, sin SIM física, sin complicaciones.`
                : `Tu eSIM para <strong>${itemResults[0]?.planName ?? ''}</strong> ya está lista. En unos minutos vas a estar conectado en <strong>${itemResults[0]?.destination ?? ''}</strong>. Sin filas, sin SIM física, sin complicaciones.`
              }
            </p>
          </td>
        </tr>

        <tr>
          <td>
            <img src="https://masglobal.mx/images/jeshoots-hero-email.jpg" alt="Viajero revisando su teléfono listo para el siguiente destino" width="600" style="display:block; width:100%; height:auto;">
          </td>
        </tr>

        ${esimBlocks}

        <tr>
          <td style="padding:32px 24px 8px 24px;">
            <h2 style="font-family:'Plus Jakarta Sans', Arial, sans-serif; font-size:20px; color:#1B1F3B; margin:0 0 20px 0; font-weight:700;">
              Instálala en 3 pasos ✦
            </h2>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td width="36" valign="top" style="padding-bottom:16px;">
                  <span style="display:inline-block; width:28px; height:28px; background-color:#FFB100; color:#1B1F3B; font-family:'Spline Sans Mono', monospace; font-size:13px; font-weight:700; text-align:center; line-height:28px; border-radius:50%;">01</span>
                </td>
                <td valign="top" style="padding-bottom:16px; padding-left:8px;">
                  <p style="font-family:'Inter', Arial, sans-serif; font-size:15px; color:#1B1F3B; margin:0;">
                    <strong>Escanea el QR:</strong> Ve a Ajustes → Datos móviles → Agregar eSIM, y escanea el código de arriba.
                  </p>
                </td>
              </tr>
              <tr>
                <td width="36" valign="top" style="padding-bottom:16px;">
                  <span style="display:inline-block; width:28px; height:28px; background-color:#FFB100; color:#1B1F3B; font-family:'Spline Sans Mono', monospace; font-size:13px; font-weight:700; text-align:center; line-height:28px; border-radius:50%;">02</span>
                </td>
                <td valign="top" style="padding-bottom:16px; padding-left:8px;">
                  <p style="font-family:'Inter', Arial, sans-serif; font-size:15px; color:#1B1F3B; margin:0;">
                    <strong>Confirma la instalación:</strong> Tu teléfono reconoce el perfil automáticamente. Dale "Continuar" y listo.
                  </p>
                </td>
              </tr>
              <tr>
                <td width="36" valign="top">
                  <span style="display:inline-block; width:28px; height:28px; background-color:#FFB100; color:#1B1F3B; font-family:'Spline Sans Mono', monospace; font-size:13px; font-weight:700; text-align:center; line-height:28px; border-radius:50%;">03</span>
                </td>
                <td valign="top" style="padding-left:8px;">
                  <p style="font-family:'Inter', Arial, sans-serif; font-size:15px; color:#1B1F3B; margin:0;">
                    <strong>Actívala al llegar:</strong> No la actives antes de tu vuelo. Se activa sola al detectar la red en destino, así aprovechas cada día de tu plan.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td style="padding:32px 24px 8px 24px;">
            <h2 style="font-family:'Plus Jakarta Sans', Arial, sans-serif; font-size:20px; color:#1B1F3B; margin:0 0 16px 0; font-weight:700;">
              Tips para tu viaje
            </h2>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F4F4F4; border-radius:12px;">
              <tr>
                <td style="padding:20px;">
                  <p style="font-family:'Inter', Arial, sans-serif; font-size:14px; line-height:1.7; color:#1B1F3B; margin:0;">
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
          <td style="padding:0 24px 32px 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:28px; background-color:#F4F4F4; border-radius:12px;">
              <tr>
                <td style="padding:24px;">
                  <h2 style="font-family:'Plus Jakarta Sans', Arial, sans-serif; font-size:19px; color:#1B1F3B; margin:0 0 12px 0; font-weight:700;">
                    ¿Y si ganaras dinero cada vez que alguien viaja gracias a ti?
                  </h2>
                  <p style="font-family:'Inter', Arial, sans-serif; font-size:15px; line-height:1.6; color:#1B1F3B; margin:0 0 20px 0;">
                    Únete a nuestro programa de referidos y gana el <strong>10% de cada venta</strong> que generes. Comparte tu link y tú ganas.
                  </p>
                  <a href="https://masglobal.mx/referidos" style="display:inline-block; font-family:'Inter', Arial, sans-serif; font-size:14px; font-weight:700; color:#fff; background-color:#E9004C; padding:12px 24px; border-radius:8px; text-decoration:none;">
                    Quiero ser afiliado →
                  </a>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:32px 24px;">
            <p style="font-family:'Inter', Arial, sans-serif; font-size:15px; line-height:1.6; color:#1B1F3B; margin:0 0 16px 0;">
              ¿Dudas con la instalación? Responde este correo o escríbenos por WhatsApp. Estamos para ayudarte.
            </p>
            <a href="https://wa.me/5215665418388" style="display:inline-block; font-family:'Inter', Arial, sans-serif; font-size:14px; font-weight:700; color:#ffffff; background-color:#1B1F3B; padding:12px 24px; border-radius:8px; text-decoration:none;">
              📲 Escríbenos por WhatsApp
            </a>
            <p style="font-family:'Inter', Arial, sans-serif; font-size:16px; color:#1B1F3B; margin:28px 0 0 0;">
              ¡Buen viaje!<br>
              <strong>El equipo de masGlobal</strong>
            </p>
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:24px; border-top:1px solid #fbf3e4;">
            <p style="font-family:'Spline Sans Mono', 'Courier New', monospace; font-size:11px; color:#1B1F3B; opacity:0.6; margin:0 0 8px 0;">
              HECHO EN LATAM
            </p>
            <p style="font-family:'Inter', Arial, sans-serif; font-size:12px; color:#1B1F3B; opacity:0.6; margin:0;">
              masGlobal · <a href="https://masglobal.mx" style="color:#1B1F3B;">masglobal.mx</a>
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
    from: 'masGlobal <no-reply@masglobal.mx>',
    to: user.email,
    subject: isMulti ? `Tus ${totalEsims} eSIMs masGlobal han llegado ✈️` : 'Tu eSIM masGlobal ha llegado ✈️',
    html,
  })
}
