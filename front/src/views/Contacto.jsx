import styles from "./Contacto.module.css";
import logoApp from "../assets/appicon.png";
import logoMail from "../assets/Mail.png";
import logoZap from "../assets/whatsappLogo.png";
import logoInsta from "../assets/instagram.png";

const Contacto = () => {
  return (
    <div className={styles.homeContainer}>
      "
      <main className={styles.contactoMain}>
        <div className={`${styles.bgCircle} ${styles.topRight}`}></div>
        <div className={`${styles.bgCircle} ${styles.bottomLeft}`}></div>

        <section className={styles.contactCard}>
          <div className={styles.contactHeader}>
            <div className={styles.iconContainer}>
              <span className="material-symbols-outlined">
                <img src={logoApp} alt="Logo App" width={50} height={50} />
              </span>
            </div>

            <h2>Entre en contacto</h2>
            <p>Estamos aqui para ayudar.</p>
          </div>

          <div className={styles.contactList}>
            <a href="tel:11999999999" className={styles.contactItem}>
              <div className={styles.itemIcon}>
                <img src={logoZap} alt="Logo App" width={50} height={50} />
              </div>

              <div>
                <small>TELEFONO</small>
                <strong>+54 (11) 123456-7890</strong>
              </div>
            </a>

            <a
              href="mailto:contato@empresa.com.br"
              className={styles.contactItem}
            >
              <div className={styles.itemIcon}>
                <img src={logoMail} alt="Logo Mail" width={50} height={50} />
              </div>

              <div>
                <small>E-MAIL</small>
                <strong>contato@henryfood.com.br</strong>
              </div>
            </a>

            <a href="#" className={styles.contactItem}>
              <div className={styles.itemIcon}>
                <img src={logoInsta} alt="LogoInsta" width={50} height={50} />
              </div>

              <div>
                <small>INSTAGRAM</small>
                <strong>@henryfood</strong>
              </div>
            </a>

            <div className={styles.horarios}>
              <h3>Horario de funcionamiento</h3>

              <div className={styles.horarioRow}>
                <span>Lunes a Viernes</span>
                <span>15:00 - 00:00</span>
              </div>

              <div className={styles.horarioRow}>
                <span>Sábado</span>
                <span>15:00 - 03:00</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Contacto;
