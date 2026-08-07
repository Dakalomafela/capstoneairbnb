const API_URL = "https://capstoneairbnb-1.onrender.com";
const HOST_EMAIL = "seedhost1@example.com";
const HOST_PASSWORD = "SeedHost123!";

const imagesByTitle = {
  "Modern Apartment in New York": ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800"],
  "Cozy Beach House in Malibu": ["https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800"],
  "Charming Loft in Paris": ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800"],
  "Modern Condo in Tokyo": ["https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800"],
};

async function main() {
  const loginRes = await fetch(`${API_URL}/api/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: HOST_EMAIL, password: HOST_PASSWORD }),
  });
  const loginData = await loginRes.json();
  if (!loginRes.ok) { console.error("Login failed:", loginData); process.exit(1); }
  const token = loginData.token;

  const listRes = await fetch(`${API_URL}/api/accommodations`);
  const listings = await listRes.json();

  for (const listing of listings) {
    const images = imagesByTitle[listing.title];
    if (!images) continue;
    const res = await fetch(`${API_URL}/api/accommodations/${listing.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ images: JSON.stringify(images) }),
    });
    const data = await res.json();
    if (res.ok) {
      console.log(`Updated images: ${listing.title}`);
    } else {
      console.error(`Failed: ${listing.title}`, data);
    }
  }
  console.log("Done.");
}

main().catch((err) => { console.error(err); process.exit(1); });
