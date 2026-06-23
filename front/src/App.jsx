import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import MisReservas from "./views/MisReservas";
import Home from "./views/Home";
import NavBar from "./components/NavBar";
import LoginUsuario from "./views/LoginUsuario";
import Register from "./views/Register";
import ReservaDeMesas from "./views/ReservaDeMesas";
import Fotos from "./views/Fotos";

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
    setIsLogged(false);
  };
  return (
    <>
      <NavBar isLogged={isLogged} logout={logout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reservas" element={<MisReservas />} />
        <Route path="/fotos" element={<Fotos />} />
        <Route path="/login" element={<LoginUsuario login={login} />} />
        <Route path="/reservademesas" element={<ReservaDeMesas />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}

export default App;
