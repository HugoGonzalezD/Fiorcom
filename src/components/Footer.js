import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";

import logo from "../imagenes/logo.png";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* 🔹 LOGO + REDES */}
        <motion.div 
          className="footer-col"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <Link to="/" className="footer-logo">
            <img src={logo} alt="logo" />
          </Link>

          <div className="socials">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="https://wa.me/522226987608" target="_blank" rel="noreferrer">
              <FaWhatsapp />
            </a>
          </div>
        </motion.div>

        {/* 🔹 INFORMACIÓN */}
        <motion.div 
          className="footer-col"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3>Información</h3>
          <Link to="/">Inicio</Link>
          <Link to="/nosotros">Nuestra Empresa</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contacto">Contactos</Link>
        </motion.div>

        {/* 🔹 LINKS */}
        <motion.div 
          className="footer-col"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3>Links Importantes</h3>

          {/* 🔥 AQUÍ ESTÁ LA SOLUCIÓN */}
          <a 
            href="/CATALOGO.pdf" 
            download="CATALOGO_FIORCOM.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Descarga de Catálogo
          </a>

        </motion.div>

        {/* 🔹 DIRECCIÓN */}
        <motion.div 
          className="footer-col"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3>Dirección Principal</h3>

          <p><strong>Puebla - México</strong></p>

          <a href="https://www.google.com/maps?q=Calle+2+Sur+5312+Puebla" target="_blank" rel="noreferrer">
            <FiMapPin /> Calle 2 Sur #5312, San Baltazar Campeche
          </a>

          <a href="tel:+522226987608">
            <FiPhone /> (222) 698 7608
          </a>

          <a href="mailto:gfigueroa@fiorcom.com">
            <FiMail /> gfigueroa@fiorcom.com
          </a>

        </motion.div>

      </div>

      {/* 🔻 COPYRIGHT */}
      <div className="footer-bottom">
        © FIORCOM. Todos los derechos reservados - Desarrollado por Codework Houston
      </div>

    </footer>
  );
}