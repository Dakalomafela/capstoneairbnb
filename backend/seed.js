require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize } = require('./config/db');
const User = require('./models/User');
const Accommodation = require('./models/Accommodation');

// Safe seed: never drops tables. Creates a demo host (if missing) and demo
// listings (only when the listings table is empty, or when SEED_FORCE=true).
const HOST_EMAIL = process.env.SEED_HOST_EMAIL || 'demohost@airbnb.test';
const HOST_USERNAME = process.env.SEED_HOST_USERNAME || 'demohost';
const HOST_PASSWORD = process.env.SEED_HOST_PASSWORD;

const img = (id) => JSON.stringify([`https://images.unsplash.com/${id}?w=800`]);
const tags = (...a) => JSON.stringify(a);

const listings = [
  { title: 'Sandton City Hotel', location: 'Sandton, South Africa', description: 'Luxury stay in the heart of Sandton.', type: 'hotel', bedrooms: 2, bathrooms: 1, guests: 4, price: 120, rating: 4.8, reviews: 42, amenities: tags('Wifi', 'Pool', 'Free Parking'), images: img('photo-1566073771259-6a8506099945') },
  { title: 'Joburg City Hotel', location: 'Johannesburg, South Africa', description: 'Modern hotel near the city center.', type: 'hotel', bedrooms: 1, bathrooms: 1, guests: 2, price: 95, rating: 4.6, reviews: 31, amenities: tags('Wifi', 'Breakfast'), images: img('photo-1582719508461-905c673771fd') },
  { title: 'Modern Apartment in New York', location: 'New York, NY', description: 'A sleek, modern apartment in the heart of the city.', type: 'apartment', bedrooms: 2, bathrooms: 1, guests: 4, price: 320, rating: 4.8, reviews: 58, amenities: tags('Wifi', 'Kitchen', 'Free Parking'), images: img('photo-1502672260266-1c1ef2d93688') },
  { title: 'Cozy Beach House in Malibu', location: 'Malibu, CA', description: 'Wake up to ocean views in this cozy beach house.', type: 'house', bedrooms: 3, bathrooms: 2, guests: 6, price: 450, rating: 4.9, reviews: 74, amenities: tags('Wifi', 'Kitchen', 'Beach access'), images: img('photo-1499793983690-e29da59ef1c2') },
  { title: 'Charming Loft in Paris', location: 'Paris, France', description: 'A charming loft just steps from the Seine.', type: 'apartment', bedrooms: 1, bathrooms: 1, guests: 2, price: 280, rating: 4.7, reviews: 36, amenities: tags('Wifi', 'Kitchen'), images: img('photo-1522708323590-d24dbb6b0267') },
  { title: 'Modern Condo in Tokyo', location: 'Tokyo, Japan', description: 'A modern condo in the heart of Tokyo.', type: 'apartment', bedrooms: 1, bathrooms: 1, guests: 2, price: 195, rating: 4.7, reviews: 29, amenities: tags('Wifi', 'Kitchen', 'Free Parking'), images: img('photo-1512918728675-ed5a9ecdebfd') },
];

(async () => {
  if (!HOST_PASSWORD) {
    console.error('Set SEED_HOST_PASSWORD first (it is the demo host login password).');
    process.exit(1);
  }
  await sequelize.authenticate();
  await sequelize.sync(); // creates missing tables, never drops anything

  let host = await User.findOne({ where: { email: HOST_EMAIL } });
  if (!host) {
    const hash = await bcrypt.hash(HOST_PASSWORD, 10);
    host = await User.create({ username: HOST_USERNAME, email: HOST_EMAIL, password: hash, role: 'host' });
    console.log('Created demo host:', HOST_EMAIL);
  } else {
    console.log('Demo host already exists:', HOST_EMAIL);
  }

  const existing = await Accommodation.count();
  if (existing > 0 && process.env.SEED_FORCE !== 'true') {
    console.log(`Listings table already has ${existing} rows - skipping (set SEED_FORCE=true to add the demo set anyway).`);
  } else {
    await Accommodation.bulkCreate(listings.map((l) => ({ ...l, hostId: host.id, hostName: host.username })));
    console.log(`Created ${listings.length} demo listings.`);
  }
  await sequelize.close();
})().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
