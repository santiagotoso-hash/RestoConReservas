import { useState, useEffect } from "react";
import styles from "./MisReservas.module.css";
// import misReservasMocks from "../mocks/misReservasMocks.jsx";
import Reserva from "../components/Reserva/Reserva.jsx";
import axios from "axios";

const MisReservas = () => {
  const [reservas, setReservas] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    console.log("Usuario:", user);
    console.log("ID:", user?.id);

    if (!user?.id) return;

    const fetchReservas = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3100/reservations/user/${user.id}`,
        );
        const reservasOrdenadas = res.data.sort(
          (a, b) => new Date(b.date) - new Date(a.date),
        );
        setReservas(reservasOrdenadas);

        localStorage.setItem("reservas", JSON.stringify(res.data));
      } catch (error) {
        console.error(error);
      }
    };

    fetchReservas();
  }, []);

  return (
    <>
      <h1 className={styles.title}>Mis Reservas:</h1>
      <div className={styles.CardConteiner}>
        {reservas.map((reserva) => {
          return <Reserva key={reserva.id} misReservas={reserva} />;
        })}
      </div>
    </>
  );
};

export default MisReservas;
