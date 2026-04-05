import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import { motion } from "framer-motion";
import { useEffect } from "react";

import { FaTruck, FaCreditCard, FaTools, FaShieldAlt } from "react-icons/fa";


import img1 from "../imagenes/img1.jpg";
import img2 from "../imagenes/img2.jpg";
import img3 from "../imagenes/img3.jpg";

import prod1 from "../imagenes/prod1.jpg";
import prod2 from "../imagenes/prod2.jpg";
import prod3 from "../imagenes/prod3.jpg";
import prod4 from "../imagenes/prod4.jpg";

import marca1 from "../imagenes/marca1.png";
import marca2 from "../imagenes/marca2.png";
import marca3 from "../imagenes/marca3.png";
import marca4 from "../imagenes/marca4.png";
import marca5 from "../imagenes/marca5.png";

export default function Home() {


  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    });

    elements.forEach(el => observer.observe(el));
  }, []);

  return (
    <div>

    
      <div className="hero">
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
        >
          {[img1, img2, img3].map((img, i) => (
            <SwiperSlide key={i}>
              <img src={img} alt="" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

 
      <section className="bienvenida reveal">
        <h1>Bienvenido a FIORCOM</h1>
        <p>Soluciones tecnológicas profesionales</p>
      </section>

  
      <section className="beneficios reveal">
        {[
          { icon: <FaTruck />, text: "Envíos a todo México" },
          { icon: <FaCreditCard />, text: "Pagos con tarjeta" },
          { icon: <FaTools />, text: "Reparación profesional" },
          { icon: <FaShieldAlt />, text: "Garantía 12 meses" }
        ].map((item, i) => (
          <motion.div
            key={i}
            className="beneficio"
            whileHover={{ y: -10 }}
          >
            <div className="icon">{item.icon}</div>
            <p>{item.text}</p>
          </motion.div>
        ))}
      </section>

     
      <section className="productos reveal">
        <h2>Productos</h2>

        <div className="grid">
          {[prod1, prod2, prod3, prod4].map((img, i) => (
            <motion.div
              key={i}
              className="card"
              whileHover={{ y: -10 }}
            >
              <div className="imgContainer">
                <img src={img} alt="" />
              </div>
              {/* <h3>Producto {i + 1}</h3> */}
            </motion.div>
          ))}
        </div>
      </section>


<section className="marcas">
  <div className="marcas-track">
    {[marca1, marca2, marca3, marca4, marca5,
      marca1, marca2, marca3, marca4, marca5].map((img, i) => (
      <div className="marca-item" key={i}>
        <img src={img} alt="" />
      </div>
    ))}
  </div>
</section>

    </div>
  );
}