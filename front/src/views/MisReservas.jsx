import { useContext, useState, useEffect } from "react";
import styles from "./MisReservas.module.css";
import { AuthContext } from "../context/AuthContext";
import Reserva from "../components/Reserva/Reserva.jsx";
import axios from "axios";

const MisReservas = () => {
  const [reservas, setReservas] = useState([]);
  const { user } = useContext(AuthContext);
  console.log("Context:", user);

  useEffect(() => {
    if (!user?.id) return;

    const fetchReservas = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3100/reservations/user/${user.id}`,
        );

        const reservasOrdenadas = Array.isArray(res.data)
          ? [...res.data].sort((a, b) => new Date(b.date) - new Date(a.date))
          : [];

        setReservas(reservasOrdenadas);
      } catch (error) {
        console.error(error);
      }
    };

    fetchReservas();
  }, [user]);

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
