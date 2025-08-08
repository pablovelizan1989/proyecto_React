import { useQuery } from '@tanstack/react-query'

export const useCategorias = () => {
  return useQuery({
    queryKey: ['categorias'],
    queryFn: async () => {
      const stored = localStorage.getItem('musicDB')
      if (!stored) return []
      const songs = JSON.parse(stored)
      const categoriasUnicas = [...new Set(songs.map((s: any) => s.category))].filter(Boolean)
      return categoriasUnicas
    }
  })
}
