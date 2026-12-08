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
import hyundaiVernaImg from '../assets/cars/hyundai-verna.jpg';
import mahindraXuv700Img from '../assets/cars/mahindra-xuv700.jpg';
import discoveryImg from '../assets/cars/land-rover-discovery.jpg';
import audiQ3Img from '../assets/cars/audi-q3.jpg';
import audiA3CabrioletImg from '../assets/cars/audi-a3-cabriolet.jpg';
import audiS3Img from '../assets/cars/audi-s3.jpg';
import fortunerLegenderImg from '../assets/cars/toyota-fortuner-legender.jpg';

export const CAR_CATEGORIES = [
  'All Cars',
  'Luxury Sedans',
  'Premium Cars',
  'Vintage Cars',
  'SUVs',
];

export const CARS = [
  {
    id: 'audi-a4-new-look',
    name: 'Audi A4 New Look',
    category: 'Luxury Sedans',
    passengers: 4,
    price: '₹22,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: true,
    image: audiA4SunsetImg,
    imagePosition: 'center',
    description:
      'Signature pearl-white Audi A4 New Look adorned with vibrant orchid and marigold garlands—our flagship wedding arrival favorite.',
    highlights: ['Orchid & Rose Garland', 'Signature Look'],
  },
  {
    id: 'jaguar-xf',
    name: 'Jaguar XF',
    category: 'Premium Cars',
    passengers: 4,
    price: '₹28,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: true,
    image: jaguarXfImg,
    imagePosition: 'center 62%',
    description:
      'Commanding pearl-white Jaguar XF adorned with fresh floral garlands and bespoke ribbon styling for an unforgettable wedding entrance.',
    highlights: ['Fresh Floral Styling', 'White-Glove Chauffeur'],
  },
  {
    id: 'audi-a5-cabriolet',
    name: 'Audi A5 Convertible',
    category: 'Premium Cars',
    passengers: 4,
    price: '₹50,000',
    priceNote: 'Bhubaneswar • 2 km',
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
    price: '₹60,000',
    priceNote: 'Bhubaneswar • 2 km',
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
    price: '₹28,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: true,
    image: mercedesSedanImg,
    description:
      'Timeless white Mercedes-Benz sedan with plush rear comfort, pink ribbon drapery, and coordinated side-door floral accents.',
    highlights: ['Plush Rear Lounge', 'Full Floral Drapery'],
  },
  {
    id: 'bmw-3-series',
    name: 'BMW 330Li',
    category: 'Luxury Sedans',
    passengers: 4,
    price: '₹28,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: true,
    image: bmw3SeriesImg,
    imagePosition: 'center 80%',
    description:
      'Sporty executive elegance in crisp alpine white with lavender tulle and handcrafted hood bouquet for modern wedding celebrations.',
    highlights: ['M Sport Styling', 'Bespoke Bouquet'],
  },
  {
    id: 'vintage-royal-open-car',
    name: 'RR Vintage Open Car',
    category: 'Vintage Cars',
    passengers: 4,
    price: '₹30,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: true,
    image: vintageRoyalImg,
    imagePosition: 'center 72%',
    description:
      'Classic white-and-gold open-top heritage car decorated with vibrant blooms and satin ribbons for fairy-tale baraat and bridal arrivals.',
    highlights: ['Open-Top Heritage', 'Royal Gold Accents'],
  },
  {
    id: 'audi-baraat-sunroof',
    name: 'Audi A6 Sunroof Edition',
    category: 'Luxury Sedans',
    passengers: 4,
    price: '₹24,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: false,
    image: audiBaraatImg,
    imagePosition: 'center 40%',
    description:
      'Sunroof-equipped white Audi sedan tailored for royal groom baraat processions, paired with vibrant floral hood styling.',
    highlights: ['Sunroof Groom Entry', 'Baraat Ready'],
  },
  {
    id: 'audi-q7',
    name: 'Audi Q7 Luxury SUV',
    category: 'SUVs',
    passengers: 6,
    price: '₹45,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: false,
    image: audiQ7Img,
    imagePosition: 'center 72%',
    description:
      'Spacious 6-passenger flagship Audi Q7 offering effortless VIP family comfort, elevated stance, and serene highway cruising.',
    highlights: ['6-Seater VIP Comfort', 'Custom Decor Ready'],
  },
  {
    id: 'bmw-x1',
    name: 'BMW X1 Wedding Edition',
    category: 'SUVs',
    passengers: 4,
    price: '₹25,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: false,
    image: bmwX1Img,
    imagePosition: 'center 72%',
    description:
      'Crisp white BMW X1 dressed with golden tulle bows and fresh red-and-yellow floral garlands for joyful family and couple arrivals.',
    highlights: ['Golden Tulle Decor', 'Compact Luxury SUV'],
  },
  {
    id: 'land-rover-discovery',
    name: 'Land Rover / Range Rover SUV',
    category: 'SUVs',
    passengers: 5,
    price: '₹30,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: false,
    image: discoveryImg,
    imagePosition: 'center 68%',
    description:
      'Commanding pearl-white Land Rover Discovery Sport offering poised British SUV elegance and spacious comfort for groom and VIP arrivals.',
    highlights: ['British Luxury SUV', 'Spacious Cabin'],
  },
  {
    id: 'toyota-fortuner-legender',
    name: 'Toyota Fortuner Legender',
    category: 'SUVs',
    passengers: 7,
    price: '₹25,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: false,
    image: fortunerLegenderImg,
    imagePosition: 'center 58%',
    description:
      'Dual-tone pearl-white Fortuner Legender with signature sequential LEDs—a commanding choice for royal baraat processions and VIP family travel.',
    highlights: ['7-Seater Legender', 'Bold Groom Entry'],
  },
  {
    id: 'audi-q3',
    name: 'Audi Q3 Wedding Edition',
    category: 'SUVs',
    passengers: 4,
    price: '₹20,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: false,
    image: audiQ3Img,
    imagePosition: 'center 72%',
    description:
      'Refined white Audi Q3 styled with vibrant red tulle bows and fresh marigold-and-rose floral arrangements for auspicious wedding arrivals.',
    highlights: ['Red Tulle & Florals', 'Compact Luxury SUV'],
  },
  {
    id: 'mahindra-xuv700',
    name: 'Mahindra XUV700',
    category: 'SUVs',
    passengers: 7,
    price: '₹15,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: false,
    image: mahindraXuv700Img,
    imagePosition: 'center 60%',
    description:
      'Feature-rich white XUV700 with panoramic skyroof and plush 7-passenger seating for comfortable family and wedding guest transfers.',
    highlights: ['7-Seater Comfort', 'Panoramic Skyroof'],
  },
  {
    id: 'hyundai-verna',
    name: 'New Hyundai Verna',
    category: 'Luxury Sedans',
    passengers: 4,
    price: '₹7,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: false,
    image: hyundaiVernaImg,
    imagePosition: 'center 75%',
    description:
      'Brand-new pearl-white Hyundai Verna featuring a futuristic horizon LED light bar and refined cabin for stylish wedding and guest travel.',
    highlights: ['Horizon LED Styling', 'Showroom Fresh'],
  },
  {
    id: 'audi-a3-cabriolet',
    name: 'Audi A3 Convertible',
    category: 'Premium Cars',
    passengers: 4,
    price: '₹40,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: false,
    image: audiA3CabrioletImg,
    imagePosition: 'center 70%',
    description:
      'Open-top white Audi A3 convertible with rich tan leather interior, pink tulle ribbon, and fresh rose bouquet for sunlit grand entries.',
    highlights: ['Open-Top Convertible', 'Tan Leather Interior'],
  },
  {
    id: 'audi-s3-sedan',
    name: 'Audi A3 / S3 Sedan',
    category: 'Luxury Sedans',
    passengers: 4,
    price: '₹18,000',
    priceNote: 'Bhubaneswar • 2 km',
    featured: false,
    image: audiS3Img,
    imagePosition: 'center',
    description:
      'Sleek alpine-white Audi S3 Quattro featuring a panoramic black roof and sporty stance—ideal for modern groom entries and pre-wedding shoots.',
    highlights: ['Quattro Performance', 'Panoramic Black Roof'],
  },
];
