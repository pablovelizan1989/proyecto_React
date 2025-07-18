import { Link, useLocation } from 'react-router-dom'
import styles from '../styles/Navbar.module.css'
import { songs } from '../data/songs'
import { useState } from 'react'
import SearchBar from './SearchBar'
import { useSearch } from '../context/SearchContext'

const categorias = [...new Set(songs.map((s) => s.category))].filter(Boolean)

function Navbar() {
  const [open, setOpen] = useState(false)
  const { search, setSearch } = useSearch()
  const location = useLocation()

  return (
    <nav className={styles.navbar}>
      <ul className={styles.navList}>
        <li className={styles.logo}>
          <img src="/spotify-icon.png" alt="Spotify" style={{ height: '24px', marginRight: '0.5rem' }} />
          <span style={{ fontFamily: 'Arial Black', fontSize: '1.4rem' }}>Spotify</span>
        </li>
        <li><Link to="/">Explorar</Link></li>
        <li><Link to="/favoritos">Favoritos</Link></li>
        <li className={styles.dropdownWrapper}>
          <button
            onClick={() => setOpen((prev) => !prev)}
            className={styles.dropdownToggle}
          >
            Categorías ⏷
          </button>
          {open && (
            <ul className={styles.dropdownMenu}>
              {categorias.map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/category/${cat}`}
                    className={styles.dropdownItem}
                    onClick={() => setOpen(false)}
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </li>
      </ul>
      <div className={styles.searchWrapper}>
        <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
    </nav>
  )
}

export default Navbar

