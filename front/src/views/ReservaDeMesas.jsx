import { useState } from "react";
import axios from "axios";
import styles from "./ReservaDeMesas.module.css";
import Swal from "sweetalert2";

const Register = () => {
  //CREAR USUARIOS:
  //VALIDAR DATOS
  const [form, setForm] = useState({
    date: "",
    time: "",
    userId: "",
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    const updatedForm = {
      ...form,
      [name]: value,
    };
    setForm(updatedForm);

    const validationErrors = validate(updatedForm);
    setErrors(validationErrors);
  };

  //la peticion al backend
  const crearReserva = async (event) => {
    event.preventDefault();

    // 🔹 1. SACAR USUARIO DEL LOCALSTORAGE
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user?.id) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No hay usuario logueado",
      });
      return;
    }

    // 🔹 2. ARMAR EL OBJETO FINAL (NO usar input userId)
    const formToSend = {
      date: form.date,
      time: form.time,
      // userId: user.id,
    };

    // 🔹 3. VALIDACIÓN
    const validationErrors = validate(formToSend);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
      // 🔹 4. ENVIAR AL BACK
      const response = await axios.post(
        "http://localhost:3100/reservations/schedule",
        formToSend,
      );
      console.log("RESERVA CREADA:", response.data);

      Swal.fire({
        icon: "success",
        title: "Reserva creada",
        text: "Se guardó correctamente",
      });

      // 🔹 5. GUARDAR EN LOCALSTORAGE
      const prev = JSON.parse(localStorage.getItem("reservas")) || [];

      localStorage.setItem(
        "reservas",
        JSON.stringify([...prev, response.data]),
      );
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.message || "Error al crear reserva",
      });
    }
  };

  // VALIDAR QUE LOS CAMPOS ESTEN LLENOS
  const validate = (form) => {
    const errors = {};

    if (!form.date) {
      errors.date = "La fecha es obligatoria";
    }

    if (!form.time) {
      errors.time = "El horario es obligatorio";
    }

    // if (!form.userId) {
    //   errors.userId = "El usuario es obligatorio";
    // }

    return errors;
  };

  return (
    <div className={styles.registerConteiner}>
      <form className={styles.formContainer} onSubmit={crearReserva}>
        <div className={styles.titulo}>
          <h1>
            Ingrese fecha y hora <br />
            de su reserva
          </h1>
        </div>
        <div className={styles.campo}>
          <label htmlFor="username">Fecha de la Reserva</label>
          <div className={styles.inputGroup}>
            <input
              id="date"
              name="date"
              type="date"
              value={form.date}
              onChange={handleInputChange}
            />
            <span className={styles.error}>{errors.date || ""} </span>
          </div>
        </div>
        <div className={styles.campo}>
          <label htmlFor="time">Horario</label>
          <div className={styles.inputGroup}>
            <input
              id="time"
              name="time"
              type="time"
              value={form.time}
              onChange={handleInputChange}
            />
            <span className={styles.error}>{errors.time || ""} </span>
          </div>
        </div>
        {/* <div className={styles.campo}>
          <label htmlFor="userId">Usuario</label>
          <div className={styles.inputGroup}>
            <input
              id="userId"
              name="userId"
              type="string"
              value={form.userId}
              onChange={handleInputChange}
            />
            <span className={styles.error}>{errors.userId || ""} </span>{" "}
          </div>{" "}
        </div> */}

        <div></div>
        <button type="submit" disabled={Object.keys(errors).length > 0}>
          Enviar
        </button>
      </form>
    </div>
  );
};

export default Register;
