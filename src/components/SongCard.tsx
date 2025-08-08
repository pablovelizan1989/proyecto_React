import styles from '../styles/SongCard.module.css'
import { type Song } from '../data/songs'
import { usePlayer } from '../context/Playercontext'
import { useNavigate, Link } from 'react-router-dom'

type SongCardProps = {
  song: Song
}

const SongCard: React.FC<SongCardProps> = ({ song }) => {
  const { dispatch, state } = usePlayer()
  const navigate = useNavigate()

  const isFavorite = state.favorites.some((s) => s.id === song.id)

  const handleClick = () => {
    dispatch({ type: 'SET_SONG', payload: song })
    navigate(`/song/${song.id}`) // O mantené esto si lo usás en otro lugar
  }

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation()
    dispatch({ type: 'TOGGLE_FAVORITE', payload: song })
  }

  return (
    <div className={styles.card} onClick={handleClick}>
      <img src={song.image} alt={song.title} />
      <div className={styles.songInfo}>
        <h3>{song.title}</h3>
        <p>{song.artist}</p>
        <span>{song.duration}</span>
      </div>
      <button className={styles.favorite} onClick={toggleFavorite}>
        {isFavorite ? '⭐' : '☆'}
      </button>

      {/* 👇 Mover el link afuera del área clickeable principal */}
      <div onClick={(e) => e.stopPropagation()}>
        <Link to={`/cancion/${song.id}`} className={styles.link}>
          Ver detalles
        </Link>
      </div>
    </div>
  )
}

export default SongCard
