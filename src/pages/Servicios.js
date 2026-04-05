import { motion } from "framer-motion";
import fondo from "../imagenes/img1.jpg";
import serviciosImg from "../imagenes/servicios.png";

export default function Servicios() {

  const servicios = [
    {
      titulo: "Cambio de Componentes",
      texto: "¿Tu ordenador está quedando rezagado frente a las demandas actuales? Nuestro equipo de expertos en reacondicionamiento te ofrece soluciones personalizadas mediante la sustitución de componentes clave. Desde la actualización de la memoria RAM hasta la instalación de los últimos procesadores, nos aseguramos de que tu equipo esté a la altura de tus necesidades."
    },
    {
      titulo: "Limpieza Profunda",
      texto: "La acumulación de polvo y suciedad puede ser el enemigo silencioso de cualquier dispositivo electrónico. Ofrecemos servicios de limpieza exhaustiva para garantizar que tus equipos funcionen sin problemas. Eliminamos la suciedad interna y externa, optimizando la circulación del aire y previniendo el sobrecalentamiento."
    },
    {
      titulo: "Mantenimiento Preventivo",
      texto: "En lugar de esperar a que surjan problemas, opta por nuestro servicio de mantenimiento preventivo. Nuestros técnicos especializados realizan revisiones periódicas para identificar posibles problemas antes de que se conviertan en obstáculos mayores. Esto prolonga la vida útil de tus equipos y reduce la probabilidad de fallos inesperados."
    }
  ];

  const beneficios = [
    {
      titulo: "Profesionalismo y Experiencia",
      texto: "Contamos con un equipo altamente calificado de profesionales en reacondicionamiento de equipos de cómputo. Con años de experiencia en la industria, estamos comprometidos a ofrecer soluciones confiables y de alta calidad."
    },
    {
      titulo: "Personalización",
      texto: "Reconocemos que cada usuario tiene necesidades específicas. Por ello, personalizamos nuestros servicios para adaptarnos a tus requerimientos exactos. Ya sea que necesites un impulso de rendimiento o una puesta a punto completa, estamos aquí para ayudarte."
    },
    {
      titulo: "Transparencia",
      texto: "Creemos en la transparencia en cada paso del proceso. Antes de realizar cualquier trabajo, te proporcionamos un diagnóstico claro y una estimación de costos. Queremos que te sientas informado y seguro en cada decisión que tomes."
    }
  ];

  return (
    <div className="servicios">

     
      <div className="hero-servicios-premium">

        <div className="hero-bg">
          <img src={serviciosImg} alt="servicios" />
        </div>

        <div className="hero-overlay-premium"></div>

        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Servicios</h1>
        </motion.div>

      </div>

     
      <section className="servicios-section">

        <div className="servicios-header-pro">

          <div className="img-container">
            <img src={serviciosImg} alt="servicios" />
          </div>

          <div className="text-container">
            <h2>Nuestro Servicio</h2>
          </div>

        </div>

        <div className="servicios-grid">
          {servicios.map((item, i) => (
            <motion.div
              key={i}
              className="servicio-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <h3>{item.titulo}</h3>
              <p>{item.texto}</p>
            </motion.div>
          ))}
        </div>

      </section>

     
      <section className="servicios-section">

        <h2 className="titulo-center">¿Por qué elegirnos?</h2>

        <div className="servicios-grid">
          {beneficios.map((item, i) => (
            <motion.div
              key={i}
              className="servicio-card alt"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <h3>{item.titulo}</h3>
              <p>{item.texto}</p>
            </motion.div>
          ))}
        </div>

      </section>

    </div>
  );
}