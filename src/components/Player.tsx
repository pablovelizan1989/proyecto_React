import React, { useEffect, useRef, useState } from 'react';
import styles from '../styles/Player.module.css';

type Song = {
  id: string;
  title: string;
  artist: string;
  duration: string;
  image: string;
  audio: string;
};

type PlayerProps = {
  song: Song;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onClose: () => void;
};

const Player: React.FC<PlayerProps> = ({ song, isPlaying, onTogglePlay, onClose }) => {
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const totalSeconds = (() => {
    const [min, sec] = song.duration.split(':').map(Number);
    return min * 60 + sec;
  })();

  useEffect(() => {
    if (audioRef.current) {
      isPlaying ? audioRef.current.play() : audioRef.current.pause();
    }
  }, [isPlaying]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleForward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(audioRef.current.currentTime + 10, totalSeconds);
    }
  };

  const handleBackward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(audioRef.current.currentTime - 10, 0);
    }
  };

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  return (
    <div className={styles.player}>
      <audio
        ref={audioRef}
        src={song.audio}
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(Math.floor(audioRef.current.currentTime));
          }
        }}
      />
      <div className={styles.info}>
        <strong>{song.title}</strong> - {song.artist}
      </div>

      <div className={styles.controls}>
        <button onClick={handleBackward}>⏮️</button>
        <button onClick={onTogglePlay}>{isPlaying ? '⏸️' : '▶️'}</button>
        <button onClick={handleForward}>⏭️</button>
        <button onClick={onClose}>❌</button>
      </div>

      <div className={styles.progress}>
        <span>{formatTime(currentTime)}</span>
        <input
          type="range"
          min="0"
          max={totalSeconds}
          value={currentTime}
          onChange={handleSliderChange}
        />
        <span>{song.duration}</span>
      </div>
    </div>
  );
};

export default Player;
