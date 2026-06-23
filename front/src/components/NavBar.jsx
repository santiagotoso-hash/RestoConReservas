import styles from "./NavBar.module.css";
import logoApp from "../assets/appicon.png";
import zapLogo from "../assets/whatsappLogo.png";
import { Link } from "react-router-dom";

const NavBar = ({ isLogged }) => {
  // const isLogged = localStorage.getItem("isLogged") === "true";

  // console.log("isLogged =", isLogged);
  console.log("localStorage =", localStorage.getItem("isLogged"));
  console.log("RENDER NavBar");

  return (
    <div className={styles.NavBarConteiner}>
      <div className={styles.logo}>
        <img src={logoApp} alt="Logo App" width={50} height={50} />
        <h3>Henry Food</h3>
      </div>
      <div>
        <button className={styles.button}>
          <Link to="/" className={styles.buttonTop}>
            Home
          </Link>
          <div className={styles.buttonBottom}></div>
          <div className={styles.buttonBase}></div>
        </button>
        <button className={styles.button}>
          <Link to="/fotos" className={styles.buttonTop}>
            Fotos
          </Link>
          <div className={styles.buttonBottom}></div>
          <div className={styles.buttonBase}></div>
        </button>

        <button
          className={`${styles.button} ${!isLogged ? styles.disabled : ""}`}
        >
          {isLogged ? (
            <Link to="/reservas" className={styles.buttonTop}>
              Mis Reservas
            </Link>
          ) : (
            <span className={`${styles.buttonTop} ${styles.disabledText}`}>
              🔒 Reservas
            </span>
          )}

          <div className={styles.buttonBottom}></div>
          <div className={styles.buttonBase}></div>
        </button>

        <button className={styles.button}>
          <Link to="/ReservaDeMesas" className={styles.buttonTop}>
            Reservar ahora
          </Link>
          <div className={styles.buttonBottom}></div>
          <div className={styles.buttonBase}></div>
        </button>

        <button className={styles.button}>
          <Link to="/contact" className={styles.buttonTop}>
            Contacto
          </Link>

          <div className={styles.buttonBottom}></div>
          <div className={styles.buttonBase}></div>
        </button>
      </div>
      <div className={styles.telefono}>
        <img src={zapLogo} alt="Zap Logo" width={47} height={47} />
        <h3>+54 1234567890</h3>
      </div>
    </div>
  );
};

export default NavBar;
