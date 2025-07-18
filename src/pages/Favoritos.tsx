import { usePlayer } from '../context/Playercontext'
import SongCard from '../components/SongCard'
import { useSearch } from '../context/SearchContext'

const Favoritos = () => {
  const { state } = usePlayer()
  const { search } = useSearch()
  const query = search.toLowerCase()

  const favoritosFiltrados = state.favorites.filter((song) =>
    song.title.toLowerCase().includes(query) ||
    song.artist.toLowerCase().includes(query) ||
    song.category.toLowerCase().includes(query)
  )

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ textAlign: 'center' }}>Favoritos</h2>
      {favoritosFiltrados.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No hay canciones favoritas.</p>
      ) : (
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          marginTop: '1rem'
        }}>
          {favoritosFiltrados.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favoritos
