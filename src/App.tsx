import styles from './styles/App.module.css';
import Navbar from './components/Navbar';
import Container from './components/Container';
import SongCard from './components/SongCard';
import { songs } from './data/songs';

function App() {
  return (
    <div className={styles.app}>
      <Navbar />
      <Container>
        {songs.map((song) => (
          <SongCard key={song.id} song={song} />
        ))}
      </Container>
    </div>
  );
}

export default App;
