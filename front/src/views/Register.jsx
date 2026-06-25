import { useState } from "react";
import axios from "axios";
import styles from "./Register.module.css";
import Swal from "sweetalert2";

const Register = () => {
  //CREAR USUARIOS:
  //VALIDAR DATOS
  const [form, setForm] = useState({
    username: "",
    email: "",
    birthdate: "",
    nDni: "",
    password: "",
    confirmPassword: "",
    profileImage: "",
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
  const crearUsuario = async (event) => {
    event.preventDefault();

    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      console.log("Datos Enviados", form);

      const response = await axios.post(
        "http://localhost:3100/users/register",
        form,
      );

      console.log(response.data);
      Swal.fire({
        icon: "success",
        title: "Registro completado",
        text: "Tu cuenta fue creada correctamente",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.message || "Error al crear el usuario",
      });
    }
  };

  // VALIDAR QUE LOS CAMPOS ESTEN LLENOS
  const validate = (form) => {
    const errors = {};

    // USERNAME
    if (!form.username.trim()) {
      errors.username = "El usuario es obligatorio";
    } else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(form.username)) {
      errors.username = "El nombre de usuario solo puede contener letras";
    }

    // EMAIL
    if (!form.email.trim()) {
      errors.email = "El email es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = "Ingrese un email válido";
    }

    // FECHA DE NACIMIENTO
    if (!form.birthdate) {
      errors.birthdate = "La fecha es obligatoria";
    }

    // DNI
    if (!form.nDni.trim()) {
      errors.nDni = "El DNI es obligatorio";
    } else if (!/^\d{8}$/.test(form.nDni)) {
      errors.nDni = "El DNI debe contener exactamente 8 números";
    }

    // PASSWORD
    if (!form.password) {
      errors.password = "La contraseña es obligatoria";
    } else if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*[@$!%*#?&._-]).{6,}$/.test(form.password)
    ) {
      errors.password =
        "Debe tener mínimo 6 caracteres, una mayúscula, una minúscula y un carácter especial";
    }

    // CONFIRM PASSWORD
    if (!form.confirmPassword) {
      errors.confirmPassword = "Debe confirmar la contraseña";
    } else if (form.password !== form.confirmPassword) {
      errors.confirmPassword = "Las contraseñas no coinciden";
    }

    return errors;
  };

  return (
    <div className={styles.registerConteiner}>
      {/* FORMULARIO */}
      <form className={styles.formContainer} onSubmit={crearUsuario}>
        <div className={styles.campo}>
          <label htmlFor="username">Nombre de Usuario</label>
          <div className={styles.inputGroup}>
            <input
              id="username"
              name="username"
              type="text"
              value={form.username}
              onChange={handleInputChange}
            />
            <span className={styles.error}>{errors.username || ""} </span>
          </div>
        </div>

        <div className={styles.campo}>
          <label htmlFor="email">Correo electrónico</label>
          <div className={styles.inputGroup}>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleInputChange}
            />
            <span className={styles.error}>{errors.email || ""} </span>
          </div>
        </div>

        <div className={styles.campo}>
          <label htmlFor="birthdate">Fecha de Nacimiento</label>
          <div className={styles.inputGroup}>
            <input
              id="birthdate"
              name="birthdate"
              type="date"
              value={form.birthdate}
              onChange={handleInputChange}
            />
            <span className={styles.error}>{errors.birthdate || ""} </span>{" "}
          </div>{" "}
        </div>

        <div className={styles.campo}>
          <label htmlFor="nDni">Número de Documento</label>
          <div className={styles.inputGroup}>
            <input
              id="nDni"
              name="nDni"
              type="text"
              value={form.nDni}
              onChange={handleInputChange}
            />
            <span className={styles.error}>{errors.nDni || ""} </span>{" "}
          </div>
        </div>

        <div className={styles.campo}>
          <label htmlFor="profileImage">URL de Imagen</label>
          <input
            id="profileImage"
            name="profileImage"
            type="text"
            value={form.profileImage}
            onChange={handleInputChange}
          />
        </div>

        <div className={styles.campo}>
          <label htmlFor="password">Password</label>
          <div className={styles.inputGroup}>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleInputChange}
            />
            <span className={styles.error}>{errors.password || ""} </span>{" "}
          </div>
        </div>

        <div className={styles.campo}>
          <label htmlFor="confirmPassword">Confirma Password</label>
          <div className={styles.inputGroup}>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleInputChange}
            />
            <span className={styles.error}>
              {errors.confirmPassword || ""}{" "}
            </span>{" "}
          </div>
        </div>

        <div></div>
        <button type="submit" disabled={Object.keys(errors).length > 0}>
          Enviar
        </button>
      </form>
    </div>
  );
};

export default Register;
