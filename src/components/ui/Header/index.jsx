import { useState, useEffect, useRef } from 'react';
import styles from './Header.module.css';
import { Link, NavLink } from 'react-router-dom';

function Header() {
  const [showMenu, setShowMenu] = useState(false);
  const headerRef = useRef(null);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  // Fecha o menu ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showMenu && headerRef.current && !headerRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMenu]);

  return (
    <header className={styles.header} ref={headerRef}>
      <Link to="/" className={styles.title}><code>&lt;/&gt;</code> FabDev</Link>

      <nav className={`${styles.navHeader} ${showMenu ? styles.show : ''}`}>
        <NavLink
          to="/"
          className={({ isActive }) => isActive ? styles.activeLink : ""}
          onClick={() => setShowMenu(false)}
        >
          Home
        </NavLink>
        <NavLink
          to="/sobre"
          className={({ isActive }) => isActive ? styles.activeLink : ""}
          onClick={() => setShowMenu(false)}
        >
          Sobre
        </NavLink>
        <NavLink
          to="/projetos"
          className={({ isActive }) => isActive ? styles.activeLink : ""}
          onClick={() => setShowMenu(false)}
        >
          Projetos
        </NavLink>
        <NavLink
          to="/contatos"
          className={({ isActive }) => isActive ? styles.activeLink : ""}
          onClick={() => setShowMenu(false)}
        >
          Contatos
        </NavLink>
        {/* <Link to="/contatos" onClick={() => setShowMenu(false)}>Contatos</Link> */}
      </nav>

      <div
        className={styles.menuButton}
        onClick={toggleMenu}
      >
        <span className={styles.linha}></span>
        <span className={styles.linha}></span>
        <span className={styles.linha}></span>
      </div>
    </header>
  );
}

export default Header;
