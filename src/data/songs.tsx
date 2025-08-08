import adeleImage from "../image/adele.jpg";
import edSheeranImage from "../image/edSheeran.jpg"; 
import johnLennonImage from "../image/jhonLenon.jpg";
import michaelJacksonImage from "../image/billieJean.jpg";
import nirvanaImage from "../image/nirvana.jpg";
import queenImage from "../image/queen.jpg";
import shakiraImage from "../image/shakira.jpg";

export type Song = {
  id: string;
  title: string;
  artist: string;
  duration: string;
  image: string;
  audio: string;
  category: string;
};

export const songs: Song[] = [
  {
    id: "1",
    title: "Bohemian Rhapsody",
    artist: "Queen",
    duration: "5:55",
    image: queenImage,
    audio: '/src/audio/Queen – Bohemian Rhapsody (Official Video Remastered).mp3',
    category: "Rock"
  },
  {
    id: "2",
    title: "Imagine",
    artist: "John Lennon",
    duration: "3:07",
    image: johnLennonImage,
    audio: '/src/audio/John Lennon - Imagine [Letra en español].mp3',
    category: "Rock"
  },
  {
    id: "3",
    title: "Billie Jean",
    artist: "Michael Jackson",
    duration: "4:54",
    image: michaelJacksonImage,
    audio: '/src/audio/Michael Jackson - Billie Jean (Official Video).mp3',
    category: "Pop"
  },
  {
    id: "4",
    title: "Shape of You",
    artist: "Ed Sheeran",
    duration: "3:53",
    image: edSheeranImage,
    audio: '/src/audio/Ed Sheeran - Shape of You (Official Music Video).mp3',
    category: "Pop"
  },
  {
    id: "5",
    title: "Smells Like Teen Spirit",
    artist: "Nirvana",
    duration: "5:01",
    image: nirvanaImage,
    audio: '/src/audio/Nirvana - Smells Like Teen Spirit (Official Music Video).mp3',
    category: "Rock"
  },
  {
    id: "6",
    title: "Rolling in the Deep",
    artist: "Adele",
    duration: "3:48",
    image: adeleImage,
    audio: '/src/audio/Adele - Rolling in the Deep (Official Music Video).mp3',
    category: "Pop"
  },
  {
    id: "7",
    title: "Hips Don't Lie",
    artist: "Shakira",
    duration: "3:38",
    image: shakiraImage,
    audio: '/src/audio/Shakira - Hips Don t Lie (Official 4K Video) ft. Wyclef Jean.mp3',
    category: "Latina"
  }
];
