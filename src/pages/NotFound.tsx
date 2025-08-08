import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div style={{
      textAlign: 'center',
      padding: '4rem',
      color: '#fff'
    }}>
      <h1>404 - Página no encontrada</h1>
      <p>La ruta que estás buscando no existe.</p>
      <Link to="/" style={{
        display: 'inline-block',
        marginTop: '1rem',
        padding: '0.5rem 1rem',
        backgroundColor: '#1db954',
        color: '#000',
        textDecoration: 'none',
        borderRadius: '4px'
      }}>
        Volver al inicio
      </Link>
    </div>
  )
}

export default NotFound
