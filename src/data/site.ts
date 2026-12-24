// Page content, as written in the Figma design. Edit this file to update the site.
import type { ImageMetadata } from 'astro';
import cookie from '../assets/images/choco-chunk-cookie.jpg';
import brownie from '../assets/images/hazelnut-brownie.jpg';
import cupcake from '../assets/images/cream-swirl-cupcake.jpg';

export const links = {
  instagram: 'https://www.instagram.com/crumbelina.in', // from the designer
  facebook: '', // TODO: Facebook page URL (not given in the design)
  fullMenu: '/menu/', // TODO: "Coming soon" page for now; replace with the real menu
  storyVideo: '', // TODO: "Our Story" video URL (not given in the design)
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

export interface Product {
  name: string;
  description: string;
  price: string;
  image: ImageMetadata;
  alt: string;
  /** Tailwind classes reproducing the crop used in the design (mobile, then desktop). */
  crop: string;
}

export const products: Product[] = [
  {
    name: 'Choco Chunk Cookie',
    description: 'Golden edges, gooey Centre, big chocolate chunks.',
    price: '₹99',
    image: cookie,
    alt: 'A stack of chocolate chunk cookies on a pink background',
    crop: 'object-center lg:object-[50%_47%]',
  },
  {
    name: 'Fudgy Hazelnut Brownie',
    description: 'Dense, rich and topped with crunchy hazelnuts.',
    price: '₹189',
    image: brownie,
    alt: 'A square hazelnut brownie on a white plate with a black spoon',
    crop: 'object-[50%_33%] lg:object-[50%_29%] lg:origin-[50%_29%] lg:scale-[1.136]',
  },
  {
    name: 'Cream Swirl Cupcake',
    description: 'Soft chocolate sponge with a fluffy vanilla swirl.',
    price: '₹199',
    image: cupcake,
    alt: 'Cupcakes topped with tall blue swirls of cream',
    crop: 'object-center',
  },
];

export const contact = {
  // TODO: confirm the email and address; they look like placeholders.
  details: [
    { label: 'Phone / Whatsapp', value: '+91 7838365175' },
    { label: 'Email', value: 'crumbelina@support.com' },
    { label: 'Address', value: '7th sector, gurugram' },
    { label: 'Opening Hours', value: '11am to 10pm' },
  ],
  hours: '11am to 10pm',
};
