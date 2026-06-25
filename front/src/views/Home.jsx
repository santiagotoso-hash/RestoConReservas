import styles from "./home.module.css";
import Destaques from "../mocks/Destaques.jsx";
import { useState } from "react";

const Home = () => {
  const [destaques] = useState(Destaques);

  return (
    <div className={styles.homeConteiner}>
      <div className={styles.destaques}>
        {destaques.map((destaque) => (
          <div key={destaque.id} className={styles.card}>
            <img src={destaque.imagen} alt={destaque.nombre} />

            <div>
              <h3>{destaque.nombre}</h3>
              <p>{destaque.descripcion}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
