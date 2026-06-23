import React, { useState } from "react";
import styles from "./fotos.module.css";
import FotosMocksData from "../mocks/fotosMokcs.jsx";

const Fotos = () => {
  const [fotos] = useState(FotosMocksData);

  return (
    <div className={styles.homeConteiner}>
      <div className={styles.title}>
        <h1>Nuestros Platos</h1>
      </div>

      <div className={styles.destaques}>
        {fotos.map((item) => (
          <div key={item.id} className={styles.card}>
            <img src={item.imagen} alt={item.nombre} />

            <div>
              <h3>{item.nombre}</h3>
              <p>{item.descripcion}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Fotos;
