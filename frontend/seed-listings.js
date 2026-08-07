// seed-listings.js
const API_URL = "https://capstoneairbnb-1.onrender.com";

const HOST_USERNAME = "seedhost1";
const HOST_EMAIL = "seedhost1@example.com";
const HOST_PASSWORD = "SeedHost123!";

const listings = [
  {
    title: "Modern Apartment in New York",
    location: "New York, NY",
    description: "A sleek, modern apartment in the heart of the city.",
    type: "apartment",
    price: 320,
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
    amenities: JSON.stringify(["Wifi", "Kitchen", "Free Parking"]),
    images: JSON.stringify([]),
  },
  {
    title: "Cozy Beach House in Malibu",
    location: "Malibu, CA",
    description: "Wake up to ocean views in this cozy beach house.",
    type: "house",
    price: 450,
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    amenities: JSON.stringify(["Wifi", "Kitchen", "Beach access"]),
    images: JSON.stringify([]),
  },
  {
    title: "Charming Loft in Paris",
    location: "Paris, France",
    description: "A charming loft just steps from the Seine.",
    type: "apartment",
    price: 280,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    amenities: JSON.stringify(["Wifi", "Kitchen"]),
    images: JSON.stringify([]),
  },
  {
    title: "Modern Condo in Tokyo",
    location: "Tokyo, Japan",
    description: "A modern condo in the heart of Tokyo.",
    type: "apartment",
    price: 195,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    amenities: JSON.stringify(["Wifi", "Kitchen", "Free Parking"]),
    images: JSON.stringify([]),
  },
];

async function getToken() {
  console.log(`Logging in as: ${HOST_EMAIL} ...`);
  const loginRes = await fetch(`${API_URL}/api/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: HOST_EMAIL, password: HOST_PASSWORD }),
  });
  const loginData = await loginRes.json();

  if (loginRes.ok && loginData.token) {
    console.log("Logged in.");
    return loginData.token;
  }

  console.error("Login failed:", loginData);
  process.exit(1);
}

async function main() {
  const token = await getToken();

  console.log("Creating listings...");
  for (const listing of listings) {
    const res = await fetch(`${API_URL}/api/accommodations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(listing),
    });
    const data = await res.json();
    if (res.ok) {
      console.log(`Created: ${listing.title}`);
    } else {
      console.error(`Failed: ${listing.title}`, data);
    }
  }

  console.log("Done.");
}

main().catch((err) => {
  console.error("Script error:", err);
  process.exit(1);
});
