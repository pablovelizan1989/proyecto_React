import { useParams } from 'react-router-dom'
import { useAlbum } from '../hooks/useAlbum'

const DetalleAlbum = () => {
  const { id } = useParams()
  const { data: album, isLoading, isError, error } = useAlbum(id || '')

  if (isLoading) return <p>Cargando álbum...</p>
  if (isError) return <p>Error: {(error as Error).message}</p>

  return (
    <div style={{ padding: '2rem' }}>
      <h1>{album.title}</h1>
      <p><strong>Artista:</strong> {album.artist}</p>
      <p><strong>Duración:</strong> {album.duration}</p>
      <p><strong>Categoría:</strong> {album.category}</p>
      <img src={album.image} alt={album.title} style={{ maxWidth: '300px' }} />
      <audio controls style={{ display: 'block', marginTop: '1rem' }}>
        <source src={album.audio} type="audio/mpeg" />
        Tu navegador no soporta audio.
      </audio>
    </div>
  )
}

export default DetalleAlbum
