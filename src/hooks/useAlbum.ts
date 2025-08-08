import { useQuery } from '@tanstack/react-query'

export const useAlbum = (id: string) => {
  return useQuery({
    queryKey: ['album', id],
    queryFn: async () => {
      const res = await fetch(`https://vitejs-vite-pnkq8rgq--5173--96435430.local-corp.webcontainer.io/music/${id}`)
      if (!res.ok) throw new Error('No se pudo obtener el álbum')
      return res.json()
    },
    enabled: !!id  // solo se ejecuta si hay ID
  })
}
