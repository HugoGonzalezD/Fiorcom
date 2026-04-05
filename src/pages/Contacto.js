import { motion } from "framer-motion";
import { useState } from "react";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function Contacto() {

  const [active, setActive] = useState(null);

  const faqs = [
    {
      q: "¿Cómo realizo una compra?",
      a: "Una vez que tengas elegido el modelo de computadora que deseas solo te tienes que dirigir al botón CHATEA CON NOSOTROS y escribirnos tus datos junto con el modelo para poder cotizar tu pedido."
    },
    {
      q: "¿Qué garantía tenemos?",
      a: "Todas las computadoras tienen 12 meses de garantía."
    },
    {
      q: "¿Dónde estamos ubicados?",
      a: "Calle 2 Sur #5312, San Baltazar Campeche, Puebla, Puebla."
    },
    {
      q: "¿Qué son los productos reacondicionados?",
      a: "Son productos rehabilitados para un segundo uso, funcionando de excelente manera."
    },
    {
      q: "¿Hacen envíos?",
      a: "Contamos con envíos a toda la república y envíos locales."
    },
    {
      q: "¿Qué beneficios tiene un equipo reacondicionado?",
      a: "Obtienes calidad a mejor precio y ayudas al medio ambiente."
    }
  ];

  return (
    <div className="contacto">

      {/* HERO */}
      <div className="contacto-hero">
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          Contáctanos
        </motion.h1>
        <p>Estamos listos para ayudarte</p>
      </div>

      {/* INFO + MAPA */}
      <section className="contacto-section">

        <div className="contacto-grid">

          {/* INFO */}
          <motion.div
            className="contacto-card"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2>Información</h2>

            <a href="tel:+522226987608">
              <FiPhone /> (222) 698 7608
            </a>

            <a href="mailto:gfigueroa@fiorcom.com">
              <FiMail /> gfigueroa@fiorcom.com
            </a>

            <a href="https://www.google.com/maps?q=Calle+2+Sur+5312+Puebla" target="_blank">
              <FiMapPin />
              C. 2 Sur 5312, San Baltazar Campeche, Puebla
            </a>

          </motion.div>

          {/* MAPA */}
          <motion.div
            className="contacto-mapa"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <iframe
              src="https://www.google.com/maps?q=Calle+2+Sur+5312+Puebla&output=embed"
              loading="lazy"
            ></iframe>
          </motion.div>

        </div>

      </section>

      {/* FAQ */}
      <section className="faq-section">

        <h2>Preguntas Frecuentes</h2>

        <div className="faq-container">
          {faqs.map((item, i) => (
            <motion.div
              key={i}
              className={`faq-item ${active === i ? "active" : ""}`}
              onClick={() => setActive(active === i ? null : i)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="faq-question">
                {item.q}
                <span>{active === i ? "−" : "+"}</span>
              </div>

              <div className="faq-answer">
                {item.a}
              </div>
            </motion.div>
          ))}
        </div>

      </section>

      {/* WHATSAPP */}
      <a href="https://wa.me/522226987608" target="_blank" className="whatsapp">
        <FaWhatsapp />
      </a>

    </div>
  );
}