import styles from '../styles/SongCard.module.css';
import { type Song } from '../data/songs';


type SongCardProps = {
    song: Song;
    onClick?: () => void;
};

const SongCard: React.FC<SongCardProps> = ({ song, onClick }) => {
    return (
    <div onClick={onClick} className={styles.card}>
        <img src={song.image} alt={song.title} />
        <h3>{song.title}</h3>
        <p>{song.artist}</p>
        <span>{song.duration}</span>
    </div>
    );
};


export default SongCard;
