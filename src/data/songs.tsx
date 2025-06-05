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
};

export const songs: Song[] = [
    {
    id: "1",
    title: "Bohemian Rhapsody",
    artist: "Queen",
    duration: "5:55",
    image: queenImage
    },
    {
    id: "2",
    title: "Imagine",
    artist: "John Lennon",
    duration: "3:07",
    image: johnLennonImage
    },
    {
    id: "3",
    title: "Billie Jean",
    artist: "Michael Jackson",
    duration: "4:54",
    image: michaelJacksonImage
    },
    {
    id: "4",
    title: "Shape of You",
    artist: "Ed Sheeran",
    duration: "3:53",
    image: edSheeranImage
    },
    {
    id: "5",
    title: "Smells Like Teen",
    artist: "Nirvana",
    duration: "5:01",
    image: nirvanaImage
    },
    {
    id: "6",
    title: "Rolling in the Deep",
    artist: "Adele",
    duration: "3:48",
    image:  adeleImage
    },
    {
    id: "7",
    title: "Hips Don't Lie",
    artist: "Shakira",
    duration: "3:38",
    image:  shakiraImage
    }
];
