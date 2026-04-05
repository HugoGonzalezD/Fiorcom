import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { FiPhone, FiMail } from "react-icons/fi";

import fondo from "../imagenes/img1.jpg";
import logo from "../imagenes/logo2.png";

export default function Nosotros() {

  const [tab, setTab] = useState("empresa");

useEffect(() => {
  const reveals = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  });

  reveals.forEach(el => observer.observe(el));

  return () => observer.disconnect();
}, [tab]);

  const contenido = {
    empresa: (
      <div className="empresa-wrapper">

      
        <section className="section-box reveal">
          <div className="content-grid">

            <img src={logo} alt="logo" />

            <div>
              <h2>Fiorcom México</h2>

              <p>
                Somos una empresa con una estructura sólida fundada en 1999. Los casi 25 años de experiencia de Fiorcom se han enfocado en el reacondicionamiento (refurbished) de equipos de cómputo de marca: Dell, HP, Lenovo, Apple, entre otros. La misión de Fiorcom siempre se ha caracterizado por dar una segunda oportunidad a los equipos antes de ser descartados del mercado. Al ser una empresa comprometida con la economía circular, Fiorcom contribuye con el ambiente reduciendo el impacto negativo en la fabricación de nuevos productos y en su lugar promover la reutilización de artículos refurbished que no dejan de tener la función y eficiencia original del mismo.
              </p>

              <p>
                A lo largo de su trayectoria la empresa Fiorcom se ha encargado de distribuir desde la ciudad de Puebla a nivel nacional y desde Houston, USA, hacia diferentes países en América Latina. Así como clientes que comercializan en África.
              </p>

            </div>

          </div>
        </section>

      
        <section className="section-box reveal">

          <div className="info-horizontal">

            <div className="card-info">
              <h3>Confiabilidad</h3>
              <p>
                La trazabilidad que Fiorcom tiene con el producto, va desde la selección y recolección de los equipos, el reacondicionamiento que implica una amplia variedad de lineamientos supervisados que garanticen la protección del consumidor. El testeo del equipo es un paso muy importante para demostrar en las propias manos de los colaboradores que el equipo está funcionando correctamente y finalmente la venta de este.
              </p>
            </div>

            <div className="card-info">
              <h3>Calidad y Garantía</h3>
              <p>
                La entrega del equipo al comprador pudiera parecer el último paso que tiene Fiorcom en relación al producto, pero siempre se le da la opción al consumidor de poder probarlo él mismo para comprobar su efectividad, además de que Fiorcom ofrece al público general 12 meses de garantía en sus equipos.
              </p>
            </div>

            <div className="card-info">
              <h3>Beneficios</h3>
              <p>
                Empezando con que la adquisición de estos puede ahorrar desde 40% hasta 70% del valor de un producto nuevo, sin dejar de lado el funcionamiento y la eficiencia técnica del equipo. Al adquirir equipos refurbished se alarga el tiempo de vida útil al producto, reduciendo la contaminación y generando menos basura, ayudando al medio ambiente con su compra.
              </p>
            </div>

          </div>

        </section>

     
        <section className="section-box reveal">

          <h2 className="titulo-center">Nuestras Sucursales</h2>

          <div className="sucursales-grid">

            <div className="sucursal-card pro">
              <h3>Puebla - México</h3>

              <a href="https://www.google.com/maps/place/Fiorcom+Mexico/@19.0220716,-98.2098145,20.92z/data=!4m15!1m8!3m7!1s0x85cfc0ba0da31ea1:0xe590c1b6f6c04340!2sC.+2+Sur+5312,+San+Baltazar+Campeche,+72550+Heroica+Puebla+de+Zaragoza,+Pue.!3b1!8m2!3d19.0219822!4d-98.2097782!16s%2Fg%2F11kqdd91p2!3m5!1s0x85cfc74db517aaab:0xae825545320cc8b2!8m2!3d19.0220242!4d-98.2097746!16s%2Fg%2F11pdmr5j_p?entry=ttu&g_ep=EgoyMDI2MDQwMS4wIKXMDSoASAFQAw%3D%3D" target="_blank">
                <HiOutlineLocationMarker />
                Calle 2 Sur #5312, San Baltazar Campeche, Puebla
              </a>

              <a href="tel:+522226987608">
                <FiPhone />
                (222) 698 7608
              </a>

              <a href="mailto:gfigueroa@fiorcom.com">
                <FiMail />
                gfigueroa@fiorcom.com
              </a>
            </div>

            {/* Houston */}
            <div className="sucursal-card pro">
              <h3>Houston - Texas</h3>

              <a href="https://www.google.com/maps/place/Fiorcom/@29.8194295,-95.6682545,20z/data=!4m15!1m8!3m7!1s0x8640d9bd67a7103d:0x9d0a9dcfd25609c!2s3527+Longhorn+Dr,+Houston,+TX+77084,+EE.+UU.!3b1!8m2!3d29.819639!4d-95.667342!16s%2Fg%2F11xff3jzmg!3m5!1s0x8640d9bd679aaaab:0xc6453e9ae4ed0ff9!8m2!3d29.8195783!4d-95.6673648!16s%2Fg%2F11srgkbv9q?entry=ttu&g_ep=EgoyMDI2MDQwMS4wIKXMDSoASAFQAw%3D%3D" target="_blank">
                <HiOutlineLocationMarker />
                3527 Longhorn Dr, Houston, TX 77084
              </a>

              <a href="tel:+12817174552">
                <FiPhone />
                (281) 717-4552
              </a>

              <a href="mailto:gfigueroa@fiorcom.com">
                <FiMail />
                gfigueroa@fiorcom.com
              </a>
            </div>

          </div>

        </section>

      </div>
    ),

        ventas: (
        <div className="empresa-wrapper">

           
            <section className="section-box reveal">
            <div className="content-grid">

                <img src={logo} alt="logo" />

                <div>
                <h2>Ventas al Mayoreo</h2>

                <p>
                    En nuestro compromiso por brindar soluciones accesibles y sostenibles, nos complace ofrecer la venta al mayoreo de equipos de cómputo reacondicionados. Estos dispositivos reacondicionados representan una alternativa rentable y respetuosa con el medio ambiente, permitiéndote obtener equipos de calidad a precios atractivos.
                </p>

                </div>

            </div>
            </section>

         
            <section className="section-box reveal">

            <h2 className="titulo-center">
                Ventajas de comprar equipos de cómputo reacondicionados al mayoreo con nosotros:
            </h2>

            <div className="info-horizontal">

                <div className="card-info">
                <h3>Ahorro Económico Significativo</h3>
                <p>
                    Al optar por equipos reacondicionados al mayoreo, puedes beneficiarte de precios significativamente más bajos en comparación con los dispositivos nuevos. Esto te permite maximizar tu presupuesto y obtener más valor por tu inversión.
                </p>
                </div>

                <div className="card-info">
                <h3>Compromiso con la Sostenibilidad</h3>
                <p>
                    Al elegir equipos reacondicionados, contribuyes a reducir la cantidad de residuos electrónicos y a minimizar el impacto ambiental. Es una opción responsable que respalda la economía circular y promueve la conservación de recursos.
                </p>
                </div>

                <div className="card-info">
                <h3>Amplia Variedad de Productos</h3>
                <p>
                    Disponemos de una amplia gama de equipos reacondicionados, que incluyen computadoras de escritorio, laptops y otros dispositivos y componentes. Esta variedad te brinda opciones flexibles para satisfacer las necesidades específicas de tu negocio u organización.
                </p>
                </div>

            </div>

            </section>

          
            <section className="section-box reveal">

            <div className="info-horizontal">

                <div className="card-info">
                <h3>Garantía de Calidad</h3>
                <p>
                    Aseguramos que todos nuestros equipos reacondicionados cumplen con rigurosos estándares de calidad. Cada dispositivo ha sido inspeccionado, reparado y probado para garantizar su rendimiento y confiabilidad.
                </p>
                </div>

                <div className="card-info">
                <h3>Asesoramiento Profesional</h3>
                <p>
                    Nuestro equipo de expertos está disponible para proporcionarte asesoramiento profesional y ayudarte a seleccionar los equipos reacondicionados que mejor se adapten a tus requisitos y presupuesto.
                </p>
                </div>

                <div className="card-info">
                <h3>Compromiso a Largo Plazo</h3>
                <p>
                    Estamos comprometidos a construir relaciones a largo plazo contigo. Ofrecemos soporte postventa sólido para garantizar tu satisfacción continua y abordar cualquier pregunta o inquietud que puedas tener.
                </p>
                </div>

            </div>

            <p className="texto-final">
                Si estás interesado en adquirir equipos de cómputo reacondicionados al mayoreo, no dudes en contactarnos. Estamos aquí para ofrecerte soluciones accesibles, sostenibles y confiables en el mundo de la tecnología informática.
            </p>

            </section>

        </div>
        ),

   garantia: (
  <div className="empresa-wrapper">

  
    <section className="section-box reveal">
      <div className="content-grid">

        <img src={logo} alt="logo" />

        <div>
          <h2>Garantía de Equipos</h2>

          <p>
            <strong>Póliza de Garantía - FIORCOM DE MÉXICO S.A. DE C.V.</strong>
          </p>

          <p>
            La garantía es válida en todos los países donde este producto sea distribuido por FIORCOM DE MÉXICO S.A. DE C.V. o por un distribuidor asignado por el mismo, y está sujeta a las disposiciones legales de cada país.
          </p>

        </div>

      </div>
    </section>

  
    <section className="section-box reveal">

      <h2 className="titulo-center">Cobertura de Garantía</h2>

      <div className="info-garantia">

        <div className="card-info">
          <p>1. La garantía tiene una duración de 12 Meses a partir de la entrega del producto.</p>
        </div>

        <div className="card-info">
          <p>2. Se garantiza la conformidad del producto de acuerdo al uso para el cual está destinado.</p>
        </div>

        <div className="card-info">
          <p>3. Dentro del periodo de garantía, se subsanarán sin cargo alguno los defectos de funcionamiento del aparato debido a su fabricación. Esto incluye reparación, sustitución de piezas o facilitación de un equipo con características similares.</p>
        </div>

        <div className="card-info">
          <p>4. La reparación extiende el plazo indicado, iniciando desde la entrega al servicio técnico hasta la devolución al consumidor.</p>
        </div>

      </div>

    </section>

 
    <section className="section-box reveal">

      <h2 className="titulo-center">Nulidad de Garantía</h2>

      <div className="info-garantia">

        <div className="card-info">
          <p>1. Mal uso del equipo.</p>
        </div>

        <div className="card-info">
          <p>2. Manipulación indebida por personas no autorizadas.</p>
        </div>

        <div className="card-info">
          <p>3. Deterioro del equipo por agentes externos como agua o químicos.</p>
        </div>

        <div className="card-info">
          <p>4. Mantenimiento inadecuado o falta de limpieza.</p>
        </div>

        <div className="card-info">
          <p>5. Uso de repuestos no originales.</p>
        </div>

        <div className="card-info">
          <p>6. Problemas eléctricos o voltaje incorrecto.</p>
        </div>

        <div className="card-info">
          <p>7. Daños por mal transporte o almacenamiento.</p>
        </div>

      </div>

    </section>

  </div>
),
  };
     console.log("TAB ACTUAL:", tab);
  return (
    <div className="nosotros">

      <div className="hero-nosotros" style={{ backgroundImage: `url(${fondo})` }}>
        <div className="hero-overlay">
          <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            Nosotros
          </motion.h1>
        </div>
      </div>

      <div className="tabs-container">

        <div className="tabs">
          {[
            { id: "empresa", label: "Nuestra Empresa" },
            { id: "ventas", label: "Ventas al Mayor" },
            { id: "garantia", label: "Garantía de Equipos" }
          ].map(item => (
            <button
  key={item.id}
  className={tab === item.id ? "active" : ""}
  onClick={() => {
    console.log("CLICK:", item.id);
    setTab(item.id);
  }}
>
  {item.label}
</button>
          ))}
        </div>

       <motion.div
        key={tab}
        className="tab-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        >
        {contenido[tab] ? contenido[tab] : contenido["empresa"]}
        </motion.div>

      </div>

    </div>
  );
}