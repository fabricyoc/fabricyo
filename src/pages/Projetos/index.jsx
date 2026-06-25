import Header from "../../components/ui/Header";
import Container from "../../components/ui/Container";

import projetos from "./projetos.json";

import styles from "./Projetos.module.css";


function Projetos() {
  const projetoDestaque = projetos.find(
    (projeto) => projeto.destaque
  );

  const outrosProjetos = projetos.filter(
    (projeto) => !projeto.destaque
  );

  return (
    <>
      <Header />

      <Container>
        <section className={styles.projetos}>
          <h1 className={styles.titulo}>
            Meus Projetos
          </h1>

          <p className={styles.subtitulo}>
            Alguns dos projetos que desenvolvi utilizando
            tecnologias modernas para web e soluções digitais.
          </p>

          {/* Projeto Destaque */}

          <div className={styles.destaque}>
            <img
              src={projetoDestaque.imagem}
              alt={projetoDestaque.titulo}
              className={styles.destaqueImagem}
            />

            <div className={styles.destaqueConteudo}>
              <span className={styles.badge}>
                Projeto em Destaque
              </span>

              <h2>{projetoDestaque.titulo}</h2>

              <p className={styles.descricao}>
                {projetoDestaque.descricao}
              </p>

              <div className={styles.tecnologias}>
                {projetoDestaque.tecnologias.map(
                  (tecnologia) => (
                    <span
                      key={tecnologia}
                      className={styles.tag}
                    >
                      {tecnologia}
                    </span>
                  )
                )}
              </div>

              <div className={styles.botoes}>
                <a
                  href={projetoDestaque.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.botao}
                >
                  Ver Projeto
                </a>

                <a
                  href={projetoDestaque.github}
                  // target="_blank"
                  rel="noopener noreferrer"
                  className={styles.botaoSecundario}
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Grid */}

          <div className={styles.grid}>
            {outrosProjetos.map((projeto) => (
              <article
                key={projeto.id}
                className={styles.card}
              >
                <img
                  src={projeto.imagem}
                  alt={projeto.titulo}
                  className={styles.cardImagem}
                />

                <h3>{projeto.titulo}</h3>

                <p className={styles.descricao}>{projeto.descricao}</p>

                <div className={styles.tecnologias}>
                  {projeto.tecnologias.map(
                    (tecnologia) => (
                      <span
                        key={tecnologia}
                        className={styles.tag}
                      >
                        {tecnologia}
                      </span>
                    )
                  )}
                </div>

                <div className={styles.botoes}>
                  <a
                    href={projeto.demo}
                    // target="_blank"
                    rel="noreferrer"
                    className={styles.botao}
                  >
                    Ver Projeto
                  </a>

                  <a
                    href={projeto.github}
                    // target="_blank"
                    rel="noreferrer"
                    className={styles.botaoSecundario}
                  >
                    GitHub
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}

export default Projetos;