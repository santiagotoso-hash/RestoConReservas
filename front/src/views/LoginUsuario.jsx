import styles from "./LoginUsuario.module.css";
import { useState, useContext } from "react";
import { validate } from "../helpers/validate";
import axios from "axios";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [userData, setUserData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "Email is required",
    password: "Password is required",
  });

  const [serverError, setServerError] = useState("");

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    const updateUserData = {
      ...userData,
      [name]: value,
    };

    setUserData(updateUserData);
    setErrors(validate(updateUserData));
  };

  const handleOnSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3100/users/login",
        userData,
      );

      // Guardar usuario
      login(response.data.user);
      console.log("Usuario logueado:", response.data.user);

      setServerError("");

      Swal.fire({
        icon: "success",
        title: "¡Bienvenido!",
        text: `Hola ${response.data.user.username}`,
        confirmButtonText: "Continuar",
      }).then(() => {
        navigate("/reservas");
      });
    } catch (error) {
      console.log("ERROR COMPLETO:", error);
      console.log("response:", error.response);
      console.log("message:", error.message);
      console.log("stack:", error.stack);

      setServerError(
        error.response?.data?.message || "Error al iniciar sesión",
      );

      Swal.fire({
        icon: "error",
        title: "Acceso denegado",
        text:
          error.response?.data?.message || "Usuario o contraseña incorrectos",
      });
    }
  };

  return (
    <form onSubmit={handleOnSubmit} className={styles.formContainer}>
      <h2>LOGIN</h2>

      <div>
        <label>EMAIL:</label>

        <input
          type="text"
          value={userData.email}
          name="email"
          placeholder="Ingrese email"
          onChange={handleInputChange}
        />

        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
      </div>

      <div>
        <label>PASSWORD:</label>

        <input
          type="password"
          value={userData.password}
          name="password"
          placeholder="Ingrese la contraseña"
          autoComplete="current-password"
          onChange={handleInputChange}
        />

        {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
      </div>

      {serverError && <p style={{ color: "red" }}>{serverError}</p>}

      <button type="submit" disabled={Object.keys(errors).length > 0}>
        INGRESAR
      </button>
      {/* BOTÓN REGISTRARSE */}
      <Link to="/register" className={styles.registerLink}>
        Registrarse
      </Link>
    </form>
  );
};

export default Login;
