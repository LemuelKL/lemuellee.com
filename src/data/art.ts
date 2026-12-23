import type { ImageMetadata } from 'astro';
import twoPoplars from '../assets/art/two-poplars.jpg';
import greenCenter from '../assets/art/green-center.jpg';
import cashEntry from '../assets/art/cash-entry.jpg';
import darkMountain from '../assets/art/dark-mountain.jpg';
import rainyDay from '../assets/art/rainy-day.jpg';
import millinery from '../assets/art/millinery.jpg';
import philosopher from '../assets/art/philosopher.jpg';
import aquarium from '../assets/art/aquarium.jpg';
import saintLazare from '../assets/art/saint-lazare.jpg';

/**
 * Every image here was checked as public domain / CC0 on the museum's own
 * object page (`source`) before download. Images are trimmed of photo borders.
 *
 * Copyright note: US museums mark works by US law. Picasso stays in UK
 * copyright until the end of 2043, so none of his work is used here.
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
        image: darkMountain,
        artist: 'Marsden Hartley',
        title: 'The Dark Mountain',
        date: '1909',
        museum: AIC,
        source: aic(65908)
    }
];

export const rainyDayArt: Artwork = {
    image: rainyDay,
    artist: 'Gustave Caillebotte',
    title: 'Paris Street; Rainy Day',
    date: '1877',
    museum: AIC,
    source: aic(20684)
};

export const millineryArt: Artwork = {
    image: millinery,
    artist: 'Edgar Degas',
    title: 'The Millinery Shop',
    date: '1879–86',
    museum: AIC,
    source: aic(14572)
};

export const philosopherArt: Artwork = {
    image: philosopher,
    artist: 'Édouard Manet',
    title: 'Beggar with a Duffle Coat (Philosopher)',
    date: '1865–67',
    museum: AIC,
    source: aic(95183)
};

export const aquariumArt: Artwork = {
    image: aquarium,
    artist: 'Henri Matisse',
    title: 'Woman before an Aquarium',
    date: '1921–23',
    museum: AIC,
    source: aic(27984)
};

export const saintLazareArt: Artwork = {
    image: saintLazare,
    artist: 'Claude Monet',
    title: 'Arrival of the Normandy Train, Gare Saint-Lazare',
    date: '1877',
    museum: AIC,
    source: aic(16571)
};
