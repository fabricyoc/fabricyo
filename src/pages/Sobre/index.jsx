import styles from './Sobre.module.css';

import BannerSobre from "../../components/ui/BannerSobre";
import Container from "../../components/ui/Container";
import Header from "../../components/ui/Header";

function Sobre() {
  return (
    <div className={styles.pageSobre}>
      <Header />
      <Container>
        <section className={styles.sobre}>
          <h1 className={styles.titulo}>Quem sou eu?</h1>
          <BannerSobre />
        </section>
      </Container>
    </div>
  );
}

export default Sobre;
