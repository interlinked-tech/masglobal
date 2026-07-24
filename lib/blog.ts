export interface ArticleSection {
  heading?: string
  body: string
}

export interface Article {
  slug: string
  title: string
  meta: string
  date: string
  accentColor: string
  imageSrc?: string
  sections: ArticleSection[]
}

export const ARTICLES: Article[] = [
  {
    slug: 'que-esim-elegir-segun-tu-viaje',
    title: 'Guía rápida: qué eSIM elegir según tu tipo de viaje',
    meta: 'Negocios, turismo o trabajo remoto. Cada viaje pide una conexión distinta. Aquí está cómo decidir en 30 segundos.',
    date: '2026-07-01',
    accentColor: '#E9004C',
    imageSrc: '/images/blog/esim.png',
    sections: [
      {
        body: 'No todos los viajes piden la misma conexión. El turista que pasa 4 días en París no necesita lo mismo que el freelancer que trabaja desde Bangkok por tres meses. Elegir mal tu eSIM no arruina el viaje, pero sí te complica los primeros días. Esta guía te ayuda a decidir en menos de un minuto.',
      },
      {
        heading: 'Si tu viaje dura menos de una semana',
        body: 'Un plan de 7 días con 5 o 10 GB es suficiente para la mayoría de viajes cortos. Cubre mapas, mensajes, redes sociales y videollamadas ocasionales sin que tengas que pensarlo. Si vas a un solo país, busca un plan local, suele ser más barato que uno regional.',
      },
      {
        body: 'Revisa cuántos datos usas en casa en una semana y toma eso como referencia. Si tu consumo es bajo, menos de 3 GB, puedes ir con un plan de entrada. Si usas video y streaming con frecuencia, sube a 10 GB.',
      },
      {
        heading: 'Si trabajas remoto por más de 15 días',
        body: 'Aquí el criterio cambia. Necesitas estabilidad, no solo datos. Un plan de 20 o 30 días con suficiente capacidad para videollamadas diarias es lo que debes buscar. Si vas a moverte entre países, un plan regional te evita el proceso de comprar una eSIM nueva en cada destino.',
      },
      {
        body: 'Considera también la cobertura de la red. En Europa y Asia las redes 4G y 5G son densas. En América del Sur y Centroamérica hay variaciones por país. Revisa la ficha técnica de cada plan antes de comprar.',
      },
      {
        heading: 'Si necesitas datos ilimitados sin pensarlo',
        body: 'Los planes ilimitados son ideales si tu trabajo requiere conexión constante o si sabes que vas a consumir más de 20 GB en el viaje. No tienes que monitorear tu consumo ni racionar el uso. Enciendes el teléfono y funciona.',
      },
      {
        body: 'Lo que debes verificar: algunos planes ilimitados reducen la velocidad después de cierto umbral. Busca los que indican alta velocidad sin límite. En masGlobal todos los planes muestran el detalle de velocidad claramente.',
      },
      {
        heading: 'El error más común al elegir eSIM',
        body: 'Comprar el plan más barato sin revisar la duración. Un plan de 3 días con 1 GB puede parecer económico, pero si tu viaje dura 10 días, terminas sin conexión a mitad de la semana. Calcula primero la duración exacta del viaje, luego el consumo estimado, y después el precio.',
      },
      {
        body: 'Otro error frecuente: esperar a llegar al destino para activar la eSIM. La ventaja de masGlobal es que recibes el QR por correo y WhatsApp antes de embarcar. Lo escaneas en la configuración del teléfono y cuando aterrizas ya tienes señal.',
      },
    ],
  },
  {
    slug: 'roaming-gente-desactualizada',
    title: 'El roaming ya no es cosa de gente ocupada. Es cosa de gente desactualizada.',
    meta: 'Los ejecutivos que más viajan dejaron el roaming hace años. Esto es lo que saben que tú todavía no.',
    date: '2026-07-05',
    accentColor: '#141310',
    imageSrc: '/images/blog/roaming.png',
    sections: [
      {
        body: 'Hay una señal silenciosa que distingue a quien viaja por trabajo de verdad. No es la maleta, no es la clase del vuelo. Es si tienen que esperar a llegar al hotel para reconectarse, o si ya van conectados desde la puerta de embarque. El roaming fue la solución de emergencia de los años 2010. Hoy es solo una señal de que alguien no actualizó sus hábitos.',
      },
      {
        heading: 'El costo real del roaming no es el dinero, es el tiempo',
        body: 'El ejecutivo que activa el roaming en el aeropuerto y espera a ver cuánto le cobra la operadora no está ahorrando dinero. Está pagando con su atención. Cada minuto que pasa pensando si debe o no abrir el correo, si el dato va a costar lo que cree, es un minuto que no está enfocado en lo que fue a hacer al viaje.',
      },
      {
        body: 'El costo promedio del roaming en México con destino a Europa oscila entre 8 y 15 dólares diarios, dependiendo de la operadora. Un plan eSIM para 30 días en Europa cuesta entre 15 y 40 dólares en total. La diferencia no es solo financiera. Es mental.',
      },
      {
        body: 'Cuando el costo de la conexión es fijo y predecible, desaparece como variable de tu cabeza. Y eso vale mucho más que la diferencia de precio.',
      },
      {
        heading: 'Cómo los founders que conoces se conectan en 3 países en una semana',
        body: 'No tienen un secreto. Tienen un proceso. Antes de cada viaje, compran una eSIM regional que cubre todos los destinos del itinerario. Usan el mismo número de siempre, el de su SIM física, y la eSIM trabaja en segundo plano como el plan de datos.',
      },
      {
        body: 'No dependen del wifi del hotel. No buscan SIMs locales en tiendas desconocidas. No activan roaming y rezan para que la factura no sea un choque. Llegan, encienden el teléfono, y funciona.',
      },
      {
        heading: 'La regla de los 60 segundos',
        body: 'Activar una eSIM de masGlobal toma menos de 60 segundos. Compras el plan, recibes el QR por correo o WhatsApp, lo escaneas en la configuración de tu teléfono, y listo. No necesitas ir a ninguna tienda, no necesitas hablar con nadie, no necesitas esperar.',
      },
      {
        body: 'Si tu proceso actual para conectarte en el extranjero tarda más de 60 segundos y te genera algún nivel de ansiedad, es una señal clara de que hay algo que optimizar. La conectividad no debería ser un problema que resuelves al llegar. Debería ser algo que ya resolviste antes de despegar.',
      },
    ],
  },
  {
    slug: 'entrenar-viajando-nomadas',
    title: 'Entrenar en 5 países en un mes: cómo los nómadas mantienen su rutina sin excusas',
    meta: 'El viaje no es excusa para perder tu rutina. Es la oportunidad de reinventarla.',
    date: '2026-07-10',
    accentColor: '#FF6B1A',
    imageSrc: '/images/blog/viajero-fitness.png',
    sections: [
      {
        body: 'El argumento más común para perder la rutina de entrenamiento en un viaje es la conexión. Sin datos, no hay app. Sin app, no hay entrenamiento. Sin entrenamiento, en dos semanas perdiste el hábito que tardaste meses en construir. Pero la conexión no es el problema real. El problema es no haberla resuelto antes de salir.',
      },
      {
        heading: 'Por qué la conectividad es parte de tu rutina, no un extra',
        body: 'Tu app de entrenamiento necesita datos para cargar los planes, sincronizar el progreso, reproducir el audio del coach y registrar tu actividad. Garmin, Strava, Nike Training, Apple Fitness, WHOOP. Todas requieren conexión para funcionar correctamente, especialmente en la sincronización en tiempo real.',
      },
      {
        body: 'Cuando dependes del wifi del hotel o del gimnasio, tu rutina pasa a depender de una variable fuera de tu control. El wifi es lento, está saturado, o directamente no funciona en el área donde entrenas. Tener tus propios datos elimina esa dependencia.',
      },
      {
        body: 'El nómada que entrena en 5 países en un mes no tiene una disciplina sobrehumana. Tiene un sistema. Y parte de ese sistema es la conectividad propia, siempre activa, siempre disponible.',
      },
      {
        heading: '3 apps fitness que necesitan datos reales, no wifi de aeropuerto',
        body: 'Strava: registra tu ruta, calcula métricas en tiempo real y sincroniza con tu red de corredores. Sin datos, no puedes subir la actividad ni ver el progreso de tus segmentos. Con datos móviles, funciona sin importar en qué parque o montaña estés entrenando.',
      },
      {
        body: 'WHOOP y Garmin Connect: monitorizan tu recuperación y rendimiento. El análisis de HRV, sueño y carga requiere sincronización constante con sus servidores. Si tus datos móviles fallan por días, el análisis se vuelve incompleto. El valor de estas apps es la continuidad del registro.',
      },
      {
        body: 'Peloton, Les Mills y plataformas de entrenamiento en video: streaming de sesiones desde el hotel o el departamento donde te hospedes. Estas consumen entre 1 y 3 GB por hora de video. Con un plan de datos adecuado, tu rutina de cardio o fuerza no cambia porque cambie el país.',
      },
      {
        heading: 'La mentalidad de quien no se detiene por un vuelo',
        body: 'Perder dos semanas de entrenamiento por el viaje es una decisión, no una consecuencia. Quien viaja seguido aprende rápido que el viaje no interrumpe la rutina, si la rutina está bien diseñada. La conectividad es parte de ese diseño.',
      },
      {
        body: 'La diferencia entre quien mantiene su progreso y quien lo reinicia cada vez que viaja no es la disciplina. Es la preparación. Antes de subir al avión, esa persona ya tiene su eSIM activa, su app descargada, y su plan de entrenamiento cargado para el destino que sigue.',
      },
    ],
  },
]

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find(a => a.slug === slug)
}
