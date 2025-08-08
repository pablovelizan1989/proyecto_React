import { useQuery } from '@tanstack/react-query'

const getSongById = async (id: string) => {
  const stored = localStorage.getItem('musicDB')
  if (!stored) throw new Error('No hay canciones cargadas')
  const songs = JSON.parse(stored)
  const song = songs.find((s: any) => s.id === id)
  if (!song) throw new Error('Canción no encontrada')
  return song
}

export const useCancion = (id: string) => {
  return useQuery({
    queryKey: ['cancion', id],
    queryFn: () => getSongById(id),
    enabled: !!id
  })
}
