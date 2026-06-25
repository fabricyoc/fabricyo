import { Link } from "react-router-dom";
import styles from "./BannerHome.module.css";
import { FaArrowRight } from "react-icons/fa6";

function BannerHome() {
  return (
    <section className={styles.bannerHome}>
      <div className={styles.content}>
        <span className={styles.badge}>Full Stack Developer</span>

        <h1>
          Olá, eu sou <span>Fabricyo</span> 👋
        </h1>

        <p>
          Desenvolvedor web e professor de informática, criando sistemas,
          soluções educacionais e projetos com foco em tecnologia real.
        </p>

        <Link to="/sobre" className={styles.button}>
          Saiba mais <FaArrowRight />
        </Link>
      </div>

      <div className={styles.imageWrapper}>
        <img
          src="https://avatars.githubusercontent.com/u/18489910?v=4"
          alt="Foto de perfil"
          className={styles.foto}
        />
      </div>
    </section>
  );
}

export default BannerHome;