import { useMutation, useQueryClient } from '@tanstack/react-query'

type NuevaCancion = {
  title: string
  artist: string
  duration: string
  image: string
  audio: string
  category: string
}

const crearCancion = async (cancion: NuevaCancion) => {
  const res = await fetch('https://vitejs-vite-pnkq8rgq--5173--96435430.local-corp.webcontainer.io/music', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(cancion),
  })

  if (!res.ok) throw new Error('No se pudo crear la canción')
  return res.json()
}

export const useCrearCancion = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: crearCancion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['canciones'] })
    },
  })
}
