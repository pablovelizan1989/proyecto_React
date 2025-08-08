export type Song = {
  id: string
  title: string
  artist: string
  duration: string
  image: string
  audio: string
}

export type PlayerState = {
  currentSong: Song | null
  isPlaying: boolean
  volume: number
  playlist: Song[]
  currentIndex: number
  favorites: Song[] // ✅ nuevo campo
}

export type PlayerAction =
  | { type: 'SET_SONG'; payload: Song }
  | { type: 'SET_PLAYLIST'; payload: Song[] }
  | { type: 'PLAY' }
  | { type: 'PAUSE' }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'NEXT' }
  | { type: 'PREV' }
  | { type: 'RESET' }
  | { type: 'CLEAR_SONG' }
  | { type: 'TOGGLE_FAVORITE'; payload: Song } // ✅ nueva acción

export const initialPlayerState: PlayerState = {
  currentSong: null,
  isPlaying: false,
  volume: 0.5,
  playlist: [],
  currentIndex: -1,
  favorites: [] // ✅ inicializar
}

export function playerReducer(
  state: PlayerState,
  action: PlayerAction
): PlayerState {
  switch (action.type) {
    case 'SET_PLAYLIST':
      return { ...state, playlist: action.payload }

    case 'SET_SONG': {
      const index = state.playlist.findIndex((s) => s.id === action.payload.id)
      return {
        ...state,
        currentSong: action.payload,
        currentIndex: index,
        isPlaying: true,
      }
    }

    case 'PLAY':
      return { ...state, isPlaying: true }

    case 'PAUSE':
      return { ...state, isPlaying: false }

    case 'SET_VOLUME':
      return { ...state, volume: action.payload }

    case 'NEXT': {
      const nextIndex =
        state.currentIndex + 1 < state.playlist.length
          ? state.currentIndex + 1
          : 0
      const nextSong = state.playlist[nextIndex]
      return {
        ...state,
        currentIndex: nextIndex,
        currentSong: nextSong,
        isPlaying: true,
      }
    }

    case 'PREV': {
      const prevIndex =
        state.currentIndex - 1 >= 0
          ? state.currentIndex - 1
          : state.playlist.length - 1
      const prevSong = state.playlist[prevIndex]
      return {
        ...state,
        currentIndex: prevIndex,
        currentSong: prevSong,
        isPlaying: true,
      }
    }

    case 'RESET':
      return {
        ...state,
        isPlaying: false,
        currentSong: state.playlist[state.currentIndex] ?? null,
      }

    case 'CLEAR_SONG':
      return {
        ...state,
        currentSong: null,
        currentIndex: -1,
        isPlaying: false,
      }

    case 'TOGGLE_FAVORITE': {
      const isFavorite = state.favorites.some(
        (song) => song.id === action.payload.id
      )
      return {
        ...state,
        favorites: isFavorite
          ? state.favorites.filter((s) => s.id !== action.payload.id)
          : [...state.favorites, action.payload],
      }
    }

    default:
      return state
  }
}
