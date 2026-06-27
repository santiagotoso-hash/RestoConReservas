import { Routes, Route } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import MisReservas from "./views/MisReservas";
import Home from "./views/Home";
import NavBar from "./components/NavBar";
import LoginUsuario from "./views/LoginUsuario";
import Register from "./views/Register";
import ReservaDeMesas from "./views/ReservaDeMesas";
import Fotos from "./views/Fotos";
import Contacto from "./views/Contacto";

function App() {
  const { isLogged } = useContext(AuthContext);
  console.log("APP isLogged:", isLogged);
  
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/fotos" element={<Fotos />} />

        <Route path="/login" element={<LoginUsuario />} />

        <Route path="/Contacto" element={<Contacto />} />

        <Route
          path="/reservas"
          element={isLogged ? <MisReservas /> : <LoginUsuario />}
        />

        <Route
          path="/reservademesas"
          element={isLogged ? <ReservaDeMesas /> : <LoginUsuario />}
        />

        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}

export default App;
