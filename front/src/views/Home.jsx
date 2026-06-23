import styles from "./home.module.css";
import Destaques from "../mocks/Destaques.jsx";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

// import Register from "./Register";

const Home = () => {
  const navigate = useNavigate();

  const [userData, SetUserData] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    SetUserData({
      ...userData,
      [name]: value,
    });
  };

  const handleOnSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3100/users/login",
        userData,
      );
      localStorage.setItem("isLogged", "true");
      localStorage.setItem("user", JSON.stringify(response.data.user));
      console.log(response.data);
      Swal.fire({
        icon: "success",
        title: "¡Bienvenido!",
        text: `Hola ${response.data.user.username}`,
        confirmButtonText: "Continuar",
      }).then(() => {
        navigate("/reservas");
      });
    } catch {
      Swal.fire({
        icon: "error",
        title: "Acceso denegado",
        text: "Usuario o contraseña incorrectos",
      });
    }
  };

  const [destaques] = useState(Destaques);

  return (
    <div className={styles.homeConteiner}>
      <div className={styles.destaquelogin}>
        <form className={styles.cardLogin} onSubmit={handleOnSubmit}>
          <h2>Login</h2>

          <label>
            Email
            <input
              type="text"
              name="email"
              value={userData.email}
              onChange={handleInputChange}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              value={userData.password}
              onChange={handleInputChange}
            />
          </label>

          <div className={styles.botoes}>
            <Link to="/register">
              <button type="button">Registrarse</button>
            </Link>

            <button type="submit">Entrar</button>
          </div>
        </form>
      </div>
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
