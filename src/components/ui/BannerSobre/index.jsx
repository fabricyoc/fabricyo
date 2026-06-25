import styles from "./BannerSobre.module.css";

import cssIcon from "./icones/css.png";
import gitIcon from "./icones/git.png";
import htmlIcon from "./icones/html.png";
import jsIcon from "./icones/js.png";
import laravelIcon from "./icones/laravel.png";
import linuxIcon from "./icones/linux.png";
import mysqlIcon from "./icones/mysql.png";
import phpIcon from "./icones/php.png";
import postgresqlIcon from "./icones/postgresql.png";
import reactIcon from "./icones/react.png";
import mongodbIcon from "./icones/mongodb.png";

function BannerSobre() {
  const icons = [
    { name: "Linux", src: linuxIcon },
    { name: "Git", src: gitIcon },
    { name: "CSS", src: cssIcon },
    { name: "HTML", src: htmlIcon },
    { name: "JavaScript", src: jsIcon },
    { name: "PHP", src: phpIcon },
    { name: "Laravel", src: laravelIcon },
    { name: "React", src: reactIcon },
    { name: "MySQL", src: mysqlIcon },
    { name: "PostgreSQL", src: postgresqlIcon },
    { name: "MongoDB", src: mongodbIcon },
  ];

  return (
    <section className={styles.bannerSobre}>
      <div className={styles.content}>
        <h1>
          Olá, eu sou <span>Fabricyo</span> 👋
        </h1>

        <p className={styles.descricao}>
          Desenvolvedor web e professor da área de informática, com foco em
          <strong> sistemas web, redes de computadores e tecnologia educacional</strong>.
          Experiência com React, Laravel, Linux, sistemas embarcados e infraestrutura de TI.
        </p>

        <div className={styles.divisor}></div>

        <h2 className={styles.subtitulo}>Tecnologias que utilizo</h2>

        <div className={styles.tecnologias}>
          {icons.map((icon, index) => (
            <div key={index} className={styles.techItem}>
              <img src={icon.src} alt={icon.name} />
              <span>{icon.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BannerSobre;