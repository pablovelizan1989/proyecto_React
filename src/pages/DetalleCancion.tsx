import { useParams } from 'react-router-dom'
import { useCancion } from '../hooks/useCancion'

const DetalleCancion = () => {
  const { id } = useParams()
  const { data: song, isLoading, isError, error } = useCancion(id || '')

  if (isLoading) {
    return <p style={{ textAlign: 'center' }}>Cargando canción...</p>
  }

  if (isError) {
    return (
      <p style={{ textAlign: 'center', color: 'red' }}>
        Error: {(error as Error).message}
      </p>
    )
  }

  if (!song) {
    return <p style={{ textAlign: 'center' }}>No se encontró la canción.</p>
  }

  return (
    <div style={{
      padding: '2rem',
      maxWidth: '600px',
      margin: '0 auto',
      backgroundColor: '#181818',
      color: '#fff',
      borderRadius: '10px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
    }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#1db954' }}>
        {song.title}
      </h1>
      <p><strong>🎤 Artista:</strong> {song.artist}</p>
      <p><strong>🕒 Duración:</strong> {song.duration}</p>
      <p><strong>🎶 Categoría:</strong> {song.category}</p>

      <img
        src={song.image}
        alt={song.title}
        style={{
          width: '100%',
          borderRadius: '8px',
          margin: '1rem 0'
        }}
      />

      <audio controls style={{ width: '100%' }}>
        <source src={song.audio} type="audio/mpeg" />
        Tu navegador no soporta la reproducción de audio.
      </audio>
    </div>
  )
}

export default DetalleCancion
