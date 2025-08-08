import SongCard from '../components/SongCard'
import { useSearch } from '../context/SearchContext'
import { useCanciones } from '../hooks/useCanciones'

const ListaCanciones = () => {
  const { search } = useSearch()
  const query = search.toLowerCase()

  const { data: songs = [], isLoading, isError, error } = useCanciones()

  const categorias = [...new Set(songs.map((s) => s.category))].filter(Boolean)

  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query) ||
      song.category.toLowerCase().includes(query)
  )

  if (isLoading) return <p style={{ textAlign: 'center' }}>Cargando canciones...</p>
  if (isError) return <p style={{ textAlign: 'center', color: 'red' }}>Error: {error.message}</p>

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{
        textAlign: 'center',
        marginBottom: '2.5rem',
        fontSize: '2.4rem',
        color: '#1db954',
        fontWeight: 'bold'
      }}>
        Explorar por categoría
      </h1>

      {categorias.map((categoria) => {
        const cancionesPorCategoria = filteredSongs.filter(
          (song) => song.category === categoria
        )

        if (cancionesPorCategoria.length === 0) return null

        return (
          <div key={categoria} style={{ marginBottom: '3rem' }}>
            <h2 style={{
              color: '#ffffff',
              fontSize: '1.6rem',
              marginBottom: '1rem',
              borderBottom: '2px solid #1db954',
              paddingBottom: '0.3rem'
            }}>
              {categoria}
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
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
