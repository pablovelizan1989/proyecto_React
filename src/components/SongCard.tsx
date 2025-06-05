import styles from '../styles/SongCard.module.css';
import { type Song } from '../data/songs';


type Props = {
    song: Song;
};

const SongCard = ({ song }: Props) => {
    return (
    <div className={styles.card}>
        <img src={song.image} alt={song.title} className={styles.image} />
        <h3>{song.title}</h3>
        <p>{song.artist}</p>
        <span>{song.duration}</span>
        <button className={styles.button}>▶ Play</button>
    </div>
);
};

export default SongCard;
