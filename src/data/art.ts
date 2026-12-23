import type { ImageMetadata } from 'astro';
import twoPoplars from '../assets/art/two-poplars.jpg';
import greenCenter from '../assets/art/green-center.jpg';
import cashEntry from '../assets/art/cash-entry.jpg';
import darkMountain from '../assets/art/dark-mountain.jpg';
import cypresses from '../assets/art/cypresses.jpg';
import wheatfield from '../assets/art/wheatfield.jpg';
import victoire from '../assets/art/victoire.jpg';

/**
 * Every image here was checked as public domain / CC0 on the museum's own
 * object page (`source`) before download. Images are trimmed of photo borders.
 */
export interface Artwork {
    image: ImageMetadata;
    artist: string;
    title: string;
    date: string;
    museum: string;
    source: string;
    /** CSS object-position for crops. */
    focus?: string;
}

const AIC = 'Art Institute of Chicago';
const MET = 'The Metropolitan Museum of Art';

/** Paintings cycled behind the opening, in order. */
export const openingArt: Artwork[] = [
    {
        image: twoPoplars,
        artist: 'Vasily Kandinsky',
        title: 'Landscape with Two Poplars',
        date: '1912',
        museum: AIC,
        source: 'https://www.artic.edu/artworks/8980'
    },
    {
        image: greenCenter,
        artist: 'Vasily Kandinsky',
        title: 'Painting with Green Center',
        date: '1913',
        museum: AIC,
        source: 'https://www.artic.edu/artworks/8987'
    },
    {
        image: cashEntry,
        artist: 'Marsden Hartley',
        title: 'Landscape No. 3, Cash Entry Mines, New Mexico',
        date: '1920',
        museum: AIC,
        source: 'https://www.artic.edu/artworks/65937'
    },
    {
        image: darkMountain,
        artist: 'Marsden Hartley',
        title: 'The Dark Mountain',
        date: '1909',
        museum: AIC,
        source: 'https://www.artic.edu/artworks/65908'
    }
];

export const cypressesArt: Artwork = {
    image: cypresses,
    artist: 'Vincent van Gogh',
    title: 'Cypresses',
    date: '1889',
    museum: MET,
    source: 'https://www.metmuseum.org/art/collection/search/437980'
};

export const wheatfieldArt: Artwork = {
    image: wheatfield,
    artist: 'Vincent van Gogh',
    title: 'Wheat Field with Cypresses',
    date: '1889',
    museum: MET,
    source: 'https://www.metmuseum.org/art/collection/search/436535'
};

export const victoireArt: Artwork = {
    image: victoire,
    artist: 'Paul Cézanne',
    title: 'Mont Sainte-Victoire',
    date: 'ca. 1902–6',
    museum: MET,
    source: 'https://www.metmuseum.org/art/collection/search/435878'
};
