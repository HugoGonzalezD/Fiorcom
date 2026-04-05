import { Link } from "react-router-dom";
import { FaHome, FaUsers, FaCogs, FaBox, FaBlog, FaPhone } from "react-icons/fa";
import logo from "../imagenes/logo.png";

export default function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        <img src={logo} alt="logo" />
      </Link>

      <ul>
        <li><Link to="/"><FaHome /> Inicio</Link></li>
        <li><Link to="/nosotros"><FaUsers /> Nosotros</Link></li>
        <li><Link to="/servicios"><FaCogs /> Servicios</Link></li>
        <li><Link to="/productos"><FaBox /> Productos</Link></li>
        <li><Link to="/blog"><FaBlog /> Blog</Link></li>
        <li><Link to="/contacto"><FaPhone /> Contacto</Link></li>
      </ul>

    </nav>
  );
}