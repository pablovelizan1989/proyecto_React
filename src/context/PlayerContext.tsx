import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
} from 'react'
import {
  playerReducer,
  initialPlayerState,
  type PlayerState,
  type PlayerAction,
  type Song,
} from '../reducers/playerReducer'

type PlayerContextType = {
  state: PlayerState
  dispatch: React.Dispatch<PlayerAction>
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined)

export const PlayerProvider = ({ children }: { children: ReactNode }) => {
  const localFavorites = localStorage.getItem('favorites')
  const parsedFavorites: Song[] = localFavorites ? JSON.parse(localFavorites) : []

  const [state, dispatch] = useReducer(playerReducer, {
    ...initialPlayerState,
    favorites: parsedFavorites,
  })

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(state.favorites))
  }, [state.favorites])

  return (
    <PlayerContext.Provider value={{ state, dispatch }}>
      {children}
    </PlayerContext.Provider>
  )
}

export const usePlayer = () => {
  const context = useContext(PlayerContext)
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider')
  }
  return context
}
