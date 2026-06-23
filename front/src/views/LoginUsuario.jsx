import styles from "./LoginUsuario.module.css";
import { useState } from "react";
import { validate } from "../helpers/validate";
import axios from "axios";

const Login = () => {
  const [userData, setUserData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "Email is requiered",
    password: "Password is requiered",
  });
  console.log(errors);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    const updateUserData = {
      ...userData,
      [name]: value,
    };

    setUserData(updateUserData);

    const errors = validate(updateUserData);
    setErrors(errors);
  };

  const [serverError, setServerError] = useState("");

  //la peticion al backend
  const handleOnSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3100/users/login",
        userData,
      );

      alert(`Bienvenido ${response.data.user.username}`);

      console.log(response.data);

      setServerError("");
    } catch (error) {
      setServerError(error.response.data.message);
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
        <label>PASSWORD: </label>
        <input
          type="password"
          value={userData.password}
          name="password"
          placeholder="Ingrese la contraseña"
          onChange={handleInputChange}
        />
        {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
      </div>

      {serverError && <p style={{ color: "red" }}>{serverError}</p>}
      <button type="submit">SUBMIT</button>
    </form>
  );
};

export default Login;
