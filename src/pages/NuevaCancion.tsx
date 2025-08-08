import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'

const crearCancion = async (nuevaCancion: any) => {
  const stored = localStorage.getItem('musicDB')
  const songs = stored ? JSON.parse(stored) : []

  const newSong = {
    ...nuevaCancion,
    id: crypto.randomUUID()
  }

  localStorage.setItem('musicDB', JSON.stringify([...songs, newSong]))
  return newSong
}

const NuevaCancion = () => {
  const [form, setForm] = useState({
    title: '',
    artist: '',
    duration: '',
    category: '',
    audio: '',
    image: '',
  })

  const { mutate, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: crearCancion,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    mutate(form)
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
      <h1 style={{ textAlign: 'center', color: '#1db954', marginBottom: '2rem' }}>
        Crear nueva canción
      </h1>

      <form onSubmit={handleSubmit}>
        {['title', 'artist', 'duration', 'category', 'audio', 'image'].map((campo) => (
          <div key={campo} style={{ marginBottom: '1.2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.3rem' }}>
              {campo.charAt(0).toUpperCase() + campo.slice(1)}:
            </label>
            <input
              type="text"
              name={campo}
              value={(form as any)[campo]}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.5rem',
                borderRadius: '8px',
                border: '1px solid #333',
                backgroundColor: '#121212',
                color: '#fff'
              }}
            />
          </div>
        ))}

        <button
          type="submit"
          style={{
            backgroundColor: '#1db954',
            color: '#fff',
            padding: '0.6rem 1.4rem',
            borderRadius: '25px',
            border: 'none',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease'
          }}
          disabled={isPending}
        >
          {isPending ? 'Creando...' : 'Crear canción'}
        </button>
      </form>

      {isSuccess && <p style={{ color: 'limegreen', marginTop: '1rem' }}>✅ ¡Canción creada con éxito!</p>}
      {isError && <p style={{ color: 'red', marginTop: '1rem' }}>❌ Error: {error.message}</p>}
    </div>
  )
}

export default NuevaCancion
