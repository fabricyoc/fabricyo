import Container from "../../components/ui/Container";
import Header from "../../components/ui/Header";

import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

import { toast } from "react-toastify";

import styles from "./Contatos.module.css";

function Contatos() {

  const handleEmailClick = async (e) => {
    e.preventDefault();

    try {
      await navigator.clipboard.writeText(
        "proffabricyo@gmail.com"
      );

      toast.success("E-mail copiado para a área de transferência!", {
        position: "top-right",
        autoClose: 3000,
      });

      setTimeout(() => {
        window.location.href =
          "mailto:proffabricyo@gmail.com?subject=Vim%20pela%20sua%20página%20web";
      }, 500);
    } catch (error) {
      toast.error("Não foi possível copiar o e-mail.");

      window.location.href =
        "mailto:proffabricyo@gmail.com?subject=Vim%20pela%20sua%20página%20web";
    }
  };

  return (
    <>
      <Header />

      <Container>
        <section className={styles.contatos}>
          <h1 className={styles.titulo}>Entre em Contato</h1>

          <p className={styles.subtitulo}>
            Estou disponível para projetos, parcerias,
            oportunidades profissionais e networking.
          </p>

          <div className={styles.grid}>
            <a
              href="https://www.linkedin.com/in/fabricyoc/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              <FaLinkedin className={styles.icone} />

              <h2>LinkedIn</h2>

              <p>
                Conecte-se comigo e acompanhe minha
                trajetória profissional.
              </p>
            </a>

            <a
              href="https://github.com/fabricyoc"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              <FaGithub className={styles.icone} />

              <h2>GitHub</h2>

              <p>
                Veja meus projetos, contribuições e
                repositórios públicos.
              </p>
            </a>

            <a
              href="mailto:proffabricyo@gmail.com?subject=Vim%20pela%20sua%20página%20web"
              onClick={handleEmailClick}
              className={styles.card}
            >
              <FaEnvelope className={styles.icone} />

              <h2>E-mail</h2>

              <p>
                Entre em contato diretamente para
                propostas ou dúvidas.
              </p>
            </a>
          </div>
        </section>
      </Container>
    </>
  );
}

export default Contatos;