import type { ImageMetadata } from 'astro';
import twoPoplars from '../assets/art/two-poplars.jpg';
import greenCenter from '../assets/art/green-center.jpg';
import cashEntry from '../assets/art/cash-entry.jpg';
import bewitchedMill from '../assets/art/bewitched-mill.jpg';
import bayOfMarseille from '../assets/art/bay-of-marseille.jpg';
import shoes from '../assets/art/shoes.jpg';
import millinery from '../assets/art/millinery.jpg';
import apples from '../assets/art/apples.jpg';
import sunflowers from '../assets/art/sunflowers.jpg';
import asparagus from '../assets/art/asparagus.jpg';

/**
 * All public domain / CC0, per each museum's object page (`source`).
 * No Picasso: still in UK copyright until the end of 2043.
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
    /**
     * What the painting shows, for screen readers. Only for paintings that
     * are content (the notes); the opening's are background. The caption
     * already gives artist and title, so this describes the picture.
     */
    alt?: string;
}

const AIC = 'Art Institute of Chicago';
const aic = (id: number) => `https://www.artic.edu/artworks/${id}`;

/** Paintings cycled behind the opening, in order. */
export const openingArt: Artwork[] = [
    {
        image: twoPoplars,
        artist: 'Vasily Kandinsky',
        title: 'Landscape with Two Poplars',
        date: '1912',
        museum: AIC,
        source: aic(8980)
    },
    {
        image: bewitchedMill,
        artist: 'Franz Marc',
        title: 'The Bewitched Mill',
        date: '1913',
        museum: AIC,
        source: aic(9021),
        focus: 'center 55%'
    },
    {
        image: greenCenter,
        artist: 'Vasily Kandinsky',
        title: 'Painting with Green Center',
        date: '1913',
        museum: AIC,
        source: aic(8987)
    },
    {
        image: cashEntry,
        artist: 'Marsden Hartley',
        title: 'Landscape No. 3, Cash Entry Mines, New Mexico',
        date: '1920',
        museum: AIC,
        source: aic(65937)
    },
    {
        image: bayOfMarseille,
        artist: 'Paul Cézanne',
        title: "The Bay of Marseille, Seen from L'Estaque",
        date: 'c. 1885',
        museum: AIC,
        source: aic(16487)
    }
];

export const millineryArt: Artwork = {
    image: millinery,
    alt: 'A milliner seated at a table, turning a hat in her hands, with finished hats on stands in the foreground.',
    artist: 'Edgar Degas',
    title: 'The Millinery Shop',
    date: '1879–86',
    museum: AIC,
    source: aic(14572)
};

const MET = 'The Metropolitan Museum of Art';
const met = (id: number) =>
    `https://www.metmuseum.org/art/collection/search/${id}`;

export const shoesArt: Artwork = {
    image: shoes,
    alt: 'A pair of worn leather boots with loose laces, on a floor of pink and ochre tiles.',
    artist: 'Vincent van Gogh',
    title: 'Shoes',
    date: '1888',
    museum: MET,
    source: met(436533)
};

export const applesArt: Artwork = {
    image: apples,
    alt: 'Red and yellow apples resting in two loose groups on a table, against a muted grey-green ground.',
    artist: 'Paul Cézanne',
    title: 'Apples',
    date: '1878–79',
    museum: MET,
    source: met(435866)
};

export const sunflowersArt: Artwork = {
    image: sunflowers,
    alt: 'Two cut sunflower heads on a vivid blue ground, one showing its seeds, the other turned away to show its back.',
    artist: 'Vincent van Gogh',
    title: 'Sunflowers',
    date: '1887',
    museum: MET,
    source: met(436524)
};

export const asparagusArt: Artwork = {
    image: asparagus,
    alt: 'A bundle of white asparagus tied with string on a copper plate, beside a dark green jug and a few loose spears, against a dark background.',
    artist: 'Philippe Rousseau',
    title: 'Still Life with Asparagus',
    date: 'c. 1880',
    museum: 'Cleveland Museum of Art',
    source: 'https://www.clevelandart.org/art/1980.284'
};
