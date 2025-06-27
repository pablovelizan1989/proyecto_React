import styles from './styles/App.module.css';
import Navbar from './components/Navbar';
import Container from './components/Container';
import SongCard from './components/SongCard';
import { songs } from './data/songs';
import { useState } from 'react';
import SearchBar from './components/SearchBar';
import Player from './components/Player';



function App() {
  const [search, setSearch] = useState("");

  const filteredSongs = songs.filter((song) =>
    song.title.toLowerCase().includes(search.toLowerCase())
  );

  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
const [isPlaying, setIsPlaying] = useState(false);

const handleSelectSong = (song: Song) => {
  setSelectedSong(song);
  setIsPlaying(true);
};

const handleTogglePlay = () => {
  setIsPlaying(!isPlaying);
};

const handleClosePlayer = () => {
  setSelectedSong(null);
  setIsPlaying(false);
};


  return (
    <div className={styles.app}>
      <Navbar />
      <Container>
      <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />
        {filteredSongs.map((song) => (
  <SongCard key={song.id} song={song} onClick={() => handleSelectSong(song)} />
))}
      </Container>
      {selectedSong && (
  <Player
    song={selectedSong}
    isPlaying={isPlaying}
    onTogglePlay={handleTogglePlay}
    onClose={handleClosePlayer}
  />
)}

    </div>
  );
}

export default App;
