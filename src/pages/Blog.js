import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Blog() {

  const [selected, setSelected] = useState(null);

  const blogs = [
    {
      id: 1,
      titulo: "Estrategias de Respaldo de Información: La Regla 3-2-1",
      fecha: "March 21, 2026",
      img: require("../imagenes/blog1.jpg"),
      contenido: `
    Perder información crítica debido a un fallo de hardware, un ataque de ransomware o un robo es un escenario crítico que puede paralizar horas de trabajo o proyectos enteros. En la gestión de datos, confiar en una sola unidad de almacenamiento es un riesgo inaceptable. La redundancia es la única garantía real de recuperación.

Para mitigar este riesgo, el estándar profesional en la industria de TI es la regla 3-2-1. A continuación, desglosamos su estructura y cómo implementarla.

¿Qué es la regla 3-2-1?
Esta metodología establece una arquitectura de respaldo basada en la diversificación y la redundancia de los datos. Se divide en tres principios estrictos:

1. Mantén 3 copias de tus datos
Debes tener la información original, que es tu archivo de trabajo principal, más dos copias de seguridad adicionales. La probabilidad matemática de que tres sistemas de almacenamiento independientes fallen de forma simultánea es estadísticamente casi nula.

2. Utiliza 2 medios de almacenamiento diferentes
Almacenar los dos respaldos en el mismo tipo de dispositivo o en el mismo disco físico es un error de diseño. Si el disco sufre un fallo mecánico, daño eléctrico o corrupción del sistema de archivos, perderás ambas copias.
Implementación correcta: Mantén tu información en el SSD/HDD interno de tu equipo y utiliza un medio distinto para la primera copia de seguridad, como un disco duro externo (preferiblemente de estado sólido por su mayor resistencia física) o un sistema NAS (Network Attached Storage).

3. Almacena 1 copia fuera de sitio (Off-site)
Los daños físicos locales (incendios, variaciones extremas de voltaje o robo de equipos) comprometerán cualquier respaldo físico que tengas en tu escritorio.

La solución: La tercera copia debe estar geográficamente separada. Aquí es donde se integran los servicios de almacenamiento en la nube (como Google Drive o OneDrive, cuyas ventajas ya comparamos en un artículo anterior) o un servidor remoto.
Pasos para una implementación eficiente
Para que esta regla sea verdaderamente efectiva, el proceso no debe depender exclusivamente de la memoria del usuario.

Automatización: Configura herramientas de software que realicen copias de seguridad incrementales o diferenciales de forma automática (por ejemplo, File History en Windows o Time Machine en macOS, además del cliente de sincronización de tu nube).

Cifrado de datos: Especialmente para el respaldo off-site o en discos externos portátiles, es vital habilitar el cifrado (como BitLocker) para evitar que terceros accedan a tu información en caso de extravío.

Verificación periódica: Un respaldo que no se puede restaurar es inútil. Realiza pruebas de restauración de archivos al menos una vez al mes para confirmar la integridad de las copias.

Conclusión
Implementar la regla 3-2-1 requiere una configuración inicial, pero transforma un posible desastre de pérdida de datos en un simple inconveniente temporal. Proteger la información es tan importante como elegir el hardware adecuado para procesarla.`
    },

    {
      id: 2,
      titulo: "Cómo sacar el máximo provecho a una laptop",
      fecha: "January 10, 2026",
      img: require("../imagenes/blog2.jpg"),
      contenido: `
      Cuando una laptop se utiliza entre 6 y 10 horas diarias, no cualquier configuración ofrece un desempeño estable. Más allá de la marca, hay componentes clave que determinan si el equipo se mantiene fluido durante toda la jornada o empieza a fallar después de unas horas de uso continuo.

En este artículo analizamos qué especificaciones realmente importan para jornadas largas y cómo elegir un equipo que responda de forma consistente.

Rendimiento sostenido
Para trabajar varias horas seguidas, el rendimiento depende de un equilibrio entre procesador, memoria y almacenamiento.

Recomendaciones concretas:

Procesador:
Uso oficina/estudio: Intel Core i5 o Ryzen 5 (6ª generación en adelante)
Multitarea más pesada: Core i7 o Ryzen 7
Memoria RAM:
Mínimo funcional: 8 GB
Recomendado para jornadas largas: 16 GB
Menos de 8 GB provoca lentitud al abrir varias apps simultáneas
Almacenamiento:
SSD obligatorio
Capacidad ideal: 256 GB o 512 GB
Evitar discos duros mecánicos (HDD) para uso intensivo

Con estas especificaciones, el sistema se mantiene estable incluso con navegador, Office, videollamadas y software abierto al mismo tiempo.


Portabilidad y comodidad de uso
Trabajar muchas horas también exige comodidad física.

Aspectos técnicos a considerar:

Peso ideal: entre 1.3 y 1.8 kg
Pantalla:
Tamaño recomendado: 13.3” a 15.6”
Resolución mínima: Full HD (1920x1080)
Teclado:
Recorrido medio (1.5 mm aprox.) para escritura prolongada
Conectividad:
Al menos 2 USB-A y 1 USB-C para periféricos
Una laptop bien diseñada reduce cansancio en sesiones prolongadas.


Actualización y mantenimiento
Para jornadas largas, la posibilidad de actualización es clave para alargar la vida útil del equipo.

Qué revisar antes de comprar:

RAM ampliable (idealmente hasta 16 o 32 GB)
SSD reemplazable (formato M.2 o SATA)
Sistema operativo limpio y actualizado

Mantenimiento recomendado:

Limpieza interna cada 6–12 meses
Revisión de temperatura para evitar “throttling”
Eliminación de software innecesario
Un equipo bien mantenido puede rendir correctamente durante 3 a 5 años de uso continuo.


Precio y aprovechamiento real
Para jornadas largas, no es necesario irse al equipo más caro, pero sí evitar configuraciones básicas.

Rangos recomendados (mercado real):

Uso oficina/estudio: gama media equilibrada
Multitarea y trabajo pesado: gama media-alta
Evitar equipos de entrada con 4 GB de RAM o HDD
El mejor valor está en equipos con SSD + 16 GB de RAM, donde el costo-beneficio es mayor a largo plazo.


Consumo energético y batería
Cuando se trabaja muchas horas, la batería y la eficiencia térmica influyen directamente en la experiencia.

Parámetros reales:

Autonomía mínima recomendada:
Uso continuo: 5 a 8 horas reales
Ciclos de batería aceptables:
Menos de 500 ciclos para buen rendimiento
Gestión térmica:
Ventilación adecuada evita caída de rendimiento tras varias horas
Una batería en buen estado permite mantener productividad sin interrupciones constantes.

Conclusión
Para jornadas largas, una laptop confiable debe cumplir con requisitos técnicos claros: SSD, mínimo 8 GB de RAM (ideal 16 GB), procesador de gama media en adelante y buena autonomía real.

Elegir bien desde el inicio y mantener el equipo optimizado garantiza estabilidad, comodidad y rendimiento durante todo el día, sin necesidad de reemplazarlo prematuramente.
`
    },

    {
      id: 3,
      titulo: "Optimizar Windows 11",
      fecha: "December 10, 2025",
      img: require("../imagenes/blog3.jpg"),
      contenido: `
      Mejora el rendimiento de tu laptop en Windows 11

    • Desactiva efectos visuales innecesarios

    Windows 11 incluye animaciones y transparencias que consumen recursos.

    Ve a Configuración > Sistema > Acerca de > Configuración avanzada del sistema.
    En Rendimiento, selecciona “Ajustar para obtener el mejor rendimiento” o desactiva manualmente los efectos que no necesitas.
    • Deshabilita aplicaciones en segundo plano

    Muchas apps continúan ejecutándose aunque no las uses.

    En Configuración > Aplicaciones > Aplicaciones de inicio, desactiva las que no sean esenciales.
    • Actualiza controladores importantes

    Un controlador desactualizado puede generar lentitud, especialmente en:

    Tarjeta gráfica
    Chipset
    Adaptador de red
    Firmware del SSD
    Portabilidad: Mejor rendimiento sin afectar la batería

    • Usa el modo de energía adecuado

    En laptops reacondicionadas, ajustar el plan de energía mejora la experiencia.

    • Ve a Configuración > Sistema > Energía y batería.

    Selecciona “Mejor rendimiento” cuando lo necesites o “Equilibrado” para extender batería.
    • Controla las apps en segundo plano

    Reducir procesos evita consumo innecesario tanto de energía como de recursos.

    Actualización: Pequeños ajustes que hacen una gran diferencia

    • Mantén Windows 11 actualizado

    Las actualizaciones corrigen errores, agregan funciones y mejoran la estabilidad.

    • Limpia los archivos temporales

    Ve a Configuración > Sistema > Almacenamiento.
    Activa Sensor de almacenamiento para que Windows limpie automáticamente archivos temporales y residuos.
    • Desinstala programas que no utilizas

    Reduce consumo de RAM y libera almacenamiento.

    

    Precio: Cómo optimizar sin gastar en hardware

    • Usa un antivirus ligero

    Windows Defender es suficiente para la mayoría de los usuarios y consume menos recursos que otras opciones.

    • Desactiva funciones que no necesitas

    Por ejemplo:

    Widgets
    Cortana
    Servicios secundarios de telemetría
`
    },

    {
      id: 4,
      titulo: "Google Drive vs OneDrive vs iCloud",
      fecha: "November 15, 2025",
      img: require("../imagenes/blog4.jpg"),
      contenido: `
      Bienvenidos a nuestro espacio de reflexión tecnológica, donde exploramos las decisiones más comunes que enfrentamos en el mundo digital. Una de las preguntas más frecuentes es: ¿dónde debería guardar mis archivos? La batalla entre Google Drive, OneDrive e iCloud es central en nuestra vida conectada.

Todas las opciones tienen ventajas y limitaciones, y la elección dependerá de tus necesidades personales, profesionales y, sobre todo, del ecosistema de dispositivos (tu teléfono, tu computadora) que utilices a diario.


1. Almacenamiento Gratuito y Precio: El Primer Vistazo

El factor inicial para muchos es cuánto espacio obtienes sin pagar.
Google Drive es el líder indiscutible aquí, ofreciendo 15 GB gratuitos que se comparten con Gmail y Google Fotos. Sus planes de pago (Google One) son competitivos y ofrecen beneficios adicionales.
OneDrive de Microsoft ofrece el plan gratuito más limitado, con solo 5 GB. Sin embargo, su verdadero valor se desbloquea con una suscripción a Microsoft 365 (Office), que incluye 1 TB de almacenamiento.
iCloud de Apple también comienza con solo 5 GB gratuitos. Esta cantidad es insuficiente para la mayoría de usuarios de iPhone (solo para la copia de seguridad), haciendo que la actualización a un plan de pago (iCloud+) sea casi obligatoria.

2. Ecosistema e Integración: El Factor Decisivo

Aquí es donde la decisión realmente toma forma. Un servicio en la nube debe ser "invisible" y funcionar perfectamente con tus dispositivos.
iCloud es el rey indiscutible... si vives en el mundo Apple. La sincronización de fotos, archivos, contraseñas y configuraciones entre un iPhone, un iPad y una Mac es perfecta, automática y simplemente funciona.
OneDrive es el ciudadano de primera clase en Windows. Viene preinstalado y se integra directamente en el Explorador de Archivos, tratando tus archivos en la nube como si estuvieran en tu disco duro. Es la elección obvia para usuarios de Office.
Google Drive es el "agnóstico universal". Funciona de manera excelente en todas las plataformas: web, Android, iOS, Mac y Windows. Es el más flexible si cambias constantemente entre diferentes tipos de dispositivos.

3. Colaboración y Herramientas de Productividad

¿Solo guardas archivos o también creas y compartes con ellos?
Google Drive (con Docs, Sheets, Slides) sigue siendo el estándar de oro para la colaboración en tiempo real. Su capacidad para que múltiples usuarios trabajen en un documento simultáneamente es inigualable y muy intuitiva.
OneDrive está profundamente ligado a Microsoft 365 (Office). Si tu trabajo depende de Word, Excel y PowerPoint, la coautoría y el historial de versiones son extremadamente potentes, especialmente en entornos corporativos.
iCloud es el más débil en este aspecto. Aunque las herramientas de iWork (Pages, Numbers) han mejorado, la colaboración no es tan fluida ni tan universalmente adoptada como en las otras dos plataformas.

4. Interfaz de Usuario y Experiencia Web

¿Qué tan fácil es encontrar tus cosas?
Google Drive brilla por su potente motor de búsqueda (es Google, después de todo) y una interfaz web limpia que prioriza el acceso rápido.
OneDrive se siente familiar para cualquiera que haya usado Windows. Su interfaz web es limpia, funcional y se parece mucho a la experiencia de escritorio de Office.
iCloud tiene la interfaz web más básica. Está claro que Apple prefiere que uses sus aplicaciones nativas en lugar de un navegador.

5. Flexibilidad y Acceso Multiplataforma

Si no usas un solo ecosistema, ¿cuál servicio "viaja" mejor contigo?
Google Drive es el ganador claro aquí. Sus aplicaciones para iOS y Android son robustas y funcionales, y su cliente de escritorio "Drive for Desktop" es sólido tanto en Mac como en PC.
OneDrive le sigue de cerca. Microsoft ha hecho un gran trabajo creando excelentes aplicaciones para iOS y Mac, reconociendo que no todos sus usuarios de Office están en Windows.
iCloud es el más restrictivo. Aunque tiene una aplicación funcional para Windows (principalmente para sincronizar fotos y archivos), está claramente diseñada como un servicio de soporte para hardware de Apple.
Conclusión
La decisión entre estos tres gigantes depende casi por completo de tu "hogar" tecnológico principal:

Si eres un usuario de Windows que depende de Microsoft Office para el trabajo o la escuela, OneDrive es tu mejor opción por su integración nativa y el valor de la suscripción a M365.
Si vives completamente dentro del ecosistema Apple (iPhone, Mac, iPad) y valoras la sincronización automática y sin esfuerzo por encima de todo, iCloud es el camino a seguir.
Si usas una mezcla de dispositivos (como un teléfono Android y una PC con Windows, o un iPhone y una Chromebook) y valoras la flexibilidad, un plan gratuito generoso y la mejor colaboración web, Google Drive es tu ganador.
En definitiva, no existe una respuesta única: se trata de elegir el servicio que mejor se adapte a tu flujo de trabajo y a tu ecosistema tecnológico.

¡Lo importante es que, sea cual sea tu elección, aproveches al máximo las posibilidades que la nube te ofrece para mantener tus archivos seguros, sincronizados y listos para crear!`
    },

    {
      id: 5,
      titulo: "Mantenimiento Básico de Laptop",
      fecha: "October 18, 2025",
      img: require("../imagenes/blog5.jpg"),
      contenido: `
      Introducción

Tener una laptop seminueva o reacondicionada no significa tener un equipo viejo, sino una herramienta confiable que, con el cuidado adecuado, puede seguir funcionando de forma excelente durante muchos años.

Con un mantenimiento básico y constante, puedes evitar sobrecalentamientos, fallas y lentitud, al mismo tiempo que aprovechas al máximo la potencia de tu computadora.

Aquí te compartimos algunos consejos sencillos pero muy efectivos para mantener tu laptop en óptimas condiciones.

1. Mantén tu laptop limpia, por dentro y por fuera

El polvo es uno de los principales enemigos del rendimiento. Se acumula con el tiempo en los ventiladores y rejillas, provocando sobrecalentamiento y ruido excesivo.

Recomendaciones:

Limpia la superficie con un paño de microfibra seco o ligeramente húmedo.
Usa aire comprimido para eliminar el polvo de los ventiladores y puertos.
No uses limpiadores agresivos o alcohol directamente sobre la pantalla.
Evita comer o beber cerca del equipo.
Consejo extra: si notas que tu laptop se calienta más de lo normal, realiza una limpieza interna (cambio de pasta térmica y limpieza de ventiladores) al menos una vez al año.


2. Cuida la batería con buenas prácticas

Las baterías de los equipos reacondicionados suelen tener algo de uso, pero con ciertos hábitos puedes prolongar su vida útil y mantener su rendimiento estable.

Buenas prácticas:

Evita mantener la laptop conectada todo el tiempo; deja que se descargue parcialmente antes de enchufarla.
No la dejes conectada a la corriente toda la noche.
Si trabajas siempre en un escritorio, desconecta la batería ocasionalmente y usa energía directa.
Protege la laptop de fuentes de calor (como el sol o superficies calientes).
Recuerda: las baterías se degradan naturalmente con el tiempo, pero un buen manejo puede retrasar ese proceso.


3. Limpieza digital: un equipo liviano rinde mejor

Aunque sean laptops seminuevas, una buena organización interna puede hacer que se sientan como nuevas.

Tareas básicas:

Elimina archivos y programas que no utilices.
Limpia el escritorio y carpetas con frecuencia.
Usa herramientas como el Liberador de espacio en disco de Windows.
Desactiva programas que se abren automáticamente al encender el equipo.
Tip: Si tu laptop tiene disco duro tradicional (HDD), cambiarlo por un SSD es la actualización más eficiente para ganar velocidad sin gastar mucho.


4. Cuida cómo la usas y transportas

El desgaste físico también influye en el rendimiento. Las laptops reacondicionadas merecen un trato cuidadoso para mantener su estructura y componentes en buen estado.

Recomendaciones clave:

No la levantes desde la pantalla; siempre desde la base.
Usa una mochila o funda acolchada al transportarla.
Evita apoyarla sobre camas o cojines: bloquean la ventilación.
No la expongas a humedad, polvo o temperaturas extremas.
Usa bases o soportes que mejoren la ventilación si la usas por largos periodos.


Conclusión

Un mantenimiento constante es la mejor forma de prolongar la vida útil de tu laptop reacondicionada y mantenerla en su máximo rendimiento.
Con simples rutinas como la limpieza, el cuidado de la batería y el orden digital, puedes ahorrar dinero y extender la durabilidad de tu equipo durante años.
Si tienes una laptop reacondicionada, recuerda: el buen uso diario es la clave para que siga funcionando como nueva.
`
    },

    {
      id: 6,
      titulo: "PC vs Laptop",
      fecha: "September 13, 2025",
      img: require("../imagenes/blog6.jpg"),
      contenido: `
      Bienvenidos a nuestro espacio de reflexión tecnológica, donde exploramos las decisiones más comunes que enfrentamos en el mundo digital. Una de las preguntas más frecuentes es: ¿es mejor invertir en una computadora de escritorio o en una laptop?.

Ambas opciones tienen ventajas y limitaciones, y la elección dependerá de tus necesidades personales, profesionales y de estilo de vida.

1. Rendimiento: Potencia en Diferentes Escenarios

Las PC de escritorio destacan por su capacidad de rendimiento. Gracias a su tamaño y diseño, permiten integrar procesadores más potentes, mayor memoria RAM y tarjetas gráficas de alto nivel, ideales para actividades como la edición de video, el diseño 3D o los videojuegos.
Por su parte, las laptops ofrecen un equilibrio entre rendimiento y movilidad. Aunque existen modelos muy potentes, las limitaciones de espacio y ventilación restringen su capacidad de superar a un equipo de escritorio en tareas muy exigentes.

2. Portabilidad: La Libertad de Moverse

El punto más fuerte de las laptops es su portabilidad. Diseñadas para acompañarte en el día a día, permiten trabajar, estudiar o entretenerte desde cualquier lugar gracias a su batería integrada.
En contraste, las PC de escritorio están pensadas para permanecer en un solo espacio. Son ideales si buscas estabilidad y no necesitas mover tu equipo con frecuencia.

3. Actualización y Personalización: Flexibilidad a Largo Plazo

Las computadoras de escritorio ofrecen un alto nivel de personalización. Se pueden mejorar componentes como la tarjeta gráfica, la memoria RAM o el almacenamiento, lo que prolonga su vida útil y permite mantenerlas actualizadas con el tiempo.
En cambio, las laptops son más limitadas en este aspecto. En la mayoría de los casos, solo es posible ampliar la memoria RAM o reemplazar el disco duro, lo que reduce sus opciones de actualización.

4. Precio y Relación Costo-Beneficio

Generalmente, una PC de escritorio ofrece mayor potencia por un menor costo en comparación con una laptop. Con el mismo presupuesto, es posible adquirir un equipo de escritorio más completo y con mejor rendimiento.
Las laptops, en cambio, suelen ser más costosas debido a la portabilidad y la tecnología compacta que incluyen. Aun así, resultan una inversión ideal para quienes priorizan la movilidad.

5. Consumo Energético y Durabilidad

Las laptops están optimizadas para el ahorro energético y cuentan con baterías que permiten un uso más eficiente de la energía.
Las PC de escritorio, al integrar componentes más potentes, tienden a consumir más electricidad, aunque pueden tener una mayor durabilidad gracias a su facilidad de mantenimiento y actualización.

Conclusión

La decisión entre una PC de escritorio y una laptop depende de tus prioridades:
Si buscas rendimiento, durabilidad y un menor costo por mayor potencia, la PC de escritorio es tu mejor opción.
Si valoras la movilidad, practicidad y bajo consumo energético, la laptop es el camino a seguir.
En definitiva, no existe una respuesta única: se trata de elegir el equipo que mejor se adapte a tu estilo de vida y a tus necesidades tecnológicas.

¡Lo importante es que, sea cual sea tu elección, aproveches al máximo las posibilidades que la tecnología te ofrece para crecer, aprender y crear!`
    },

    {
      id: 7,
      titulo: "Inteligencia Artificial",
      fecha: "July 29, 2025",
      img: require("../imagenes/blog7.jpg"),
      contenido: `
      1. ¿Qué es la Inteligencia Artificial (IA)?

    La Inteligencia Artificial es un campo de la informática que desarrolla sistemas capaces de realizar tareas que normalmente requieren inteligencia humana. Estas tareas incluyen el aprendizaje, el razonamiento, la resolución de problemas, la percepción, el procesamiento del lenguaje natural, y la toma de decisiones.

    2. Beneficios de la IA en la Vida Cotidiana

    La IA se ha integrado silenciosamente en la rutina diaria de millones de personas. Algunos de sus beneficios más visibles son:

    Asistentes virtuales: Como Siri, Alexa o Google Assistant, que ayudan con recordatorios, búsquedas, llamadas, etc.
    Recomendaciones personalizadas: En plataformas como YouTube, Netflix o Spotify, que usan IA para sugerir contenido.
    Traducción automática: Herramientas como Google Translate mejoran continuamente gracias al aprendizaje automático.
    Fotografía inteligente: Cámaras de smartphones que ajustan parámetros o reconocen escenas y rostros.
    Mapas y navegación: Aplicaciones como Waze o Google Maps optimizan rutas en tiempo real usando IA.
    Filtros antispam y seguridad: Correos electrónicos o redes sociales utilizan IA para detectar contenido malicioso.
    Salud personal: Apps que monitorean hábitos, sueño, ejercicio y alimentación, usando IA para ofrecer sugerencias personalizadas.


    3. Beneficios de la IA en el Avance Tecnológico

    La inteligencia artificial también ha revolucionado el desarrollo tecnológico en diversas industrias:

    Medicina y salud:
    Diagnóstico asistido por IA (detección temprana de enfermedades como el cáncer).

    Cirugías asistidas por robots inteligentes.

    Análisis de grandes volúmenes de datos clínicos.

    Industria y manufactura:
    Automatización de procesos con robots inteligentes.

    Mantenimiento predictivo de maquinaria.

    Transporte:
    Vehículos autónomos (autos sin conductor).

    Mejora de rutas logísticas y eficiencia en transporte de mercancías.

    Finanzas:
    Algoritmos para detectar fraudes.

    Asistentes financieros y gestión automatizada de inversiones.

    Educación:
    Plataformas personalizadas de aprendizaje (IA detecta fortalezas y debilidades del alumno).

    Corrección automática de exámenes y tareas.

    Agricultura:
    Monitoreo inteligente de cultivos y uso eficiente del agua.

    Predicción de plagas y condiciones del clima.

    4. Conclusión

    La Inteligencia Artificial ha dejado de ser una promesa futurista para convertirse en una herramienta poderosa que transforma tanto nuestra vida diaria como los procesos tecnológicos a gran escala. Sus aplicaciones son cada vez más amplias, accesibles y sofisticadas, y su uso ético y responsable marcará el camino hacia un desarrollo más eficiente, personalizado y sostenible en todos los ámbitos de la sociedad`
        },

        {
        id: 8,
        titulo: "Laptop en jornadas largas",
        fecha: "January 10, 2026",
        img: require("../imagenes/blog8.jpg"),
        contenido: `
        Cuando una laptop se utiliza entre 6 y 10 horas diarias, no cualquier configuración ofrece un desempeño estable. Más allá de la marca, hay componentes clave que determinan si el equipo se mantiene fluido durante toda la jornada o empieza a fallar después de unas horas de uso continuo.

        En este artículo analizamos qué especificaciones realmente importan para jornadas largas y cómo elegir un equipo que responda de forma consistente.


        Rendimiento sostenido
        Para trabajar varias horas seguidas, el rendimiento depende de un equilibrio entre procesador, memoria y almacenamiento.

        Recomendaciones concretas:

        Procesador:
        Uso oficina/estudio: Intel Core i5 o Ryzen 5 (6ª generación en adelante)
        Multitarea más pesada: Core i7 o Ryzen 7
        Memoria RAM:
        Mínimo funcional: 8 GB
        Recomendado para jornadas largas: 16 GB
        Menos de 8 GB provoca lentitud al abrir varias apps simultáneas
        Almacenamiento:
        SSD obligatorio
        Capacidad ideal: 256 GB o 512 GB
        Evitar discos duros mecánicos (HDD) para uso intensivo
        Con estas especificaciones, el sistema se mantiene estable incluso con navegador, Office, videollamadas y software abierto al mismo tiempo.


        Portabilidad y comodidad de uso
        Trabajar muchas horas también exige comodidad física.

        Aspectos técnicos a considerar:

        Peso ideal: entre 1.3 y 1.8 kg
        Pantalla:
        Tamaño recomendado: 13.3” a 15.6”
        Resolución mínima: Full HD (1920x1080)
        Teclado:
        Recorrido medio (1.5 mm aprox.) para escritura prolongada
        Conectividad:
        Al menos 2 USB-A y 1 USB-C para periféricos
        Una laptop bien diseñada reduce cansancio en sesiones prolongadas.


        Actualización y mantenimiento
        Para jornadas largas, la posibilidad de actualización es clave para alargar la vida útil del equipo.

        Qué revisar antes de comprar:

        RAM ampliable (idealmente hasta 16 o 32 GB)
        SSD reemplazable (formato M.2 o SATA)
        Sistema operativo limpio y actualizado
        Mantenimiento recomendado:

        Limpieza interna cada 6–12 meses
        Revisión de temperatura para evitar “throttling”
        Eliminación de software innecesario
        Un equipo bien mantenido puede rendir correctamente durante 3 a 5 años de uso continuo.


        Precio y aprovechamiento real
        Para jornadas largas, no es necesario irse al equipo más caro, pero sí evitar configuraciones básicas.

        Rangos recomendados (mercado real):

        Uso oficina/estudio: gama media equilibrada
        Multitarea y trabajo pesado: gama media-alta
        Evitar equipos de entrada con 4 GB de RAM o HDD
        El mejor valor está en equipos con SSD + 16 GB de RAM, donde el costo-beneficio es mayor a largo plazo.


        Consumo energético y batería

        Cuando se trabaja muchas horas, la batería y la eficiencia térmica influyen directamente en la experiencia.

        Parámetros reales:
        Autonomía mínima recomendada: Uso continuo: 5 a 8 horas reales
        Ciclos de batería aceptables: Menos de 500 ciclos para buen rendimiento
        Gestión térmica: Ventilación adecuada evita caída de rendimiento tras varias horas
        Una batería en buen estado permite mantener productividad sin interrupciones constantes.


        Conclusión
        Para jornadas largas, una laptop confiable debe cumplir con requisitos técnicos claros: SSD, mínimo 8 GB de RAM (ideal 16 GB), procesador de gama media en adelante y buena autonomía real.
        Elegir bien desde el inicio y mantener el equipo optimizado garantiza estabilidad, comodidad y rendimiento durante todo el día, sin necesidad de reemplazarlo prematuramente.
        `
        },

        {
        id: 9,
        titulo: "Optimización Windows",
        fecha: "December 10, 2025",
        img: require("../imagenes/blog9.jpg"),
        contenido: `
        Mejora el rendimiento de tu laptop en Windows 11

        • Desactiva efectos visuales innecesarios

        Windows 11 incluye animaciones y transparencias que consumen recursos.

        Ve a Configuración > Sistema > Acerca de > Configuración avanzada del sistema.
        En Rendimiento, selecciona “Ajustar para obtener el mejor rendimiento” o desactiva manualmente los efectos que no necesitas.
        • Deshabilita aplicaciones en segundo plano

        Muchas apps continúan ejecutándose aunque no las uses.

        En Configuración > Aplicaciones > Aplicaciones de inicio, desactiva las que no sean esenciales.
        • Actualiza controladores importantes

        Un controlador desactualizado puede generar lentitud, especialmente en:

        Tarjeta gráfica
        Chipset
        Adaptador de red
        Firmware del SSD
        Portabilidad: Mejor rendimiento sin afectar la batería

        • Usa el modo de energía adecuado

        En laptops reacondicionadas, ajustar el plan de energía mejora la experiencia.

        Ve a Configuración > Sistema > Energía y batería.
        Selecciona “Mejor rendimiento” cuando lo necesites o “Equilibrado” para extender batería.
        • Controla las apps en segundo plano

        Reducir procesos evita consumo innecesario tanto de energía como de recursos.

        
        Actualización: Pequeños ajustes que hacen una gran diferencia

        • Mantén Windows 11 actualizado

        Las actualizaciones corrigen errores, agregan funciones y mejoran la estabilidad.

        • Limpia los archivos temporales

        Ve a Configuración > Sistema > Almacenamiento.
        Activa Sensor de almacenamiento para que Windows limpie automáticamente archivos temporales y residuos.
        • Desinstala programas que no utilizas

        Reduce consumo de RAM y libera almacenamiento.

        
        Precio: Cómo optimizar sin gastar en hardware

        • Usa un antivirus ligero

        Windows Defender es suficiente para la mayoría de los usuarios y consume menos recursos que otras opciones.

        • Desactiva funciones que no necesitas

        Por ejemplo:

        Widgets
        Cortana
        Servicios secundarios de telemetría`
        },

        {
        id: 10,
        titulo: "Intel vs AMD + SSD vs HDD",
        fecha: "March 29, 2025",
        img: require("../imagenes/blog10.jpg"),
        contenido: `
        En el mundo de los procesadores, Intel y AMD han sido los principales competidores, evolucionando con cada generación para ofrecer mejor rendimiento, eficiencia energética y tecnologías avanzadas. Analicemos las diferencias clave entre ambas marcas y su impacto en el rendimiento según cada generación.

        1. Intel vs. AMD: Evolución y Potencia
        Intel: Rendimiento y Consistencia
        Intel es conocido por su estabilidad y eficiencia en aplicaciones de un solo hilo. A lo largo de los años, sus procesadores han evolucionado significativamente:

        Generación 10 (Comet Lake): Mejora en la eficiencia y el rendimiento con más núcleos y frecuencias más altas.
        Generación 11 (Tiger Lake): Introducción de transistores SuperFin para mejorar la eficiencia energética y el rendimiento gráfico.
        Generación 12 (Alder Lake): Arquitectura híbrida con núcleos de alto rendimiento (P-Cores) y eficiencia (E-Cores).
        Generación 13 (Raptor Lake): Incremento de frecuencia y optimización en la eficiencia.
        Ventajas de Intel:

        Mejor rendimiento en tareas de un solo hilo (gaming y productividad ligera).
        Mayor compatibilidad con tecnologías como Thunderbolt y Wi-Fi 6.
        Opciones con gráficos integrados más optimizados.
        AMD: Innovación y Relación Costo-Beneficio
        AMD se ha enfocado en ofrecer procesadores con mayor número de núcleos y mejor eficiencia en tareas multitarea. Su evolución ha sido notable:

        Ryzen 3000 (Zen 2): Introducción de 7 nm, mejor eficiencia y mayor cantidad de núcleos.
        Ryzen 5000 (Zen 3): Mayor IPC (instrucciones por ciclo) y mejor rendimiento en gaming y productividad.
        Ryzen 7000 (Zen 4): Cambio a DDR5 y PCIe 5.0, mejorando la velocidad de transferencia de datos.
        Ventajas de AMD:

        Mayor cantidad de núcleos e hilos, ideal para tareas exigentes (edición, renderizado, multitarea).
        Mejor relación calidad-precio en gama media y alta.
        Compatibilidad con tecnologías de bajo consumo como Smart Access Memory.
        2. SSD vs. HDD: Diferencias Clave en Almacenamiento
        El almacenamiento es un componente fundamental en cualquier dispositivo. Veamos las diferencias entre HDD y SSD.

        HDD (Hard Disk Drive): Almacenamiento Tradicional
        Un disco duro mecánico (HDD) utiliza platos giratorios y cabezales de lectura/escritura para almacenar datos.

        Características:

        Velocidad: Lenta en comparación con SSD (promedio de 80-160 MB/s).
        Capacidad: Disponibles en mayores capacidades a menor costo (hasta 16 TB o más).
        Durabilidad: Sensible a golpes y vibraciones.
        Precio: Más económico por GB.
        Ideal para:

        Almacenamiento masivo de archivos.
        Servidores de copias de seguridad.
        SSD (Solid State Drive): Velocidad y Eficiencia
        Un SSD utiliza chips de memoria flash en lugar de partes mecánicas, lo que lo hace mucho más rápido y eficiente.

        Características:

        Velocidad: Hasta 3500 MB/s en modelos NVMe, ideal para tiempos de carga rápidos.
        Durabilidad: Resistente a golpes y vibraciones.
        Eficiencia energética: Consume menos energía que los HDD.
        Precio: Más costoso por GB, pero en constante reducción.
        Ideal para:

        Sistemas operativos y aplicaciones.
        Gaming y edición de video.
        Trabajo con grandes volúmenes de datos.
        Conclusión
        Intel y AMD han desarrollado procesadores con enfoques diferentes: Intel destaca en gaming y productividad ligera, mientras que AMD ofrece mejor rendimiento en multitarea y costo-beneficio. Por otro lado, los SSD han revolucionado el almacenamiento con su velocidad y eficiencia, mientras que los HDD siguen siendo una opción válida para almacenamiento masivo. La elección ideal depende de las necesidades específicas del usuario`
        },

        {
        id: 11,
        titulo: "Equipos según perfil",
        fecha: "November 17, 2023",
        img: require("../imagenes/blog11.jpg"),
        contenido: `
        En el siempre cambiante paisaje tecnológico, la elección del equipo adecuado es esencial para optimizar la productividad y satisfacer las necesidades específicas de cada usuario. Desde estudiantes de educación básica hasta profesionales especializados, examinemos de cerca las especificaciones técnicas ideales para cada categoría.


        1. Estudiantes de Educación Básica: Fundamentos para el Futuro

        • Para los jóvenes aprendices, una computadora con especificaciones equilibradas es esencial. Un procesador eficiente, suficiente memoria RAM y almacenamiento adecuado para documentos y proyectos escolares son aspectos cruciales. Una tarjeta gráfica modesta puede ser útil para tareas multimedia, mientras que la portabilidad podría ser una consideración adicional.
        • Procesador: Intel Core i3 o equivalente AMD.
        • Memoria RAM: 8 GB para multitarea eficiente.
        • Almacenamiento: SSD de al menos 256 GB para tiempos de carga rápidos.
        • Tarjeta Gráfica: Integrada para tareas multimedia básicas.
        • Portabilidad: Peso ligero y buena duración de la batería para facilitar el transporte.



        2. Estudiantes Universitarios: Potencia en Movimiento

        • A medida que avanzamos en la educación, las demandas tecnológicas también crecen. Para estudiantes universitarios, un equipo con mayor capacidad de procesamiento, almacenamiento expansivo y una tarjeta gráfica capaz de manejar aplicaciones más exigentes es esencial. La portabilidad sigue siendo importante, especialmente para aquellos que necesitan llevar sus dispositivos a clases o trabajar en proyectos colaborativos.
        • Procesador: Intel Core i5 o AMD Ryzen 5 para rendimiento multitarea.
        • Memoria RAM: 16 GB para manejar aplicaciones académicas y proyectos.
        • Almacenamiento: SSD de 512 GB o superior.
        • Tarjeta Gráfica: Dedicada de gama media para edición de documentos gráficos.
        • Portabilidad: Laptop delgada y liviana con buena autonomía de batería.


        3. Profesionales del Diseño y Arquitectura: Herramientas para la Creatividad

        • El diseño y la arquitectura requieren equipos capaces de manejar aplicaciones exigentes. Una tarjeta gráfica de alta gama, un procesador potente y una amplia cantidad de RAM son imprescindibles. El almacenamiento SSD garantiza tiempos de carga rápidos para grandes proyectos, mientras que una pantalla de alta resolución es crucial para la precisión en el diseño.
        • Procesador: Intel Core i7 o AMD Ryzen 7 para procesamiento intensivo.
        • Memoria RAM: 32 GB o más para manipulación de archivos grandes.
        • Almacenamiento: SSD de 1 TB o superior para fluidez en el diseño.
        • Tarjeta Gráfica: NVIDIA Quadro o AMD Radeon Pro para renderización de alta calidad.
        • Pantalla: Pantalla de alta resolución y reproducción de colores precisa.


        4. Modelado 3D y Animación: Potencia en Movimiento Constante

        • Profesionales en campos como modelado 3D y animación necesitan equipos robustos. Un procesador de última generación, una tarjeta gráfica profesional y una gran cantidad de RAM permiten una experiencia fluida y eficiente. El almacenamiento rápido y amplio espacio son vitales para manejar archivos voluminosos asociados con estas disciplinas creativas.
        • Procesador: Intel Core i9 o AMD Ryzen 9 para rendimiento extremo.
        • Memoria RAM: 64 GB para manejar proyectos complejos.
        • Almacenamiento: SSD NVMe de 2 TB para acceso rápido a grandes conjuntos de datos.
        • Tarjeta Gráfica: NVIDIA GeForce RTX o Quadro para renderización 3D.
        • Pantalla: Monitor de alta resolución y frecuencia de actualización.


        5. Impresión 3D: Precisión y Conectividad Especializada

        • Para aquellos inmersos en la impresión 3D, la potencia de procesamiento y una tarjeta gráfica capaz son esenciales. Además, la conectividad con impresoras 3D y la posibilidad de manejar software de diseño específico son consideraciones clave.
        • Procesador: Intel Xeon o AMD Threadripper para manejar tareas intensivas.
        • Memoria RAM: 64 GB o más para procesamiento sin problemas.
        • Almacenamiento: SSD de alta capacidad y HDD adicional para almacenamiento masivo.
        • Tarjeta Gráfica: NVIDIA Quadro o AMD Radeon Pro para precisión gráfica.
        • Conectividad: Puertos USB y compatibilidad con software de diseño 3D.



        6. Oficinistas: Eficiencia en el Mundo Empresarial

        • Los profesionales de oficina necesitan equipos confiables y eficientes. Un procesador de gama media, suficiente RAM para manejar multitareas y un almacenamiento sólido son cruciales. Además, la conectividad para videoconferencias y la duración de la batería pueden ser aspectos importantes para aquellos en movimiento.
        • Procesador: Intel Core i5 o AMD Ryzen 5 para tareas empresariales.
        • Memoria RAM: 16 GB para multitarea en entornos de oficina.
        • Almacenamiento: SSD de 512 GB para arranque rápido y acceso a archivos.
        • Tarjeta Gráfica: Integrada es suficiente para tareas de oficina.
        • Conectividad: Puertos USB, HDMI y webcam para videoconferencias.

        Conclusión

        La tecnología se adapta a cada fase educativa y profesional. Al comprender las necesidades específicas, podemos personalizar las especificaciones técnicas para garantizar que cada usuario tenga la herramienta perfecta para su viaje. ¡Descubre el poder de la tecnología diseñada para ti y lleva tu productividad a nuevas alturas!`
    },

    {
      id: 12,
      titulo: "Economía Circular",
      fecha: "December 1, 2023",
      img: require("../imagenes/blog12.jpg"),
      contenido: `
      Bienvenidos a nuestro espacio dedicado a explorar la intersección entre la economía circular, la sostenibilidad ambiental y la adopción de productos reacondicionados. En un mundo cada vez más consciente de la necesidad de cuidar nuestro planeta, la economía circular emerge como un modelo clave, y los productos reacondicionados se convierten en héroes silenciosos de esta revolución verde.


        1. Economía Circular: Redefiniendo la Forma en que Consumimos

        La economía circular es un enfoque transformador que desafía el modelo tradicional de "usar y desechar". En lugar de seguir un camino lineal de producción, consumo y eliminación, la economía circular propone un ciclo continuo donde los productos son reutilizados, reparados y reciclados. Este paradigma beneficia tanto a las empresas como al medio ambiente.


        2. Productos Reacondicionados: Renaciendo con Propósito

        En este escenario, los productos reacondicionados ocupan un lugar central. Estos dispositivos, que han sido restaurados y sometidos a rigurosas pruebas de calidad, ofrecen una alternativa inteligente a la compra de nuevos. Al dar una segunda vida a productos electrónicos, contribuimos directamente a reducir la demanda de recursos naturales y la generación de residuos.


        3. Reducción de Residuos Electrónicos: Un Impacto Positivo en el Medio Ambiente

        La adopción de productos reacondicionados se traduce en una disminución significativa de residuos electrónicos. Al extender la vida útil de dispositivos electrónicos, reducimos la cantidad de equipos desechados y, por ende, minimizamos el impacto ambiental asociado con la extracción de recursos y la producción de nuevos dispositivos.


        4. Sostenibilidad Financiera y Ambiental: Una Combinación Ganadora

        Optar por productos reacondicionados no solo es amigable con el medio ambiente, sino que también es una elección financiera inteligente. Al obtener dispositivos de alta calidad a precios más bajos, los consumidores pueden disfrutar de tecnología de vanguardia sin comprometer sus presupuestos.


        5. Un Compromiso Colectivo: El Rol de los Consumidores y Empresas

        La transición hacia un modelo económico circular y sostenible es un esfuerzo colectivo. Los consumidores y las empresas desempeñan roles fundamentales al elegir y ofrecer productos reacondicionados, respectivamente. Esta colaboración contribuye a la creación de un sistema más equitativo, donde la responsabilidad ambiental se comparte entre todos los actores.


        Conclusión

        En conclusión, la relación entre la economía circular, los productos reacondicionados y la sostenibilidad ambiental es un camino hacia un futuro más brillante y equilibrado. Al adoptar una mentalidad de "usar, reparar, reutilizar", estamos construyendo un círculo virtuoso que beneficia tanto a nuestra economía como a nuestro preciado planeta. ¡Únete a nosotros en este viaje hacia un mundo más sostenible, donde cada elección cuenta!
`
    },

    {
      id: 13,
      titulo: "Computadoras reacondicionadas",
      fecha: "December 16, 2023",
      img: require("../imagenes/blog13.jpg"),
      contenido: `
      Bienvenidos a nuestro blog

        Donde exploraremos el fascinante mundo de las computadoras reacondicionadas. En un mercado saturado de opciones y constantes avances tecnológicos, las computadoras de escritorio y laptops reacondicionadas emergen como una alternativa inteligente y accesible para aquellos que buscan rendimiento sin sacrificar el bolsillo.


        1. Desempeño sin Compromisos: Procesadores Potentes y Memoria Generosa

        Las computadoras reacondicionadas no se quedan atrás en términos de potencia. Equipadas con procesadores de última generación y una memoria RAM generosa, estas máquinas ofrecen un rendimiento excepcional para tareas cotidianas, multimedia y hasta para juegos.


        2. Fiabilidad Probada: Rigurosas Pruebas de Calidad

        A menudo, las computadoras reacondicionadas han pasado por rigurosas pruebas de calidad para asegurar su funcionamiento óptimo. Estos procesos incluyen la revisión y reemplazo de componentes defectuosos, garantizando que recibas un producto fiable y listo para el uso diario.


        3. Actualizaciones Posibles: Adaptables a tus Necesidades Cambiantes

        Una de las grandes ventajas de las computadoras reacondicionadas es su capacidad para ser actualizadas. ¿Necesitas más almacenamiento o una tarjeta gráfica más potente? Con estas máquinas, puedes realizar mejoras según tus necesidades, ofreciéndote flexibilidad a largo plazo.


        4. Eco-Amigables: Contribuye al Reciclaje y la Sostenibilidad

        Optar por una computadora reacondicionada también es una elección amigable con el medio ambiente. Al darle una segunda vida a estos dispositivos, contribuyes a reducir la generación de residuos electrónicos y promueves prácticas más sostenibles en la industria tecnológica.


        5. Ahorro Significativo: Rendimiento Premium sin Romper el Bolsillo

        Una de las mayores atracciones de las computadoras reacondicionadas es su precio. Obtén un rendimiento de primera categoría a una fracción del costo de un dispositivo nuevo. Esto significa que puedes acceder a la última tecnología sin sacrificar tu presupuesto.


        Conclusión

        En resumen, las computadoras de escritorio y laptops reacondicionadas son una opción inteligente y económicamente viable para aquellos que buscan un rendimiento excepcional sin gastar una fortuna. Al apostar por estas máquinas, no solo disfrutas de las últimas características tecnológicas, sino que también contribuyes a la sostenibilidad del planeta. ¡Descubre el poder a un precio increíble y haz que tu próxima computadora sea una experiencia totalmente satisfactoria!`
    }
  ];

  return (
    <div className="blog">

      {/* 🔥 GRID */}
      <div className="blog-grid">
        {blogs.map((blog) => (
          <motion.div
            key={blog.id}
            className="blog-card"
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelected(blog)}
          >
            <img src={blog.img} alt="" />
            <div className="blog-info">
              <h3>{blog.titulo}</h3>
              <p>{blog.fecha}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 🔥 MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="blog-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
  className="blog-content"
  initial={{ scale: 0.8 }}
  animate={{ scale: 1 }}
  onClick={(e) => e.stopPropagation()}
>
  <div className="blog-layout">

    {/* 🖼 IZQUIERDA - IMAGEN */}
    <div className="blog-left">
      <img src={selected.img} alt="" />
    </div>

    {/* 📄 DERECHA - TEXTO */}
    <div className="blog-right">

      <h2>{selected.titulo}</h2>
      <span>{selected.fecha}</span>

      <div className="blog-scroll">
        <p style={{ whiteSpace: "pre-line" }}>
          {selected.contenido}
        </p>
      </div>

      <button onClick={() => setSelected(null)}>
        Cerrar
      </button>

    </div>

  </div>
</motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}