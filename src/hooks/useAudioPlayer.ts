import { useEffect, useRef, useState } from 'react'

export function useAudioPlayer(audioSrc: string, isPlaying: boolean) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [currentTime, setCurrentTime] = useState(0)

  useEffect(() => {
  if (!audioRef.current) return

  if (isPlaying) {
    audioRef.current.play()
  } else {
    audioRef.current.pause()
  }
}, [isPlaying, audioSrc])


  const handleTimeUpdate = () => {
    if (audioRef.current) setCurrentTime(audioRef.current.currentTime)
  }

  const handleSliderChange = (value: number) => {
    setCurrentTime(value)
    if (audioRef.current) audioRef.current.currentTime = value
  }

  return {
    audioRef,
    currentTime,
    setCurrentTime,
    handleTimeUpdate,
    handleSliderChange,
  }
} 
