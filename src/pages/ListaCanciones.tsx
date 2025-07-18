import { songs } from '../data/songs'
import SongCard from '../components/SongCard'
import { useSearch } from '../context/SearchContext'

const categorias = [...new Set(songs.map((s) => s.category))].filter(Boolean)

const ListaCanciones = () => {
  const { search } = useSearch()
  const query = search.toLowerCase()

  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query) ||
      song.category.toLowerCase().includes(query)
  )

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Explorar por categoría</h1>

      {categorias.map((categoria) => {
        const cancionesPorCategoria = filteredSongs.filter(
          (song) => song.category === categoria
        )

        if (cancionesPorCategoria.length === 0) return null

        return (
          <div key={categoria} style={{ marginBottom: '3rem' }}>
            <h2 style={{ borderBottom: '2px solid #ccc', paddingBottom: '0.5rem' }}>{categoria}</h2>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              marginTop: '1rem'
            }}>
              {cancionesPorCategoria.map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ListaCanciones