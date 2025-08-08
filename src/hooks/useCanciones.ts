import { useQuery } from '@tanstack/react-query'

export const useCanciones = () => {
  return useQuery({
    queryKey: ['canciones'],
    queryFn: async () => {
      const stored = localStorage.getItem('musicDB')
      if (!stored) throw new Error('No hay canciones en localStorage')
      return JSON.parse(stored)
    }
  })
}
