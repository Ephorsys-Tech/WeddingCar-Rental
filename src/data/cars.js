import bmwX1Img from '../assets/cars/bmw-x1.jpg';
import bmw3SeriesImg from '../assets/cars/bmw-3-series.jpg';
import jaguarXfImg from '../assets/cars/jaguar-xf.jpg';
import audiBaraatImg from '../assets/cars/audi-baraat.jpg';
import audiQ7Img from '../assets/cars/audi-q7.jpg';
import mercedesSedanImg from '../assets/cars/mercedes-sedan.jpg';
import audiA5CabrioletImg from '../assets/cars/audi-a5-cabriolet.jpg';
import audiA4SunsetImg from '../assets/cars/audi-a4-sunset.jpg';
import vintageRoyalImg from '../assets/cars/vintage-royal.jpg';
import defenderImg from '../assets/cars/defender.jpg';

export const CAR_CATEGORIES = [
  'All Cars',
  'Luxury Sedans',
  'Premium Cars',
  'Vintage Cars',
  'SUVs',
];

export const CARS = [
  {
    id: 'jaguar-xf',
    name: 'Jaguar XF Bridal Edition',
    category: 'Premium Cars',
    passengers: 4,
    priceNote: 'Chauffeur Included',
    featured: true,
    image: jaguarXfImg,
    description:
      'Commanding pearl-white Jaguar XF adorned with fresh floral garlands and bespoke ribbon styling for an unforgettable wedding entrance.',
    highlights: ['Fresh Floral Styling', 'White-Glove Chauffeur'],
  },
  {
    id: 'audi-a5-cabriolet',
    name: 'Audi A5 Cabriolet',
    category: 'Premium Cars',
    passengers: 4,
    priceNote: 'Chauffeur Included',
    featured: true,
    image: audiA5CabrioletImg,
    description:
      'Sleek luxury convertible with a signature burgundy soft-top and rose bouquet hood arrangement—crafted for showstopping couple entries.',
    highlights: ['Convertible Luxury', 'Rose Hood Bouquet'],
  },
  {
    id: 'land-rover-defender',
    name: 'Land Rover Defender',
    category: 'SUVs',
    passengers: 4,
    priceNote: 'Chauffeur Included',
    featured: true,
    image: defenderImg,
    description:
      'Bold white Land Rover Defender dressed in royal tulle and vibrant florals—the ultimate statement SUV for grand groom entries.',
    highlights: ['Royal Groom Entry', 'Custom Tulle & Florals'],
  },
  {
    id: 'mercedes-e-class',
    name: 'Mercedes-Benz E-Class',
    category: 'Luxury Sedans',
    passengers: 4,
    priceNote: 'Chauffeur Included',
    featured: true,
    image: mercedesSedanImg,
    description:
      'Timeless white Mercedes-Benz sedan with plush rear comfort, pink ribbon drapery, and coordinated side-door floral accents.',
    highlights: ['Plush Rear Lounge', 'Full Floral Drapery'],
  },
  {
    id: 'bmw-3-series',
    name: 'BMW 3 Series M Sport',
    category: 'Luxury Sedans',
    passengers: 4,
    priceNote: 'Chauffeur Included',
    featured: true,
    image: bmw3SeriesImg,
    description:
      'Sporty executive elegance in crisp alpine white with lavender tulle and handcrafted hood bouquet for modern wedding celebrations.',
    highlights: ['M Sport Styling', 'Bespoke Bouquet'],
  },
  {
    id: 'vintage-royal-open-car',
    name: 'Royal Heritage Vintage Open Car',
    category: 'Vintage Cars',
    passengers: 4,
    priceNote: 'Chauffeur Included',
    featured: true,
    image: vintageRoyalImg,
    description:
      'Classic white-and-gold open-top heritage car decorated with vibrant blooms and satin ribbons for fairy-tale baraat and bridal arrivals.',
    highlights: ['Open-Top Heritage', 'Royal Gold Accents'],
  },
  {
    id: 'audi-a4-sunset',
    name: 'Audi A4 Wedding Edition',
    category: 'Luxury Sedans',
    passengers: 4,
    priceNote: 'Chauffeur Included',
    featured: false,
    image: audiA4SunsetImg,
    description:
      'Refined white Audi A4 styled with vibrant orchid and marigold garlands, ideal for ceremonial processions and golden-hour portraits.',
    highlights: ['Orchid & Rose Garland', 'Punctual Chauffeur'],
  },
  {
    id: 'audi-baraat-sunroof',
    name: 'Audi A6 Sunroof Baraat Edition',
    category: 'Luxury Sedans',
    passengers: 4,
    priceNote: 'Chauffeur Included',
    featured: false,
    image: audiBaraatImg,
    description:
      'Sunroof-equipped white Audi sedan tailored for royal groom baraat processions, paired with vibrant floral hood styling.',
    highlights: ['Sunroof Groom Entry', 'Baraat Ready'],
  },
  {
    id: 'audi-q7',
    name: 'Audi Q7 Luxury SUV',
    category: 'SUVs',
    passengers: 6,
    priceNote: 'Chauffeur Included',
    featured: false,
    image: audiQ7Img,
    description:
      'Spacious 6-passenger flagship Audi Q7 offering effortless VIP family comfort, elevated stance, and serene highway cruising.',
    highlights: ['6-Seater VIP Comfort', 'Custom Decor Ready'],
  },
  {
    id: 'bmw-x1',
    name: 'BMW X1 Wedding Edition',
    category: 'SUVs',
    passengers: 4,
    priceNote: 'Chauffeur Included',
    featured: false,
    image: bmwX1Img,
    description:
      'Crisp white BMW X1 dressed with golden tulle bows and fresh red-and-yellow floral garlands for joyful family and couple arrivals.',
    highlights: ['Golden Tulle Decor', 'Compact Luxury SUV'],
  },
];
