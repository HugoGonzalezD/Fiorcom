import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";


import lap1 from "../imagenes/lap1.jpg";
import lap2 from "../imagenes/lap2.jpg";
import lap3 from "../imagenes/lap3.jpg";
import lap4 from "../imagenes/lap4.jpg";
import lap5 from "../imagenes/lap5.jpg";
import lap6 from "../imagenes/lap6.jpg";

import pc1 from "../imagenes/PC1.jpg";
import pc2 from "../imagenes/PC2.jpg";
import pc3 from "../imagenes/PC3.jpg";
import pc4 from "../imagenes/PC4.jpg";
import pc5 from "../imagenes/PC5.jpg";

import tu1 from "../imagenes/TU1.jpg";
import tu2 from "../imagenes/TU2.jpg";
import tu3 from "../imagenes/TU3.jpg";
import tu4 from "../imagenes/TU4.jpg";
import tu5 from "../imagenes/TU5.jpg";

export default function Productos() {

  const [tab, setTab] = useState("todos");
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");

 
  const garantiaTexto = `
Póliza de Garantía - FIORCOM DE MÉXICO S.A. DE C.V.

La garantía es válida en todos los países donde este producto sea distribuido 
por FIORCOM DE MÉXICO S.A. DE C.V. o por un distribuidor asignado por el mismo, 
y está sujeta a las disposiciones legales de cada país.

Cobertura de Garantía:


1. La garantía tiene una duración de 12 Meses a partir de la entrega del producto.
2. Se garantiza la conformidad del producto de acuerdo al uso para el cual está destinado.
3. Dentro del periodo de garantía, se subsanarán sin cargo alguno los defectos de 
funcionamiento del aparato debido a su fabricación. Esto incluye reparación, sustitución
de piezas o facilitación de un equipo con características similares, siempre que la opción
escogida sea factible y no resulte económicamente desproporcionada según nuestro criterio.
Para optar por la reparación, el titular deberá acudir a un servicio técnico autorizado por 
la marca. Otras soluciones deben ser consultadas en el establecimiento expendedor.
4. La reparación extiende el plazo indicado en el punto 1. Esta extensión comenzará desde 
que el consumidor ponga el equipo a disposición del vendedor y concluirá con la entrega del
equipo al consumidor. Por lo tanto, la garantía se extiende por el tiempo que haya durado 
dicha reparación.

Nulidad de Garantía:


La presente garantía no será válida en los siguientes casos:

1. Mal uso del equipo.
2. Manipulación indebida por personas no autorizadas.
3. Deterioro del equipo debido a agentes externos como agua u otros productos 
químicos nocivos, obstructivos o corrosivos.
4. Mantenimiento inadecuado o falta de limpieza.
5. Uso de repuestos no originales de la marca.
6. Averías o falta de funcionamiento producidas por voltaje e instalaciones 
eléctricas incorrectas.
7. Fallas derivadas de un mal transporte o mal almacenamiento del equipo por 
parte del usuario.

`;

  
  const laptops = [
    {
      nombre: "DELL Latitude 3480",
      precio: "$5,265.00",
      modelo: "Intel i5 7th",
      condiciones: "Clase A - excelente condiciones",
      descripcion: 'Pantalla 14" | 256GB SSD | 8GB | Windows 10',
      img: lap1
    },
    {
      nombre: "Lenovo Thinkpad T470",
      precio: "$5,980.00",
      modelo: "Intel i7 7th",
      condiciones: "Clase A",
      descripcion: '14" | 250GB SSD | 16GB',
      img: lap2
    },
    {
      nombre: "HP Elitebook 840 G4 Touch",
      precio: "$5,655.00",
      modelo: "i5 7th",
      condiciones: "Clase A",
      descripcion: 'Touch | 256GB + 500HDD | 8GB',
      img: lap3
    },
    {
      nombre: "HP Elitebook 840 G3",
      precio: "$4,485.00",
      modelo: "i5 6th",
      condiciones: "Clase A",
      descripcion: '200GB SSD | 8GB',
      img: lap4
    },
    {
      nombre: "DELL Latitude 5470",
      precio: "$4,680.00",
      modelo: "i5 6th",
      condiciones: "Clase A",
      descripcion: '256GB SSD | 8GB',
      img: lap5
    },
    {
      nombre: "HP Probook 650 G3",
      precio: "$4,810.00",
      modelo: "i5 7th",
      condiciones: "Clase A",
      descripcion: '15.6" | 120GB SSD | 8GB',
      img: lap6
    }
  ];

  const pcs = [
    { nombre: "DELL Optiplex 3040", precio: "$2,015.00", modelo: "Pentium", condiciones: "Clase A", descripcion: "128GB SSD | 8GB", img: pc1 },
    { nombre: "HP Prodesk 600 G4", precio: "$4,550.00", modelo: "i5 8th", condiciones: "Clase A", descripcion: "256GB SSD | 8GB", img: pc2 },
    { nombre: "Lenovo Thinkstation P310", precio: "$4,999.00", modelo: "i5 6th", condiciones: "Clase A", descripcion: "Nvidia Quadro", img: pc3 },
    { nombre: "HP Prodesk 400 G4", precio: "$2,080.00", modelo: "Pentium", condiciones: "Clase A", descripcion: "120GB SSD | 8GB", img: pc4 },
    { nombre: "Mac Mini A1347", precio: "$3,055.00", modelo: "i5", condiciones: "Clase A", descripcion: "128GB SSD | 8GB", img: pc5 }
  ];

  const todo = [
    { nombre: "HP EliteOne 800 G3", precio: "$6,630.00", modelo: "i5 7th", condiciones: "Clase A", descripcion: '23.8"', img: tu1 },
    { nombre: "iMac 2015", precio: "$6,825.00", modelo: "i5", condiciones: "Clase A", descripcion: '21.5"', img: tu2 },
    { nombre: "Dell Optiplex 9030", precio: "$5,330.00", modelo: "i7", condiciones: "Clase A", descripcion: '23.8"', img: tu3 },
    { nombre: "Dell 3030 Touch", precio: "$4,550.00", modelo: "i5", condiciones: "Clase A", descripcion: 'Touch', img: tu4 },
    { nombre: "Lenovo M820Z", precio: "$4,550.00", modelo: "Pentium", condiciones: "Clase A", descripcion: '22"', img: tu5 }
  ];

  const todos = [...laptops, ...pcs, ...todo];

  const data = {
    todos,
    laptops,
    pc: pcs,
    todo,
    monitores: [],
    accesorios: []
  };

  const productosFiltrados = data[tab]?.filter(p =>
    p.nombre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="productos">


      <input
        className="search"
        placeholder="Buscar producto..."
        onChange={(e) => setSearch(e.target.value)}
      />


      <div className="tabs-productos">
        {["todos","laptops","pc","todo","monitores","accesorios"].map(t => (
          <button key={t} onClick={() => setTab(t)}>
            {t.toUpperCase()}
          </button>
        ))}
      </div>


      <div className="productos-grid">
        {tab === "accesorios" ? (
          <div>No hay productos disponibles</div>
        ) : (
          productosFiltrados.map((p, i) => (
            <motion.div key={i} className="producto-card" onClick={() => setSelected(p)}>
              <img src={p.img} alt="" />
              <h3>{p.nombre}</h3>
              <p>{p.precio}</p>
            </motion.div>
          ))
        )}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div className="modal" onClick={() => setSelected(null)}>
            <motion.div className="modal-content pro" onClick={(e)=>e.stopPropagation()}>

              <img src={selected.img} alt="" />

              <div className="modal-info">

                <h2>{selected.nombre}</h2>
                <p className="precio">{selected.precio}</p>

                <p><b>Modelo:</b> {selected.modelo}</p>
                <p><b>Condiciones:</b> {selected.condiciones}</p>
                <p>{selected.descripcion}</p>

  
                <div className="garantia-scroll">
                  <pre>{garantiaTexto}</pre>
                </div>


                <a
                  href={`https://wa.me/521222698760?text=Hola, quiero saber mas informacion, me interesa el ${selected.nombre}`}
                  target="_blank"
                  className="btn-whatsapp"
                >
                  <FaWhatsapp /> Chatea con nosotros
                </a>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}