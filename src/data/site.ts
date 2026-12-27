// Page content, as written in the Figma design. Edit this file to update the site.
import type { ImageMetadata } from 'astro';
import classicCookies from '../assets/images/classic-chocochip-cookies.jpg';
import doubleCookies from '../assets/images/double-chocochip-cookies.jpg';
import plumCake from '../assets/images/loaded-plum-cake.jpg';
import pineappleJar from '../assets/images/pineapple-jar-cake.jpg';
import cherryJar from '../assets/images/cherry-jar-cake.jpg';
import blueberryJar from '../assets/images/blueberry-jar-cake.jpg';
import fudgyBrownie from '../assets/images/fudgy-chocolate-brownie.jpg';
import cakeyWalnutBrownie from '../assets/images/cakey-walnut-brownie.jpg';
import walnutBrownies from '../assets/images/walnut-chocolate-brownies.jpg';
import hazelnutBrownies from '../assets/images/hazelnut-chocolate-brownies.jpg';
import heroClassic from '../assets/images/hero-classic-chocochip-cookies.jpg';
import heroDouble from '../assets/images/hero-double-chocochip-cookies.jpg';
import heroPlum from '../assets/images/hero-loaded-plum-cake.jpg';

export const links = {
  instagram: 'https://www.instagram.com/crumbelina.in', // from the designer
  facebook: 'https://www.facebook.com/profile.php?id=61597168242446',
  fullMenu: '/menu/', // product list page
  storyVideo: '', // optional: adds a play button to "Our Story" (hidden in the current design)
};

export const nav = [
  { label: 'Treats', href: '/#treats' },
  { label: 'Our Story', href: '/#our-story' },
  { label: 'Contact', href: '/#contact' },
];

export const highlights = [
  'Baked fresh daily',
  'Small-batch recipes',
  'Real chocolate, real butter',
  'Made with love',
];

export const categories = ['Cookies', 'Brownies', 'Jar Cakes'] as const;

export interface Product {
  name: string;
  /** Leave out to list the product under "All treats" only. */
  category?: (typeof categories)[number];
  image: ImageMetadata;
  alt: string;
  /** Pack sizes and prices. Leave out to show the product as "Coming soon". */
  packs?: { size: string; price: string }[];
}

export const products: Product[] = [
  {
    name: 'Classic Chocochips cookies',
    category: 'Cookies',
    image: classicCookies,
    alt: 'A stack of golden chocolate chip cookies on baking paper',
    packs: [
      { size: 'Pack of 4', price: '₹130' },
      { size: 'Pack of 10', price: '₹280' },
    ],
  },
  {
    name: 'Double chocochips cookies',
    category: 'Cookies',
    image: doubleCookies,
    alt: 'A stack of dark chocolate cookies topped with chocolate chips',
    packs: [
      { size: 'Pack of 4', price: '₹150' },
      { size: 'Pack of 10', price: '₹320' },
    ],
  },
  {
    name: 'Loaded plum cake',
    image: plumCake,
    alt: 'A sliced plum cake topped with cashews, almonds and cherries',
    packs: [
      { size: '1 Plum cake', price: '₹450' },
      { size: '2 Plum cake', price: '₹880' },
    ],
  },
  {
    name: 'Pineapple Jar cake',
    category: 'Jar Cakes',
    image: pineappleJar,
    alt: 'A jar layered with sponge, cream and pineapple',
  },
  {
    name: 'Cherry Jar Cake',
    category: 'Jar Cakes',
    image: cherryJar,
    alt: 'A jar layered with chocolate sponge, cream and cherries',
  },
  {
    name: 'Blue Berry Jar Cake',
    category: 'Jar Cakes',
    image: blueberryJar,
    alt: 'A jar layered with sponge, cream and blueberries',
  },
  {
    name: 'Fudgy chocolate Brownie',
    category: 'Brownies',
    image: fudgyBrownie,
    alt: 'Fudgy chocolate brownies with sea salt on baking paper',
  },
  {
    name: 'Cakey walnut brownie',
    category: 'Brownies',
    image: cakeyWalnutBrownie,
    alt: 'A thick walnut brownie on baking paper',
  },
  {
    name: 'Walnut chocolate brownies',
    category: 'Brownies',
    image: walnutBrownies,
    alt: 'Chocolate brownies topped with walnuts on baking paper',
  },
  {
    name: 'Hazelnut chocolate brownies',
    category: 'Brownies',
    image: hazelnutBrownies,
    alt: 'Chocolate brownies topped with hazelnuts on baking paper',
  },
];

/** Shown on the home page. */
export const featured = products.slice(0, 3);

/** Desktop hero slider, in order. */
export const heroSlides = [heroClassic, heroDouble, heroPlum].map((image, i) => ({ image, alt: products[i].alt }));

export const contact = {
  // TODO: confirm the address; it looks like a placeholder.
  details: [
    { label: 'Phone / Whatsapp', value: '+91 7838365175' },
    { label: 'Email', value: 'support@crumbelina.in' },
    { label: 'Address', value: '7th sector, gurugram' },
    { label: 'Opening Hours', value: '11am to 10pm' },
  ],
  hours: '11am to 10pm',
};
