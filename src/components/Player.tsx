import { usePlayer } from '../context/Playercontext'
import styles from '../styles/Player.module.css'
import { useAudioPlayer } from '../hooks/useAudioPlayer'

const Player = () => {
  const { state, dispatch } = usePlayer()

  const {
    audioRef,
    currentTime,
    handleTimeUpdate,
    handleSliderChange,
  } = useAudioPlayer(state.currentSong?.audio ?? '', state.isPlaying)

  if (!state.currentSong) return null
  const modalVisible = !!document.querySelector('.overlay')
if (modalVisible) return null



  const totalSeconds = (() => {
    const [min, sec] = state.currentSong.duration.split(':').map(Number)
    return min * 60 + sec
  })()

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60)
    const sec = Math.floor(seconds % 60)
    return `${min}:${sec < 10 ? '0' + sec : sec}`
  }

  const togglePlay = () => {
    dispatch({ type: state.isPlaying ? 'PAUSE' : 'PLAY' })
  }

  const stop = () => {
    dispatch({ type: 'PAUSE' })
    if (audioRef.current) {
      audioRef.current.currentTime = 0
    }
  }

  const reset = () => {
    dispatch({ type: 'RESET' })
    if (audioRef.current) {
      audioRef.current.currentTime = 0
    }
  }

  const next = () => {
    dispatch({ type: 'NEXT' })
  }

  const prev = () => {
    dispatch({ type: 'PREV' })
  }

  const closePlayer = () => {
    dispatch({ type: 'CLEAR_SONG' })
  }

  const skipForward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(
        audioRef.current.currentTime + 10,
        totalSeconds
      )
    }
  }

  const skipBackward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(
        audioRef.current.currentTime - 10,
        0
      )
    }
  }

  const increaseVolume = () => {
    if (audioRef.current) {
      audioRef.current.volume = Math.min(audioRef.current.volume + 0.1, 1)
    }
  }

  const decreaseVolume = () => {
    if (audioRef.current) {
      audioRef.current.volume = Math.max(audioRef.current.volume - 0.1, 0)
    }
  }

  return (
    <div className={styles.player}>
      <button className={styles.close} onClick={closePlayer}>×</button>
      <img src={state.currentSong.image} className={styles.image} />
      <div className={styles.info}>
        <h3>{state.currentSong.title}</h3>
        <p>{state.currentSong.artist}</p>
      </div>

      <div className={styles.controls}>
        <button onClick={prev}>⏮</button>
        <button onClick={skipBackward}>⏪ 10s</button>
        <button onClick={togglePlay}>{state.isPlaying ? '⏸' : '▶'}</button>
        <button onClick={stop}>⏹</button>
        <button onClick={reset}>🔁</button>
        <button onClick={skipForward}>⏩ 10s</button>
        <button onClick={next}>⏭</button>
      </div>

      <div className={styles.progress}>
        <span>{formatTime(currentTime)}</span>
        <input
          type="range"
          min="0"
          max={totalSeconds}
          value={currentTime}
          onChange={(e) => handleSliderChange(Number(e.target.value))}
          className={styles.slider}
        />
        <span>{formatTime(totalSeconds)}</span>
      </div>

      <div className={styles.volume}>
        <button onClick={decreaseVolume}>🔉</button>
        <button onClick={increaseVolume}>🔊</button>
      </div>

      <audio
        ref={audioRef}
        src={state.currentSong.audio}
        onTimeUpdate={handleTimeUpdate}
      />
    </div>
  )
}

export default Player
