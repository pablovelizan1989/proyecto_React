import { useParams, Link } from 'react-router-dom'
import { songs } from '../data/songs'

const DetalleCancion = () => {
  const { id } = useParams()
  const song = songs.find((s) => s.id === id)

  if (!song) {
    return <p>Canción no encontrada.</p>
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <img
        src={song.image}
        alt={song.title}
        style={{ width: '100%', maxWidth: '300px', borderRadius: '12px', marginBottom: '1rem' }}
      />
      <h2>{song.title}</h2>
      <p><strong>Artista:</strong> {song.artist}</p>
      <p><strong>Duración:</strong> {song.duration}</p>
      <p><strong>Audio:</strong> {song.audio}</p>
      <Link to="/" style={{ display: 'inline-block', marginTop: '1rem' }}>← Volver al inicio</Link>
    </div>
  )
}

export default DetalleCancion
