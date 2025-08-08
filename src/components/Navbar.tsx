import { NavLink } from 'react-router-dom'
import SearchBar from './SearchBar'
import { useCategorias } from '../hooks/useCategorias'
import styles from '../styles/Navbar.module.css'

const Navbar = () => {
  const { data: categorias = [] } = useCategorias()

  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        <NavLink to="/" className={styles.navbarLogo}>
          <img
            src="/src/assets/spotify-icon.png"
            alt="Spotify Logo"
            style={{ height: '32px', marginRight: '10px' }}
          />
          <span>Spotify</span>
        </NavLink>

        <div className={styles.navLinks}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? styles.navLinkActive : styles.navLink
            }
          >
            Inicio
          </NavLink>
          <NavLink
            to="/favoritos"
            className={({ isActive }) =>
              isActive ? styles.navLinkActive : styles.navLink
            }
          >
            Favoritos
          </NavLink>
          <NavLink
            to="/canciones/nueva"
            className={({ isActive }) =>
              isActive ? styles.navLinkActive : styles.navLink
            }
          >
            Nueva canción
          </NavLink>
        </div>
      </nav>

      <div className={styles.searchBarWrapper}>
        <SearchBar />
      </div>

      {categorias.length > 0 && (
        <div className={styles.categorias}>
          {categorias.map((categoria) => (
            <NavLink
              key={categoria}
              to={`/category/${categoria}`}
              className={({ isActive }) =>
                isActive ? styles.navLinkActive : styles.navLink
              }
            >
              {categoria}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}

export default Navbar
