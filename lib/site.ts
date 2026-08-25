export const site = {
  name: "Hippies Vape and Smoke",
  shortName: "Hippies",
  formerName: "Hippo's Vape and Smoke",
  tagline: "Waco's neighborhood vape and smoke shop.",
  description:
    "Hippies Vape and Smoke is a vape and smoke shop on Lake Air Drive in Waco, Texas. Disposables, devices, e-liquid, and smoke-shop staples — formerly Hippo's Vape and Smoke.",
  address: {
    line1: "935 Lake Air Dr",
    city: "Waco",
    state: "TX",
    zip: "76710",
    country: "United States",
    full: "935 Lake Air Dr, Waco, TX 76710",
  },
  phone: {
    raw: "+12544164612",
    display: "(254) 416-4612",
  },
  rating: {
    score: "4.9",
    count: 215,
  },
  maps: {
    query: "935 Lake Air Dr, Waco, TX 76710",
    embed:
      "https://maps.google.com/maps?q=935%20Lake%20Air%20Dr%2C%20Waco%2C%20TX%2076710&z=16&output=embed",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=935+Lake+Air+Dr,+Waco,+TX+76710",
    listing:
      "https://www.google.com/maps/place/Hippo's+Vape+and+Smoke/@31.5292018,-97.1862873,17z",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/shop", label: "Shop" },
  { href: "/visit", label: "Visit" },
];

export const hours = [
  { day: "Monday", time: "9:00 AM – 10:00 PM", opens: "09:00", closes: "22:00" },
  { day: "Tuesday", time: "9:00 AM – 10:00 PM", opens: "09:00", closes: "22:00" },
  { day: "Wednesday", time: "9:00 AM – 10:00 PM", opens: "09:00", closes: "22:00" },
  { day: "Thursday", time: "9:00 AM – 10:00 PM", opens: "09:00", closes: "22:00" },
  { day: "Friday", time: "9:00 AM – 10:00 PM", opens: "09:00", closes: "22:00" },
  { day: "Saturday", time: "10:00 AM – 10:00 PM", opens: "10:00", closes: "22:00" },
  { day: "Sunday", time: "11:00 AM – 9:00 PM", opens: "11:00", closes: "21:00" },
];

export const categories = [
  {
    title: "Disposables",
    copy: "Ready-to-go vapes for people who want something simple that works.",
    tone: "lime",
  },
  {
    title: "Devices & pods",
    copy: "Starter kits and everyday setups if you would rather refill than toss.",
    tone: "mango",
  },
  {
    title: "E-liquid",
    copy: "A rotating wall of juices — ask what is moving this week and we will point you.",
    tone: "pink",
  },
  {
    title: "Smoke shop",
    copy: "Glass, papers, wraps, and the usual counter staples of a neighborhood smoke shop.",
    tone: "violet",
  },
  {
    title: "Accessories",
    copy: "Coils, batteries, chargers, and the small parts that keep a device alive.",
    tone: "lime",
  },
  {
    title: "Ask the counter",
    copy: "Not sure what you need? That is most of the job. Walk in and we will sort it.",
    tone: "mango",
  },
] as const;

export const perks = [
  {
    title: "In-store shopping",
    copy: "See it, ask about it, leave with it.",
  },
  {
    title: "Curbside pickup",
    copy: "Call ahead if you want to grab and go from the lot.",
  },
  {
    title: "Local delivery",
    copy: "Ask the shop what we can run out the same day.",
  },
  {
    title: "Free parking",
    copy: "Lot parking on Lake Air Drive. No downtown hunt.",
  },
];
