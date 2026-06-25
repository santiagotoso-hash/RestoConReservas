import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import MisReservas from "./views/MisReservas";
import Home from "./views/Home";
import NavBar from "./components/NavBar";
import LoginUsuario from "./views/LoginUsuario";
import Register from "./views/Register";
import ReservaDeMesas from "./views/ReservaDeMesas";
import Fotos from "./views/Fotos";
import Contacto from "./views/Contacto";

function App() {
  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("isLogged");
    setIsLogged(saved === "true");
  }, []);

  const login = () => {
    localStorage.setItem("isLogged", "true");
    setIsLogged(true);
  };

  const logout = () => {
    localStorage.removeItem("isLogged");
    localStorage.removeItem("user");
    localStorage.removeItem("reservas");

    setIsLogged(false);
  };

  return (
    <>
      <NavBar isLogged={isLogged} logout={logout} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/fotos" element={<Fotos />} />

        <Route path="/login" element={<LoginUsuario login={login} />} />

        <Route path="/Contacto" element={<Contacto />} />

        <Route
          path="/reservas"
          element={isLogged ? <MisReservas /> : <LoginUsuario login={login} />}
        />

        <Route
          path="/reservademesas"
          element={
            isLogged ? <ReservaDeMesas /> : <LoginUsuario login={login} />
          }
        />

        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}

export default App;
