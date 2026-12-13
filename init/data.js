const sampleListings = [
  {
    title: "Cliffside Villa with Infinity Pool",
    description:
      "Wake up to uninterrupted Arabian Sea views in this private cliffside villa in North Goa. Includes a sun deck, private pool, and direct beach trail access.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 12500,
    tax: 18,
    location: "Vagator, Goa",
    country: "India",
    geometry: { type: "Point", coordinates: [73.7441, 15.5979] },
  },
  {
    title: "Skyline Penthouse in Bandra West",
    description:
      "Stay steps away from Mumbai's best cafes and seafront promenades in this sun-drenched duplex apartment with high-speed Wi-Fi and a wrap-around balcony.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 9800,
    tax: 18,
    location: "Mumbai, Maharashtra",
    country: "India",
    geometry: { type: "Point", coordinates: [72.8347, 19.0596] },
  },
  {
    title: "Pinewood Cedar Cabin in Old Manali",
    description:
      "Tucked inside an apple orchard overlooking the Beas River, this warm timber cabin features a wood-burning fireplace and panoramic Himalayan views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 5400,
    tax: 12,
    location: "Manali, Himachal Pradesh",
    country: "India",
    geometry: { type: "Point", coordinates: [77.1892, 32.2432] },
  },
  {
    title: "Restored 18th-Century Heritage Haveli",
    description:
      "Experience royal Rajasthani hospitality in a hand-carved sandstone haveli overlooking Lake Pichola, complete with a rooftop courtyard for sunset dining.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 14000,
    tax: 18,
    location: "Udaipur, Rajasthan",
    country: "India",
    geometry: { type: "Point", coordinates: [73.6833, 24.5854] },
  },
  {
    title: "Misty Cardamom Estate Treehouse",
    description:
      "Elevated 30 feet above a lush spice plantation in the Western Ghats, this eco-crafted bamboo treehouse lets you wake up above the clouds.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 6800,
    tax: 12,
    location: "Munnar, Kerala",
    country: "India",
    geometry: { type: "Point", coordinates: [77.0595, 10.0889] },
  },
  {
    title: "White-Sand Lagoon Condo",
    description:
      "Step straight onto powder-soft Caribbean sands from this airy beachfront residence featuring floor-to-ceiling oceanfront glass doors.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 16500,
    tax: 18,
    location: "Cancun",
    country: "Mexico",
    geometry: { type: "Point", coordinates: [-86.8515, 21.1619] },
  },
  {
    title: "Himalayan Lakeview Stone Cottage",
    description:
      "Set on a quiet ridge above Bhimtal Lake, this cozy stone cottage offers private forest trails, bonfire evenings, and misty morning views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 4900,
    tax: 12,
    location: "Nainital, Uttarakhand",
    country: "India",
    geometry: { type: "Point", coordinates: [79.4636, 29.3919] },
  },
  {
    title: "Glasshouse Penthouse Overlooking Cubbon Park",
    description:
      "A sleek designer apartment in central Bengaluru with double-height windows, a private terrace garden, and effortless access to Indira Nagar.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 11200,
    tax: 18,
    location: "Bengaluru, Karnataka",
    country: "India",
    geometry: { type: "Point", coordinates: [77.5946, 12.9716] },
  },
  {
    title: "Alpine Ski-In Timber Chalet",
    description:
      "Click into your skis right outside the mudroom door at this luxury Swiss Alps chalet with a heated cedar hot tub and mountain-facing hearth.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 24000,
    tax: 18,
    location: "Verbier",
    country: "Switzerland",
    geometry: { type: "Point", coordinates: [7.2286, 46.0961] },
  },
  {
    title: "Savannah Tented Safari Camp",
    description:
      "Watch wildlife cross the open plains from your private veranda in this luxury canvas safari lodge with guided dawn game drives.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 28000,
    tax: 18,
    location: "Serengeti National Park",
    country: "Tanzania",
    geometry: { type: "Point", coordinates: [34.8333, -2.3333] },
  },
  {
    title: "17th-Century Jordaan Canal Loft",
    description:
      "Exposed oak beams meet modern Dutch minimalism in this bright canal-side residence in the heart of Amsterdam's historic Jordaan neighborhood.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FtcGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 15500,
    tax: 18,
    location: "Amsterdam",
    country: "Netherlands",
    geometry: { type: "Point", coordinates: [4.8819, 52.3752] },
  },
  {
    title: "Coral Reef Private Island Bure",
    description:
      "Surrounded by turquoise reefs and swaying palms, this secluded thatched-roof villa includes complimentary kayaks and private chef service.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bG9kZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 35000,
    tax: 18,
    location: "Mamanuca Islands",
    country: "Fiji",
    geometry: { type: "Point", coordinates: [177.125, -17.6797] },
  },
  {
    title: "Honey-Stone Thatched Cottage",
    description:
      "Curl up beside a roaring inglenook fireplace in this picture-postcard Cotswolds cottage surrounded by wildflower gardens and country footpaths.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmVhY2glMjB2YWNhdGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 11800,
    tax: 18,
    location: "Cotswolds",
    country: "United Kingdom",
    geometry: { type: "Point", coordinates: [-1.8433, 51.833] },
  },
  {
    title: "Coffee Estate Bungalow in Coorg",
    description:
      "Set inside a 40-acre shade-grown Arabica plantation, this colonial-era planter's bungalow serves fresh estate brews on a wrap-around verandah.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533619239233-6280475a633a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 6200,
    tax: 12,
    location: "Madikeri, Karnataka",
    country: "India",
    geometry: { type: "Point", coordinates: [75.7382, 12.4244] },
  },
  {
    title: "Uluwatu Bamboo Pool Sanctuary",
    description:
      "Architect-designed tropical villa in Bali featuring an open-air sunken lounge, saltwater plunge pool, and lush jungle courtyard.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602391833977-358a52198938?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 13200,
    tax: 18,
    location: "Bali",
    country: "Indonesia",
    geometry: { type: "Point", coordinates: [115.0884, -8.8291] },
  },
  {
    title: "Snow-Peak A-Frame in Gulmarg",
    description:
      "Minutes from the Gulmarg Gondola, this heated A-frame wooden chalet offers cozy Kashmiri hospitality and direct access to powder slopes.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 8900,
    tax: 18,
    location: "Gulmarg, Jammu & Kashmir",
    country: "India",
    geometry: { type: "Point", coordinates: [74.3805, 34.0484] },
  },
  {
    title: "Ganges Riverside Yoga Retreat",
    description:
      "Listen to the flowing Ganges from your private balcony in Tapovan. Includes a rooftop meditation deck and organic farm-to-table breakfast.",
    image: {
      filename: "listingimage",
      url: "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 4200,
    tax: 12,
    location: "Rishikesh, Uttarakhand",
    country: "India",
    geometry: { type: "Point", coordinates: [78.2676, 30.0869] },
  },
  {
    title: "Andaman Sea Horizon Villa",
    description:
      "Perched above Kata Noi Bay, this serene Thai villa boasts an infinity edge pool blending straight into the Andaman Sea sunset.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 19500,
    tax: 18,
    location: "Phuket",
    country: "Thailand",
    geometry: { type: "Point", coordinates: [98.3381, 7.8804] },
  },
  {
    title: "Highland Lochside Stone Castle",
    description:
      "Stay inside a restored 16th-century Scottish tower house overlooking a misty highland loch with private whisky tasting library.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJlYWNoJTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 26000,
    tax: 18,
    location: "Scottish Highlands",
    country: "United Kingdom",
    geometry: { type: "Point", coordinates: [-4.2247, 57.4778] },
  },
  {
    title: "Dune-View Desert Pool Pavilion",
    description:
      "Hidden among golden Arabian dunes just 45 minutes outside Dubai, this private desert sanctuary features a temperature-controlled oasis pool.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHViYWl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 29000,
    tax: 18,
    location: "Dubai",
    country: "United Arab Emirates",
    geometry: { type: "Point", coordinates: [55.2708, 25.2048] },
  },
  {
    title: "Alleppey Luxury Teak Houseboat",
    description:
      "Drift silently through palm-fringed Kerala backwaters aboard a private handcrafted Kettuvallam with an onboard chef preparing fresh coastal meals.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 9500,
    tax: 18,
    location: "Alappuzha, Kerala",
    country: "India",
    geometry: { type: "Point", coordinates: [76.3388, 9.4981] },
  },
  {
    title: "Cycladic Whitewashed Caldera Cave",
    description:
      "Carved into volcanic cliffs above the Aegean Sea, this traditional Cycladic residence features a heated plunge pool and sunset terrace.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dmlsbGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 21000,
    tax: 18,
    location: "Mykonos",
    country: "Greece",
    geometry: { type: "Point", coordinates: [25.3289, 37.4467] },
  },
  {
    title: "Cloud Forest Glass Canopy Villa",
    description:
      "Solar-powered eco-villa immersed in Costa Rica's Monteverde cloud forest, where toucans and hummingbirds visit your morning coffee deck.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 7800,
    tax: 12,
    location: "Monteverde",
    country: "Costa Rica",
    geometry: { type: "Point", coordinates: [-84.8255, 10.3009] },
  },
  {
    title: "French Quarter Courtyard Townhouse",
    description:
      "Pastel colonial architecture meets lush tropical courtyard living in Pondicherry's White Town, just two blocks from Promenade Beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 5800,
    tax: 12,
    location: "Puducherry",
    country: "India",
    geometry: { type: "Point", coordinates: [79.8083, 11.9416] },
  },
  {
    title: "Shibuya Minimalist Architect Studio",
    description:
      "Thoughtfully crafted tatami-and-cedar studio in a quiet Tokyo lane, five minutes on foot from Yoyogi Park and artisanal coffee roasters.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1480796927426-f609979314bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHRva3lvfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 14500,
    tax: 18,
    location: "Tokyo",
    country: "Japan",
    geometry: { type: "Point", coordinates: [139.7016, 35.658] },
  },
  {
    title: "Kodaikanal Pine Ridge Glass Cabin",
    description:
      "Surrounded by eucalyptus and shola forests, this tranquil hill-station retreat features a stargazing skylight and private valley deck.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 5200,
    tax: 12,
    location: "Kodaikanal, Tamil Nadu",
    country: "India",
    geometry: { type: "Point", coordinates: [77.4892, 10.2381] },
  },
  {
    title: "Overwater Sunset Lagoon Villa",
    description:
      "Step down a private wooden ladder straight into crystal-clear coral waters from your overwater deck in Baa Atoll.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGFrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 38000,
    tax: 18,
    location: "Baa Atoll",
    country: "Maldives",
    geometry: { type: "Point", coordinates: [73.0, 5.1167] },
  },
  {
    title: "Pink City Rooftop Heritage Suite",
    description:
      "Stay near Hawa Mahal in this hand-painted fresco suite featuring Jaipur block-print textiles, brass lanterns, and Nahargarh Fort views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGxha2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 7500,
    tax: 18,
    location: "Jaipur, Rajasthan",
    country: "India",
    geometry: { type: "Point", coordinates: [75.7873, 26.9124] },
  },
  {
    title: "Santa Teresa Surf & Jungle Bungalow",
    description:
      "Open-air hardwood surf bungalow tucked behind palms on Costa Rica's Nicoya Peninsula with outdoor rain shower and surfboard rack.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 10500,
    tax: 18,
    location: "Santa Teresa",
    country: "Costa Rica",
    geometry: { type: "Point", coordinates: [-85.1686, 9.6433] },
  },
];

module.exports = { data: sampleListings };