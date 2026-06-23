import styles from "./Reserva.module.css";
import axios from "axios";
import Swal from "sweetalert2";

const Reserva = ({ misReservas }) => {
  const handleCancel = async () => {
    try {
      await axios.put(
        `http://localhost:3100/reservations/cancel/${misReservas.id}`,
      );
      Swal.fire({
        icon: "success",
        title: "Reserva cancelada",
        text: "La reserva fue cancelada correctamente.",
        confirmButtonText: "Aceptar",
      });
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo cancelar la reserva.",
        confirmButtonText: "Aceptar",
      });
    }
  };

  return (
    <div className={styles.CardReservation}>
      <p>{new Date(misReservas.date).toLocaleDateString("es-AR")}</p>
      <p>{misReservas.time}</p>
      <p>{misReservas.status}</p>

      <button
        className={styles.boton}
        disabled={misReservas.status === "cancelled"}
        onClick={handleCancel}
      >
        Cancelar
      </button>
    </div>
  );
};

export default Reserva;
