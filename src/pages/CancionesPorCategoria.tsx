import { useParams } from 'react-router-dom'
import { songs } from '../data/songs'
import SongCard from '../components/SongCard'
import { useSearch } from '../context/SearchContext'

const CancionesPorCategoria = () => {
  const { nombre } = useParams()
  const categoria = nombre?.toLowerCase()
  const { search } = useSearch()
  const query = search.toLowerCase()

  const cancionesFiltradas = songs.filter(
    (song) =>
      song.category?.toLowerCase() === categoria &&
      (song.title.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query) ||
        song.category.toLowerCase().includes(query))
  )

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>
        Categoría: {nombre}
      </h2>

      {cancionesFiltradas.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No se encontraron canciones para esta categoría.</p>
      ) : (
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          {cancionesFiltradas.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      )}
    </div>
  )
}

export default CancionesPorCategoria


