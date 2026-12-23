import type { ImageMetadata } from 'astro';
import twoPoplars from '../assets/art/two-poplars.jpg';
import greenCenter from '../assets/art/green-center.jpg';
import cashEntry from '../assets/art/cash-entry.jpg';
import darkMountain from '../assets/art/dark-mountain.jpg';
import shoes from '../assets/art/shoes.jpg';
import millinery from '../assets/art/millinery.jpg';
import apples from '../assets/art/apples.jpg';
import grandeJatte from '../assets/art/grande-jatte.jpg';
import appleSeller from '../assets/art/apple-seller.jpg';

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

export const millineryArt: Artwork = {
    image: millinery,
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
    artist: 'Vincent van Gogh',
    title: 'Shoes',
    date: '1888',
    museum: MET,
    source: met(436533)
};

export const applesArt: Artwork = {
    image: apples,
    artist: 'Paul Cézanne',
    title: 'Apples',
    date: '1878–79',
    museum: MET,
    source: met(435866)
};

export const grandeJatteArt: Artwork = {
    image: grandeJatte,
    artist: 'Georges Seurat',
    title: 'Study for “A Sunday on La Grande Jatte”',
    date: '1884',
    museum: MET,
    source: met(437658)
};

export const appleSellerArt: Artwork = {
    image: appleSeller,
    artist: 'Pierre-Auguste Renoir',
    title: 'The Apple Seller',
    date: 'c. 1890',
    museum: 'Cleveland Museum of Art',
    source: 'https://www.clevelandart.org/art/1958.47'
};
