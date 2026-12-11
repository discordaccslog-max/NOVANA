/* NOVANA — photography equipment catalogue.
   Prices are in USD. `id` doubles as the image filename stem. */
const PRODUCTS = [
  {
    id: "aperture-c1-tripod",
    name: "Aperture C1 Carbon Travel Tripod",
    category: "Support",
    price: 94.99,
    image: "images/aperture-c1-tripod.jpg",
    blurb: "Four-section carbon legs, 1.1 kg, folds to 38 cm.",
    desc: "A four-section carbon fibre travel tripod built for photographers who walk. The legs fold back on themselves to 38 cm for a daypack, extend to 152 cm, and lock with weather-sealed twist collars. Topped with an Arca-compatible ball head and quick release plate.",
    specs: [
      ["Folded length", "38 cm"],
      ["Maximum height", "152 cm"],
      ["Weight", "1.1 kg"],
      ["Load capacity", "8 kg"],
      ["Head", "Ball head, Arca-Swiss compatible"],
      ["Thread", "1/4\"-20 with 3/8\" adapter"]
    ],
    inBox: ["Tripod with ball head", "Quick release plate", "Padded carry case", "Hex key set", "Two-year warranty card"]
  },
  {
    id: "varind-67-filter",
    name: "VariND 67mm Variable ND Filter",
    category: "Optics",
    price: 64.99,
    image: "images/varind-67-filter.jpg",
    blurb: "ND2–ND400, no cross pattern, hard stops.",
    desc: "A variable neutral density filter covering one to nine stops with hard end stops, so you cannot rotate past the usable range into cross polarisation. Schott glass with sixteen coating layers to resist flare, water and fingerprints.",
    specs: [
      ["Filter thread", "67mm"],
      ["Density range", "ND2 to ND400 (1–9 stops)"],
      ["Glass", "Schott B270, 16-layer coating"],
      ["Frame", "CNC aluminium, knurled grip"],
      ["Colour cast", "Under 150K across range"],
      ["Front thread", "67mm, accepts caps and hoods"]
    ],
    inBox: ["Variable ND filter", "Hard-shell filter case", "Microfibre cloth", "Front and rear caps"]
  },
  {
    id: "driftline-camera-strap",
    name: "Driftline Woven Camera Strap",
    category: "Bags & Straps",
    price: 39.99,
    image: "images/driftline-camera-strap.jpg",
    blurb: "Woven cotton webbing, leather tabs, quick release.",
    desc: "A woven cotton strap with full-grain leather tabs and anodised quick release connectors. Adjusts from 72 cm to 130 cm, so it works worn across the body or short around the wrist. The webbing softens with use rather than fraying.",
    specs: [
      ["Length", "72–130 cm, adjustable"],
      ["Width", "38 mm"],
      ["Webbing", "Woven cotton, 1200 denier"],
      ["Hardware", "Anodised aluminium quick release"],
      ["Tabs", "Full-grain vegetable-tanned leather"],
      ["Rated load", "30 kg"]
    ],
    inBox: ["Camera strap", "Two quick release anchors", "Safety tether", "Cotton storage bag"]
  },
  {
    id: "fieldpack-12l-sling",
    name: "Fieldpack 12L Camera Sling",
    category: "Bags & Straps",
    price: 84.99,
    image: "images/fieldpack-12l-sling.jpg",
    blurb: "Fits a body, two lenses and a 13\" laptop.",
    desc: "A twelve litre sling that carries a mirrorless body with a lens attached, two spare lenses and a thirteen inch laptop. Water-resistant recycled nylon shell, moveable padded dividers, and a side access panel that opens while the bag is still on your shoulder.",
    specs: [
      ["Capacity", "12 litres"],
      ["Laptop sleeve", "Fits up to 13 inches"],
      ["Shell", "Recycled 420D nylon, DWR coated"],
      ["Dividers", "Four, repositionable"],
      ["External", "Tripod straps, two side pockets"],
      ["Weight", "0.9 kg empty"]
    ],
    inBox: ["Sling bag", "Four padded dividers", "Rain cover", "Tripod strap set"]
  },
  {
    id: "lumen-p1-led-panel",
    name: "Lumen P1 Pocket LED Panel",
    category: "Lighting",
    price: 57.99,
    image: "images/lumen-p1-led-panel.jpg",
    blurb: "Bi-colour 2700–6500K, USB-C, 2.5 hours at full.",
    desc: "A pocket-sized bi-colour LED panel for fill and close work. Adjustable from warm tungsten to daylight with a rear dial, powered by an internal battery that charges over USB-C and runs two and a half hours at full output.",
    specs: [
      ["Colour temperature", "2700K – 6500K"],
      ["CRI", "96+"],
      ["Output", "800 lux at 0.5 m"],
      ["Battery", "3000 mAh, USB-C charging"],
      ["Runtime", "2.5 h full, 9 h at 25%"],
      ["Mount", "Cold shoe plus 1/4\"-20 thread"]
    ],
    inBox: ["LED panel", "Cold shoe ball mount", "USB-C cable", "Diffusion dome"]
  },
  {
    id: "pureoptic-care-kit",
    name: "PureOptic Lens Care Kit",
    category: "Optics",
    price: 31.99,
    image: "images/pureoptic-care-kit.jpg",
    blurb: "Blower, carbon pen, solution and three cloths.",
    desc: "Everything needed to clean glass properly and in the right order: air first, then dry carbon, then solution. The blower has a filtered intake so it does not spit dust back at the element, and the cloths are washable.",
    specs: [
      ["Blower", "Silicone, filtered intake"],
      ["Cleaning pen", "Retractable carbon tip"],
      ["Solution", "30 ml, alcohol-free, non-streaking"],
      ["Cloths", "Three microfibre, washable"],
      ["Swabs", "Three sealed, lint-free"],
      ["Case", "Zippered, 16 × 11 × 5 cm"]
    ],
    inBox: ["Air blower", "Carbon cleaning pen", "30 ml solution", "Three microfibre cloths", "Three lint-free swabs", "Zip case"]
  },
  {
    id: "rapidcard-v90-128",
    name: "RapidCard V90 SDXC 128GB",
    category: "Storage",
    price: 74.99,
    image: "images/rapidcard-v90-128.jpg",
    blurb: "300 MB/s read, V90 sustained, 4K and 6K safe.",
    desc: "A UHS-II SDXC card rated V90, meaning it sustains at least 90 MB/s of continuous write — the floor for 4K and 6K recording without dropped frames. Built to survive water, shock, X-ray and temperatures from -25°C to 85°C.",
    specs: [
      ["Capacity", "128 GB"],
      ["Read speed", "Up to 300 MB/s"],
      ["Write speed", "Up to 260 MB/s"],
      ["Video rating", "V90 sustained"],
      ["Bus", "UHS-II, backward compatible"],
      ["Operating range", "-25°C to 85°C"]
    ],
    inBox: ["SDXC memory card", "Protective plastic case"]
  },
  {
    id: "signal-r2-remote",
    name: "Signal R2 Wireless Remote Shutter",
    category: "Accessories",
    price: 34.99,
    image: "images/signal-r2-remote.jpg",
    blurb: "100 m range, bulb lock, interval timer.",
    desc: "A two-piece wireless shutter release with a hundred metre line of sight range. Half press to focus, full press to fire, slide to lock for bulb exposures. The transmitter also runs intervals for timelapse without a phone or an app.",
    specs: [
      ["Range", "100 m line of sight"],
      ["Channels", "16 selectable"],
      ["Modes", "Single, continuous, bulb lock, interval"],
      ["Interval range", "1 second to 99 hours"],
      ["Power", "Two AAA per unit, included"],
      ["Receiver mount", "Cold shoe with 1/4\"-20 thread"]
    ],
    inBox: ["Transmitter", "Receiver", "Three shutter cables", "Four AAA batteries", "Carry pouch"]
  }
];

if (typeof module !== "undefined" && module.exports) { module.exports = PRODUCTS; }
