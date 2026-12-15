import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import ffmpegPath from 'ffmpeg-static';

const SOURCE_ROOT = path.resolve('./Shankar Travels/Shankar Travels');
const PHOTOS_DIR = path.join(SOURCE_ROOT, 'Photos');
const VIDEOS_DIR = path.join(SOURCE_ROOT, 'Videos');
const OUT_PHOTOS = path.resolve('./public/media/photos');
const OUT_THUMBS = path.resolve('./public/media/thumbs');
const OUT_BRAND = path.resolve('./public/media/brand');
const OUT_VIDEOS = path.resolve('./public/media/videos');

fs.mkdirSync(OUT_PHOTOS, { recursive: true });
fs.mkdirSync(OUT_THUMBS, { recursive: true });
fs.mkdirSync(OUT_BRAND, { recursive: true });
fs.mkdirSync(OUT_VIDEOS, { recursive: true });

// Complete 129-photo classification verified visually from contact sheets & high-res inspection
const PHOTO_SPECS = {
  // --- BRAND LOGOS ---
  '0062': { category: 'brand', vehicleName: 'Shankar Travels Logo Badge', view: 'logo', slug: 'shankar-travels-logo-badge', excludeFromGallery: true },
  '0158': { category: 'brand', vehicleName: 'Shankar Travels Wordmark Logo', view: 'logo', slug: 'shankar-travels-wordmark', excludeFromGallery: true },
  '0159': { category: 'brand', vehicleName: 'Shankar Travels Road Emblem', view: 'logo', slug: 'shankar-travels-road-logo', excludeFromGallery: true, needsReview: true, reviewNote: 'Alternate concept logo with supercar background' },
  '0157': { category: 'excluded', vehicleName: 'SC Shankar Luxury Self Driving Cars Logo', view: 'logo', slug: 'excluded-sc-logo', excludeFromGallery: true, needsReview: true, reviewNote: 'Separate "Self Driving Cars" brand logo — excluded from main site' },

  // --- MARKETING POSTERS (excluded from gallery & hero) ---
  '0136': { category: 'excluded', vehicleName: 'Marketing Poster (Shankar Cabs)', view: 'poster', slug: 'excluded-poster-0136', excludeFromGallery: true, needsReview: true, reviewNote: 'Poster contains an unconfirmed secondary phone number and Ramalayam address — excluded' },
  '0153': { category: 'excluded', vehicleName: 'Marketing Poster (Shankar Travels)', view: 'poster', slug: 'excluded-poster-0153', excludeFromGallery: true, needsReview: true, reviewNote: 'Poster lists Gandhi Nagar 530048 address — excluded' },
  '0155': { category: 'excluded', vehicleName: 'Marketing Poster (SC Self Driving)', view: 'poster', slug: 'excluded-poster-0155', excludeFromGallery: true, needsReview: true, reviewNote: 'Poster for SC Self Driving brand — excluded' },
  '0156': { category: 'excluded', vehicleName: 'Marketing Poster (AI Supercar)', view: 'poster', slug: 'excluded-poster-0156', excludeFromGallery: true, needsReview: true, reviewNote: 'Promotional text poster with AI supercar — excluded' },

  // --- CARS (Dzire, Amaze, Baleno, Ertiga) ---
  '0036': { category: 'cars', vehicleName: 'Maruti Suzuki Dzire / Ciaz (White)', view: 'exterior', slug: 'maruti-sedan-white-front', needsReview: true, reviewNote: 'White Maruti sedan (AP39WT0976) — styled grille resembles Ciaz/custom Dzire; confirm exact model' },
  '0130': { category: 'cars', vehicleName: 'Maruti Suzuki Dzire / Ciaz (White)', view: 'exterior', slug: 'maruti-sedan-white-front-02', needsReview: true, reviewNote: 'Same white Maruti sedan style as WA0036; confirm Dzire vs Ciaz' },
  '0056': { category: 'cars', vehicleName: 'Maruti Suzuki Dzire', view: 'exterior', slug: 'dzire-grey-front' },
  '0091': { category: 'cars', vehicleName: 'Maruti Suzuki Dzire', view: 'exterior', slug: 'dzire-silver-coastal-01', useForHero: true },
  '0092': { category: 'cars', vehicleName: 'Maruti Suzuki Dzire', view: 'exterior', slug: 'dzire-silver-coastal-02' },
  '0109': { category: 'cars', vehicleName: 'Maruti Suzuki Dzire', view: 'exterior', slug: 'dzire-silver-coastal-03', needsReview: true, reviewNote: 'Shows temporary registration plate T0225KL1369C instead of Shankar Travels plate' },
  '0115': { category: 'cars', vehicleName: 'Maruti Suzuki Dzire', view: 'exterior', slug: 'dzire-silver-coastal-04' },

  '0066': { category: 'cars', vehicleName: 'Honda Amaze', view: 'exterior', slug: 'amaze-white-side-01' },
  '0067': { category: 'cars', vehicleName: 'Honda Amaze', view: 'exterior', slug: 'amaze-white-front-02' },
  '0068': { category: 'cars', vehicleName: 'Honda Amaze', view: 'exterior', slug: 'amaze-white-profile-03' },

  '0094': { category: 'cars', vehicleName: 'Maruti Suzuki Baleno', view: 'exterior', slug: 'baleno-blue-side-01' },
  '0117': { category: 'cars', vehicleName: 'Maruti Suzuki Baleno', view: 'exterior', slug: 'baleno-blue-rear-02' },
  '0121': { category: 'cars', vehicleName: 'Maruti Suzuki Baleno', view: 'exterior', slug: 'baleno-blue-front-03' },

  '0057': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'exterior', slug: 'ertiga-white-angle-01' },
  '0058': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'exterior', slug: 'ertiga-white-angle-02' },
  '0059': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'exterior', slug: 'ertiga-white-side-03' },
  '0060': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'exterior', slug: 'ertiga-white-side-04' },
  '0061': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'exterior', slug: 'ertiga-white-rear-05' },
  '0069': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'exterior', slug: 'ertiga-silver-side-06' },
  '0070': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'exterior', slug: 'ertiga-silver-rear-07' },
  '0071': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'exterior', slug: 'ertiga-silver-angle-08' },
  '0072': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'exterior', slug: 'ertiga-silver-front-09' },
  '0078': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'exterior', slug: 'ertiga-white-trees-10', useForHero: true },
  '0079': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'exterior', slug: 'ertiga-white-palms-11' },
  '0081': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'exterior', slug: 'ertiga-white-road-12' },
  '0085': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'exterior', slug: 'ertiga-white-front-13' },
  '0152': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'exterior', slug: 'ertiga-white-palms-14' },
  '0146': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'interior', slug: 'ertiga-leather-interior-01' },
  '0147': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'interior', slug: 'ertiga-leather-interior-02' },
  '0148': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'interior', slug: 'ertiga-leather-interior-03' },
  '0149': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'interior', slug: 'ertiga-leather-door-04' },
  '0151': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'interior', slug: 'ertiga-leather-interior-05' },
  '0134': { category: 'cars', vehicleName: 'Maruti Suzuki Ertiga', view: 'interior', slug: 'ertiga-tan-bench-interior-06', needsReview: true, reviewNote: 'Tan quilted leather rear bench — appears to be Ertiga/Innova MUV interior; confirm exact vehicle' },

  // --- SUV / MUV (Brezza, Fronx, Grand Vitara, Creta, Scorpio, Kia Carens, Innova, XUV700) ---
  '0073': { category: 'suv-muv', vehicleName: 'Maruti Suzuki Brezza', view: 'exterior', slug: 'brezza-white-side-01' },
  '0074': { category: 'suv-muv', vehicleName: 'Maruti Suzuki Brezza', view: 'exterior', slug: 'brezza-white-front-02' },
  '0076': { category: 'suv-muv', vehicleName: 'Maruti Suzuki Brezza', view: 'exterior', slug: 'brezza-white-angle-03' },
  '0080': { category: 'suv-muv', vehicleName: 'Maruti Suzuki Brezza', view: 'exterior', slug: 'brezza-white-rear-04' },

  '0075': { category: 'suv-muv', vehicleName: 'Maruti Suzuki Fronx', view: 'exterior', slug: 'fronx-white-angle-01', needsReview: true, reviewNote: 'Identified visually as Maruti Suzuki Fronx (Nexa crossover), distinct from Brezza' },
  '0077': { category: 'suv-muv', vehicleName: 'Maruti Suzuki Fronx', view: 'exterior', slug: 'fronx-white-showroom-02', needsReview: true, reviewNote: 'Identified visually as Maruti Suzuki Fronx in Nexa showroom' },
  '0093': { category: 'suv-muv', vehicleName: 'Maruti Suzuki Fronx', view: 'exterior', slug: 'fronx-white-front-03', needsReview: true, reviewNote: 'Identified visually as Maruti Suzuki Fronx' },

  '0063': { category: 'suv-muv', vehicleName: 'Maruti Suzuki Grand Vitara', view: 'exterior', slug: 'grand-vitara-silver-angle-01', needsReview: true, reviewNote: 'Identified visually as Maruti Suzuki Grand Vitara (showroom)' },
  '0064': { category: 'suv-muv', vehicleName: 'Maruti Suzuki Grand Vitara', view: 'exterior', slug: 'grand-vitara-silver-rear-02', needsReview: true, reviewNote: 'GRAND VITARA badge visible on tailgate' },
  '0065': { category: 'suv-muv', vehicleName: 'Maruti Suzuki Grand Vitara', view: 'exterior', slug: 'grand-vitara-silver-front-03', needsReview: true, reviewNote: 'Identified visually as Maruti Suzuki Grand Vitara (showroom)' },

  '0052': { category: 'suv-muv', vehicleName: 'Hyundai Creta', view: 'exterior', slug: 'creta-white-front-01' },
  '0053': { category: 'suv-muv', vehicleName: 'Hyundai Creta', view: 'exterior', slug: 'creta-white-angle-02' },

  '0054': { category: 'suv-muv', vehicleName: 'Mahindra XUV700', view: 'exterior', slug: 'xuv700-navy-rain-01' },
  '0055': { category: 'suv-muv', vehicleName: 'Mahindra XUV700', view: 'exterior', slug: 'xuv700-navy-showroom-02' },

  '0088': { category: 'suv-muv', vehicleName: 'Kia Carens', view: 'exterior', slug: 'kia-carens-grey-front-01' },
  '0090': { category: 'suv-muv', vehicleName: 'Kia Carens', view: 'exterior', slug: 'kia-carens-grey-rear-02' },
  '0095': { category: 'suv-muv', vehicleName: 'Kia Carens', view: 'exterior', slug: 'kia-carens-grey-side-03' },

  '0086': { category: 'suv-muv', vehicleName: 'Toyota Innova Crysta', view: 'exterior', slug: 'innova-crysta-white-front-01' },
  '0089': { category: 'suv-muv', vehicleName: 'Toyota Innova Crysta', view: 'exterior', slug: 'innova-crysta-white-rear-02' },
  '0122': { category: 'suv-muv', vehicleName: 'Toyota Innova', view: 'exterior', slug: 'innova-white-angle-03' },

  '0124': { category: 'suv-muv', vehicleName: 'Mahindra Scorpio-N', view: 'exterior', slug: 'scorpio-n-white-hills-01', useForHero: true },

  // --- LUXURY & PREMIUM (Fortuner, BMW, Audi, Mahindra Thar) ---
  '0082': { category: 'luxury-premium', vehicleName: 'Toyota Fortuner', view: 'exterior', slug: 'fortuner-white-hills-01', useForHero: true },
  '0120': { category: 'luxury-premium', vehicleName: 'Toyota Fortuner Legender', view: 'exterior', slug: 'fortuner-legender-white-02' },

  '0050': { category: 'luxury-premium', vehicleName: 'BMW X5', view: 'exterior', slug: 'bmw-x5-white-front-01' },
  '0051': { category: 'luxury-premium', vehicleName: 'BMW X7', view: 'exterior', slug: 'bmw-x7-white-front-02' },

  '0119': { category: 'luxury-premium', vehicleName: 'Audi A4 / A6 Sedan', view: 'exterior', slug: 'audi-white-front-01' },
  '0127': { category: 'luxury-premium', vehicleName: 'Audi A4 / A6 Sedan', view: 'exterior', slug: 'audi-white-angle-02', useForHero: true },

  '0083': { category: 'luxury-premium', vehicleName: 'Mahindra Thar', view: 'exterior', slug: 'thar-black-front-01' },
  '0084': { category: 'luxury-premium', vehicleName: 'Mahindra Thar', view: 'exterior', slug: 'thar-black-angle-02' },
  '0087': { category: 'luxury-premium', vehicleName: 'Mahindra Thar', view: 'exterior', slug: 'thar-black-street-03', needsReview: true, reviewNote: 'Top edge has partial shop sign reflection/crop' },
  '0162': { category: 'luxury-premium', vehicleName: 'Mahindra Thar', view: 'exterior', slug: 'thar-black-front-04' },
  '0163': { category: 'luxury-premium', vehicleName: 'Mahindra Thar', view: 'exterior', slug: 'thar-black-side-05' },
  '0164': { category: 'luxury-premium', vehicleName: 'Mahindra Thar', view: 'exterior', slug: 'thar-black-wheel-06' },
  '0165': { category: 'luxury-premium', vehicleName: 'Mahindra Thar', view: 'exterior', slug: 'thar-black-rear-angle-07' },
  '0166': { category: 'luxury-premium', vehicleName: 'Mahindra Thar', view: 'exterior', slug: 'thar-black-front-angle-08' },

  // --- TEMPO TRAVELLER & VANS ---
  '0034': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'exterior', slug: 'tempo-traveller-blue-decals-01', needsReview: true, reviewNote: 'Shows "SLG TRAVELS" decal on side' },
  '0037': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'exterior', slug: 'tempo-traveller-front-garland-02' },
  '0039': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'exterior', slug: 'tempo-traveller-highway-03' },
  '0042': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'exterior', slug: 'tempo-traveller-red-shankar-04', useForHero: true },
  '0044': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'exterior', slug: 'tempo-traveller-front-shankar-05' },
  '0046': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'exterior', slug: 'tempo-traveller-rear-shankar-06' },
  '0104': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'exterior', slug: 'tempo-traveller-rear-synaty-07' },
  '0106': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'exterior', slug: 'tempo-traveller-night-front-08' },
  '0108': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'exterior', slug: 'tempo-traveller-night-lights-09' },
  '0131': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'exterior', slug: 'tempo-traveller-white-front-10' },
  '0143': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'exterior', slug: 'tempo-traveller-rain-front-11' },

  '0033': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'interior', slug: 'tempo-traveller-interior-01', needsReview: true, reviewNote: 'Headrest covers show "SRI SAI DURGA" / "KS TRAVELS"' },
  '0035': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'interior', slug: 'tempo-traveller-interior-02' },
  '0038': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'interior', slug: 'tempo-traveller-interior-03', needsReview: true, reviewNote: 'Headrest covers show "SRI SAI DURGA"' },
  '0040': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'interior', slug: 'tempo-traveller-interior-04' },
  '0041': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'interior', slug: 'tempo-traveller-interior-05' },
  '0043': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'interior', slug: 'tempo-traveller-interior-06' },
  '0045': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'interior', slug: 'tempo-traveller-interior-07' },
  '0049': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'interior', slug: 'tempo-traveller-interior-08' },
  '0128': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'interior', slug: 'tempo-traveller-interior-ambient-09' },
  '0133': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'interior', slug: 'tempo-traveller-interior-luxury-10' },
  '0167': { category: 'tempo-traveller-vans', vehicleName: 'Force Tempo Traveller', view: 'interior', slug: 'tempo-traveller-interior-purple-11' },

  '0099': { category: 'tempo-traveller-vans', vehicleName: 'Force Urbania', view: 'exterior', slug: 'urbania-grey-side-01', useForHero: true },
  '0100': { category: 'tempo-traveller-vans', vehicleName: 'Force Urbania', view: 'exterior', slug: 'urbania-grey-front-02' },
  '0126': { category: 'tempo-traveller-vans', vehicleName: 'Force Urbania', view: 'exterior', slug: 'urbania-grey-profile-03' },

  // --- BUSES ---
  '0096': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'exterior', slug: 'bus-white-front-01' },
  '0097': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'exterior', slug: 'bus-blue-night-side-02', useForHero: true },
  '0098': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'exterior', slug: 'bus-white-windshield-03' },
  '0101': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'exterior', slug: 'bus-white-rear-night-04' },
  '0102': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'exterior', slug: 'bus-white-side-05' },
  '0103': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'exterior', slug: 'bus-white-fuel-station-06' },
  '0105': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'exterior', slug: 'bus-white-depot-07' },
  '0107': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'exterior', slug: 'bus-white-tourist-front-08' },
  '0116': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'exterior', slug: 'bus-white-night-side-09' },
  '0118': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'exterior', slug: 'bus-fleet-night-10' },
  '0123': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'exterior', slug: 'bus-shankar-front-11' },
  '0129': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'exterior', slug: 'bus-white-gold-stripe-12' },
  '0132': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'exterior', slug: 'bus-white-night-red-13' },

  '0110': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-blue-led-01' },
  '0111': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-amber-02' },
  '0112': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-aisle-03' },
  '0113': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-white-seats-04' },
  '0114': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-grey-seats-05' },
  '0125': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-pink-neon-06' },
  '0135': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-night-blue-07' },
  '0137': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-night-cabin-08' },
  '0138': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-black-recliners-09' },
  '0139': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-lit-steps-10' },
  '0140': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-2x2-seating-11' },
  '0141': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-tan-recliners-12' },
  '0142': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-blue-glow-13' },
  '0144': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-ceiling-art-14' },
  '0145': { category: 'buses', vehicleName: 'AC Tourist Coach Bus', view: 'interior', slug: 'bus-interior-warm-lights-15' },
};

const VIDEO_SPECS = [
  {
    sourceFile: 'VID-20261212-WA0047.mp4',
    slug: 'bus-interior-walkthrough-portrait',
    title: 'Luxury Coach Bus Interior Walkthrough',
    category: 'buses',
    orientation: 'portrait',
    durationSec: 15,
    heavyCompress: false,
  },
  {
    sourceFile: 'VID-20261212-WA0048.mp4',
    slug: 'ertiga-tan-leather-interior',
    title: 'Maruti Ertiga Leather Cabin Tour',
    category: 'cars',
    orientation: 'landscape',
    durationSec: 21,
    heavyCompress: false,
  },
  {
    sourceFile: 'VID-20261212-WA0150.mp4',
    slug: 'bus-ambient-lighting-tour',
    title: 'AC Bus Ambient LED Lighting',
    category: 'buses',
    orientation: 'portrait',
    durationSec: 15,
    heavyCompress: false,
  },
  {
    sourceFile: 'VID-20261212-WA0154.mp4',
    slug: 'bus-party-lights-full-tour',
    title: 'Tourist Bus Full Interior & Lighting Tour',
    category: 'buses',
    orientation: 'portrait',
    durationSec: 66,
    heavyCompress: true,
  },
  {
    sourceFile: 'VID-20261212-WA0160.mp4',
    slug: 'bus-seating-cabin-clip-01',
    title: 'Pushback Recliner Seating Preview',
    category: 'buses',
    orientation: 'portrait',
    durationSec: 17,
    heavyCompress: false,
  },
  {
    sourceFile: 'VID-20261212-WA0161.mp4',
    slug: 'bus-seating-cabin-clip-02',
    title: 'Coach Cabin & Luggage Bay Preview',
    category: 'buses',
    orientation: 'portrait',
    durationSec: 20,
    heavyCompress: false,
  },
];

async function processPhotos() {
  const files = fs.readdirSync(PHOTOS_DIR).filter((f) => f.endsWith('.jpg')).sort();
  const entries = [];

  for (const file of files) {
    const code = file.match(/WA(\d+)/)?.[1];
    if (!code || !PHOTO_SPECS[code]) {
      throw new Error(`Missing PHOTO_SPECS entry for ${file}`);
    }
    const spec = PHOTO_SPECS[code];
    const inputPath = path.join(PHOTOS_DIR, file);
    const meta = await sharp(inputPath).rotate().metadata();
    const origW = meta.width || 800;
    const origH = meta.height || 800;
    const orientation = origW > origH ? 'landscape' : origW < origH ? 'portrait' : 'square';

    let publicSrc = '';
    let thumbSrc = '';
    let outW = origW;
    let outH = origH;

    if (spec.category === 'brand') {
      const dest = path.join(OUT_BRAND, `${spec.slug}.webp`);
      const info = await sharp(inputPath)
        .rotate()
        .resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 88 })
        .toFile(dest);
      publicSrc = `/media/brand/${spec.slug}.webp`;
      thumbSrc = publicSrc;
      outW = info.width;
      outH = info.height;
    } else if (spec.category !== 'excluded') {
      const destPhoto = path.join(OUT_PHOTOS, `${spec.slug}.webp`);
      const destThumb = path.join(OUT_THUMBS, `${spec.slug}.webp`);
      const info = await sharp(inputPath)
        .rotate()
        .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(destPhoto);
      await sharp(inputPath)
        .rotate()
        .resize({ width: 480, height: 480, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 76 })
        .toFile(destThumb);
      publicSrc = `/media/photos/${spec.slug}.webp`;
      thumbSrc = `/media/thumbs/${spec.slug}.webp`;
      outW = info.width;
      outH = info.height;
    }

    entries.push({
      id: `wa${code}`,
      code,
      sourceFile: file,
      slug: spec.slug,
      src: publicSrc,
      thumb: thumbSrc,
      category: spec.category,
      vehicleName: spec.vehicleName,
      view: spec.view,
      orientation,
      width: outW,
      height: outH,
      useForHero: Boolean(spec.useForHero),
      excludeFromGallery: Boolean(spec.excludeFromGallery),
      needsReview: Boolean(spec.needsReview),
      reviewNote: spec.reviewNote || null,
    });
  }

  // Also generate favicon/apple-icon PNGs from WA0062 logo
  const logoSrc = path.join(PHOTOS_DIR, 'IMG-20261212-WA0062.jpg');
  await sharp(logoSrc).resize(192, 192, { fit: 'cover' }).png().toFile(path.join(OUT_BRAND, 'icon-192.png'));
  await sharp(logoSrc).resize(512, 512, { fit: 'cover' }).png().toFile(path.join(OUT_BRAND, 'icon-512.png'));

  return entries;
}

function processVideos() {
  const entries = [];
  for (const v of VIDEO_SPECS) {
    const inputPath = path.join(VIDEOS_DIR, v.sourceFile);
    const outMp4 = path.join(OUT_VIDEOS, `${v.slug}.mp4`);
    const outPoster = path.join(OUT_VIDEOS, `${v.slug}-poster.webp`);
    const tmpPoster = path.join(OUT_VIDEOS, `${v.slug}-poster.jpg`);

    // Scale max 720p on long side (or 480p for the 66s video so it stays small & fast)
    const scaleFilter = v.heavyCompress
      ? (v.orientation === 'portrait' ? 'scale=360:-2' : 'scale=-2:360')
      : (v.orientation === 'portrait' ? 'scale=480:-2' : 'scale=-2:720');
    const crf = v.heavyCompress ? '32' : '28';

    execFileSync(ffmpegPath, [
      '-y',
      '-i', inputPath,
      '-vf', scaleFilter,
      '-c:v', 'libx264',
      '-preset', 'medium',
      '-crf', crf,
      '-r', '30',
      '-pix_fmt', 'yuv420p',
      '-movflags', '+faststart',
      '-c:a', 'aac',
      '-b:a', '64k',
      '-ac', '1',
      outMp4,
    ], { stdio: 'pipe' });

    execFileSync(ffmpegPath, [
      '-y',
      '-ss', '00:00:01.5',
      '-i', inputPath,
      '-frames:v', '1',
      '-vf', scaleFilter,
      tmpPoster,
    ], { stdio: 'pipe' });

    const sizeBytes = fs.statSync(outMp4).size;
    entries.push({ ...v, tmpPoster, outPoster, sizeBytes });
  }
  return entries;
}

async function main() {
  console.log('Processing 129 photos...');
  const photos = await processPhotos();
  console.log(`Processed ${photos.length} photos.`);

  console.log('Transcoding 6 videos...');
  const rawVideos = processVideos();
  const videos = [];
  for (const rv of rawVideos) {
    await sharp(rv.tmpPoster).webp({ quality: 80 }).toFile(rv.outPoster);
    fs.unlinkSync(rv.tmpPoster);
    videos.push({
      id: rv.sourceFile.replace('.mp4', '').toLowerCase(),
      sourceFile: rv.sourceFile,
      slug: rv.slug,
      title: rv.title,
      category: rv.category,
      orientation: rv.orientation,
      durationSec: rv.durationSec,
      heavyCompress: rv.heavyCompress,
      clickToLoad: rv.heavyCompress,
      src: `/media/videos/${rv.slug}.mp4`,
      poster: `/media/videos/${rv.slug}-poster.webp`,
      sizeMB: Number((rv.sizeBytes / (1024 * 1024)).toFixed(2)),
    });
  }
  console.log('Videos processed:', videos.map((v) => `${v.slug} (${v.sizeMB} MB)`).join(', '));

  const reviewItems = photos.filter((p) => p.needsReview);
  const manifestSource = `// Auto-generated & visually verified from ./Shankar Travels/Shankar Travels/Photos & Videos
export type VehicleCategorySlug =
  | 'cars'
  | 'suv-muv'
  | 'luxury-premium'
  | 'tempo-traveller-vans'
  | 'buses';

export type MediaPhotoCategory = VehicleCategorySlug | 'brand' | 'excluded';

export interface MediaPhotoEntry {
  id: string;
  code: string;
  sourceFile: string;
  slug: string;
  src: string;
  thumb: string;
  category: MediaPhotoCategory;
  vehicleName: string;
  view: 'exterior' | 'interior' | 'logo' | 'poster';
  orientation: 'landscape' | 'portrait' | 'square';
  width: number;
  height: number;
  useForHero: boolean;
  excludeFromGallery: boolean;
  needsReview: boolean;
  reviewNote: string | null;
}

export interface MediaVideoEntry {
  id: string;
  sourceFile: string;
  slug: string;
  title: string;
  category: VehicleCategorySlug;
  orientation: 'landscape' | 'portrait';
  durationSec: number;
  heavyCompress: boolean;
  clickToLoad: boolean;
  src: string;
  poster: string;
  sizeMB: number;
}

export const MEDIA_PHOTOS: MediaPhotoEntry[] = ${JSON.stringify(photos, null, 2)};

export const MEDIA_VIDEOS: MediaVideoEntry[] = ${JSON.stringify(videos, null, 2)};

// Photos flagged during visual inspection for owner/client review
export const PHOTOS_NEEDING_REVIEW: MediaPhotoEntry[] = MEDIA_PHOTOS.filter((p) => p.needsReview);
`;

  fs.mkdirSync(path.resolve('./src/data'), { recursive: true });
  fs.writeFileSync(path.resolve('./src/data/media-manifest.ts'), manifestSource, 'utf8');
  console.log(`Wrote src/data/media-manifest.ts (${photos.length} photos, ${reviewItems.length} flagged for review, ${videos.length} videos).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
