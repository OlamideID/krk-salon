// All copy, facts and image paths for the site, in one place.
// Anything marked TODO is waiting on the client. Do not replace a TODO with invented copy.

export const salon = {
  name: "Krk Threading Salon and Spa",
  shortName: "Krk",
  phone: "(323) 831-7180",
  // TODO: confirm. The storefront banner (gallery-09) shows Office (323) 300-8631 and Cell (818) 414-7682.
  phoneHref: "tel:+13238317180",
  address: {
    street: "7355 Lankershim Blvd, B 11",
    city: "North Hollywood",
    region: "CA",
    postalCode: "91605",
    country: "US",
  },
  mapsUrl: "https://goo.gl/maps/mnr6hVquZDMskSjL7",
  // the live Google Map the old site embedded (same place id), shown in Visit and on /contact
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13198.951848176195!2d-118.3887423!3d34.204171!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c29584ade8f6d3%3A0x9394909da6f75a78!2sKRK%20Threading%20Salon%20and%20Spa!5e0!3m2!1sen!2sus!4v1676481143424!5m2!1sen!2sus",
  url: "https://treadingnorthhollywood.com",
  // verbatim from the old site's About page
  about: [
    "At our salon, we are dedicated to providing top-quality beauty services to our clients. Our team is skilled in various techniques and uses only the highest quality products to ensure that you look and feel your best. We offer various services, including threading, facials, waxing, and more. No matter what your beauty needs are, we have the expertise to help you achieve your desired look.",
    "We understand that your appearance is important to you and strive to make every visit to our salon a relaxing and enjoyable experience. Our friendly and knowledgeable staff are here to answer any questions you may have and help you find the best services for your unique needs and preferences. Krk Threading Salon and Spa’s ultimate goal is to help you look and feel your best. Give us a call today to schedule an appointment!",
  ],
  // verbatim from the old site's home page
  welcome: {
    title: "Welcome to Krk Threading Salon and Spa",
    paragraphs: [
      "Krk Threading Salon and Spa is the top choice in North Hollywood, CA, if you are looking for a beauty salon. Our experienced and knowledgeable staff are here to help you look and feel your best. Our mission is to provide a unique and personalized beauty experience for each client. Whether you're looking for a simple touch-up or a complete makeover, we are here to help you find the perfect look.",
      "We specialize in facials, waxing, ear candling, microdermabrasion, microblading, BB glow facials, eyelash extensions, eyelash lifts, threading, permanent makeup, and more! We pride ourselves on offering the most up-to-date beauty services, using the highest quality products. Our friendly and knowledgeable staff will be happy to help you find the perfect look that suit you.",
      "We strive for excellence in everything we do, our team of beauty technicians are dedicated to giving you the look you want. We use the latest cutting-edge technology, products, and techniques to ensure that you leave our salon looking and feeling your best. Whether you’re looking for a low-maintenance, everyday look, or a special occasion look, we've got you covered. Contact us today to book an appointment!",
    ],
  },
  // TODO: founding year and owner name are not published. Do not invent them.
  bookingNote: "Booking is by phone. Call us, or send a message through the contact page and we'll call you back.",
} as const;

export const fullAddress = `${salon.address.street}, ${salon.address.city}, ${salon.address.region} ${salon.address.postalCode}`;

export type Day = { day: string; short: string; schema: string; open?: string; close?: string; hours: string };
export const hours: Day[] = [
  { day: "Monday", short: "Mon", schema: "Monday", open: "10:30", close: "18:30", hours: "10:30 AM – 6:30 PM" },
  { day: "Tuesday", short: "Tue", schema: "Tuesday", hours: "Closed" },
  { day: "Wednesday", short: "Wed", schema: "Wednesday", open: "10:30", close: "18:30", hours: "10:30 AM – 6:30 PM" },
  { day: "Thursday", short: "Thu", schema: "Thursday", open: "10:30", close: "18:30", hours: "10:30 AM – 6:30 PM" },
  { day: "Friday", short: "Fri", schema: "Friday", open: "10:30", close: "18:30", hours: "10:30 AM – 6:30 PM" },
  { day: "Saturday", short: "Sat", schema: "Saturday", open: "10:30", close: "18:30", hours: "10:30 AM – 6:30 PM" },
  { day: "Sunday", short: "Sun", schema: "Sunday", open: "10:30", close: "18:30", hours: "10:30 AM – 6:30 PM" },
];

export const socials = {
  instagram: { label: "Instagram", href: "https://www.instagram.com/krkthreading/", icon: "instagram" as const },
  facebook: { label: "Facebook", href: "https://www.facebook.com/KrkThreadingSalonandSpa/", icon: "facebook" as const },
  yelp: { label: "Yelp", href: "https://www.yelp.com/biz/krk-threading-salon-and-spa-north-hollywood", icon: "yelp" as const },
  google: { label: "Google Business", href: "https://goo.gl/maps/mnr6hVquZDMskSjL7", icon: "googlebusiness" as const },
  x: { label: "X (Twitter)", href: "https://twitter.com/krkthreading", icon: "x" as const },
  youtube: { label: "YouTube", href: "https://www.youtube.com/@krkthreadingsalonandspa1578", icon: "youtube" as const },
} as const;

// ---------------------------------------------------------------- images

export type Img = { src: string; alt: string; fy?: number; fx?: number };

const k = (file: string) => `/images/krk/${file}.webp`;

export const img = {
  threadingSalon: { src: k("gallery-08"), alt: "Technician threading a client's eyebrows in the salon", fy: 0.3 },
  threadingClose: { src: k("gallery-01"), alt: "Eyebrow threading in progress, thread drawn across the brow", fy: 0.35 },
  browsShaped: { src: k("gallery-03"), alt: "Freshly shaped, defined eyebrows", fy: 0.4 },
  happyClient: { src: k("gallery-04"), alt: "Smiling client giving a thumbs-up in the salon", fy: 0.3 },
  hennaFlower: { src: k("gallery-05"), alt: "Henna flower design on the back of a hand", fy: 0.45 },
  browClient: { src: k("gallery-06"), alt: "Happy client giving a thumbs-up after her brow appointment", fy: 0.35 },
  hennaPaisley: { src: k("gallery-07"), alt: "Close-up of a paisley henna design on a hand", fy: 0.5 },
  browMapping: { src: k("gallery-02"), alt: "Brow mapping with a ruler and guide outline before microblading", fy: 0.32 },
  storefront: { src: k("gallery-09"), alt: "The Krk Threading Salon and Spa storefront on Lankershim Boulevard", fy: 0.6 },
  charcoalMask: { src: k("img-1008358"), alt: "Client relaxing in a charcoal sheet mask during a facial", fy: 0.45 },
  ledFacial: { src: k("img-1008346"), alt: "LED light therapy panel during a facial", fy: 0.5, fx: 0.3 },
  hennaApply: { src: k("img-1008348"), alt: "Henna being piped onto a client's hand", fy: 0.5 },
  browsLashes: { src: k("img-1008345"), alt: "Close-up of groomed brows and natural lashes", fy: 0.75, fx: 0.22 },
  browsLashes2: { src: k("img-1011955"), alt: "Close-up of shaped brows and lashes", fy: 0.5, fx: 0.12 },
  // stock? images: see docs/image-slots.md. TODO: client to confirm licence.
  microderm: { src: k("img-1008360"), alt: "Microdermabrasion wand on the cheek", fy: 0.5 },
  microdermDuo: { src: k("img-1008359"), alt: "Microdermabrasion treatment on a client's face", fy: 0.5, fx: 0.12 },
  pmuPen: { src: k("img-1008362"), alt: "Gloved hands shaping a brow with a permanent makeup pen", fy: 0.45 },
  pmuDuo: { src: k("img-1008361"), alt: "Microblading strokes being drawn on a brow", fy: 0.5, fx: 0.88 },
  bbGlowPen: { src: k("img-1008364"), alt: "BB Glow pen being applied to a client's cheek", fy: 0.4 },
  bbGlowDuo: { src: k("img-1008363"), alt: "BB Glow facial treatment", fy: 0.5, fx: 0.88 },
  // NEEDS PHOTO placeholders
  needsLash: { src: "/images/krk/placeholder/lashes.svg", alt: "", fy: 0.5 },
  needsWax: { src: "/images/krk/placeholder/waxing.svg", alt: "", fy: 0.5 },
} satisfies Record<string, Img>;

export const logo = { src: "/images/krk/logo.webp", alt: "Krk Threading Salon and Spa" };

// The salon's own video, embedded on the old homepage. Played via youtube-nocookie only after a click.
export const video = {
  id: "z6YZ206XY2M",
  title: "Krk Threading Salon and Spa",
  watchUrl: "https://www.youtube.com/watch?v=z6YZ206XY2M",
  channelUrl: "https://www.youtube.com/@krkthreadingsalonandspa1578",
  poster: {
    src: "/images/krk/video-poster.webp",
    alt: "Video still: brow mapping before microblading, and freshly shaped brows, with the Krk logo",
    fy: 0.5,
  } as Img,
};

/** Decorative copy of an image (ring duplicates etc.). */
export const deco = (i: Img): Img => ({ ...i, alt: "" });

// ---------------------------------------------------------------- homepage

export const preloaderFrames: Img[] = [img.threadingSalon, img.threadingClose, img.happyClient, img.browClient];

export const hero = {
  // ring, clockwise from 12 o'clock
  ring: [
    img.threadingSalon,
    img.threadingClose,
    img.browsShaped,
    img.happyClient,
    img.charcoalMask,
    img.browMapping,
    img.browClient,
    img.hennaFlower,
  ],
  chips: ["Threading", "Brows", "Lash lift", "Facials", "Waxing", "BB Glow", "Microblading", "Ear candling"],
};

export const services = [
  "Threading",
  "Facials",
  "Waxing",
  "Ear candling",
  "Microdermabrasion",
  "Microblading",
  "BB Glow",
  "Eyelash extensions",
  "Lash lifts",
  "Permanent makeup",
];
// TODO: confirm. Sugaring is mentioned in a review and on the in-salon price board (gallery-10). Henna is on the board and in photos. Confirm before listing either as a service.

export const categories = [
  {
    name: "brows",
    href: "/services/threading",
    cta: "See brow treatments",
    image: img.threadingSalon,
    video: undefined as string | undefined, // TODO: client to supply a short clip
  },
  {
    name: "skin",
    href: "/services/facials",
    cta: "See skin treatments",
    image: img.ledFacial, // NEEDS PHOTO: a tall, high-res skin shot (the charcoal mask is only 500px)
    video: undefined as string | undefined, // TODO: client to supply a short clip
  },
  {
    name: "lashes",
    href: "/services/lashes",
    cta: "See lash treatments",
    image: img.browClient, // NEEDS PHOTO: real lash work (lift/extensions)
    video: undefined as string | undefined, // TODO: client to supply a short clip
  },
];

export const gallery = {
  feature: img.threadingSalon,
  // 5×2 dashboard; selected cells are 1, 4, 7
  grid: [
    img.threadingClose,
    img.browMapping,
    img.browsShaped,
    img.happyClient,
    img.hennaFlower,
    img.browClient,
    img.charcoalMask,
    img.hennaPaisley,
    img.hennaApply,
    img.ledFacial,
  ],
  selected: [0, 3, 6],
  // ≤991 collage
  alt: {
    left: [img.browsShaped, img.threadingClose],
    mid: [img.threadingSalon, img.browClient],
    right: [img.browMapping, img.charcoalMask],
  },
};

export type Treatment = {
  id: string;
  slug: string;
  gradient: "s1" | "s2" | "s3" | "s4";
  title: [string, string]; // [plain, italic]
  fact: string;
  factBefore?: string;
  factAfter?: string;
  bullets: { tag: string; text: string }[]; // TODO: client review
  cards: { image: Img; chip?: string; pick?: boolean }[];
  caption: { label: string; href: string; glyph: string; external?: boolean };
};

export const treatments: Treatment[] = [
  {
    id: "threading",
    slug: "threading",
    gradient: "s1",
    title: ["Brow", "threading."],
    fact: "brows",
    bullets: [
      { tag: "Precise shaping", text: "Clean, defined lines, shaped to suit your face and the look you want." },
      { tag: "An alternative to waxing", text: "No hot wax on the delicate skin around your eyes, just a fine cotton thread." },
    ],
    cards: [
      { image: img.threadingSalon },
      { image: img.threadingClose, chip: "Popular", pick: true },
      { image: img.browsShaped },
      { image: img.happyClient },
    ],
    caption: { label: "Read more · Threading", href: "/services/threading", glyph: "→" },
  },
  {
    id: "facials",
    slug: "facials",
    gradient: "s2",
    title: ["Facials that", "glow."],
    fact: "skin",
    bullets: [
      { tag: "Deep cleanse", text: "Quality ingredients lift away dirt and impurities from deep in the skin." },
      { tag: "Softer, brighter skin", text: "Gentle exfoliation and a boost to circulation leave skin soft and radiant." },
    ],
    cards: [
      { image: img.ledFacial }, // the 1400px photo takes the big card; the 500px ones stay small
      { image: img.charcoalMask },
      { image: img.microderm },
      { image: img.bbGlowPen },
    ],
    caption: { label: "Read more · Facials", href: "/services/facials", glyph: "→" },
  },
  {
    id: "microblading",
    slug: "microblading",
    gradient: "s3",
    title: ["Microblading,", "perfected."],
    fact: "18 mo",
    factBefore: "Results last up to",
    factAfter: "with proper care",
    bullets: [
      { tag: "Hair-like strokes", text: "Fine strokes that mimic real hairs fill gaps for a defined but natural brow." },
      { tag: "Semi-permanent", text: "A brow tattoo that softens gradually. Look after it and it lasts up to 18 months." },
    ],
    cards: [
      { image: img.browMapping },
      { image: img.browsShaped },
      { image: img.pmuPen },
      { image: img.pmuDuo },
    ],
    caption: { label: "Read more · Microblading", href: "/services/microblading", glyph: "→" },
  },
  {
    id: "lashes",
    slug: "lashes",
    gradient: "s4",
    title: ["Lashes,", "lifted."],
    fact: "lashes",
    bullets: [
      { tag: "Lift or extensions", text: "Lift your own lashes, or add extensions for extra length and fullness." },
      { tag: "Longer, darker lashes", text: "Lashes look longer, thicker and darker, with no mascara needed." },
    ],
    cards: [
      { image: img.browClient }, // big card needs a large photo; the 400px-tall banner stays small
      { image: img.browsLashes },
      { image: img.browsLashes2 }, // TODO: client to supply real lash-lift / extension photos
      { image: img.browsShaped },
    ],
    caption: { label: "Read more · Lashes", href: "/services/lashes", glyph: "→" },
  },
];

// ---------------------------------------------------------------- reviews
// Word for word from the Yelp reviews shown on /testimonials (fetched 2026-12-17). Do not edit.

export type Review = { name: string; date: string; text: string; source: "Yelp" };

export const reviews: Review[] = [
  {
    name: "Bernice M.",
    date: "2022-09-24",
    source: "Yelp",
    text: "100% threading over waxing. Waxing made my eyebrows thin. Now I come with jasmine to thread my eyebrows  and she fixed my eyebrows. I am happy with her work and I will continue to come with her.",
  },
  {
    name: "Séba C.",
    date: "2022-07-14",
    source: "Yelp",
    text: "first of all I have to start off by saying as a man it's very hard to find a. good eyebrow specialist that won't ruin y'a face! so when I first walked in to Meet BINDI she was extremely understanding to the shape of Eyebrows I was going for since I have really thick eyebrows. I simply wanted them cleaned up and she delivered which I Love!!!!! i have been going to her for almost 10 years and will not let anyone touch my eyebrows! I drive all the way from Culver city just to north Hollywood because she's on point and confident in what she is doing. Secondly, I am very Hairy, and her abilityand skill sets to make my skin look smooth and hairless is amazing because she can do it all whether its Sugaring, Waxing, facials you name it BINDI a and her Team are amazing.",
  },
  {
    name: "Diana L.",
    date: "2022-07-13",
    source: "Yelp",
    text: "I've been coming here for over 8 yrs! Quick and excellent services at great prices. Ask for Jasmine. She always gets my eyebrows done perfectly! They have new great services! Check out their facials packages!",
  },
  {
    name: "Maya I.",
    date: "2022-07-12",
    source: "Yelp",
    text: "Bindi is the best at eyebrows! She did amazing on my mom as well as me. I highly recommend",
  },
  {
    name: "Vanessa G.",
    date: "2022-07-11",
    source: "Yelp",
    text: "Great place go to bindi for good eyebrows :))",
  },
  {
    name: "Natalia A.",
    date: "2022-07-11",
    source: "Yelp",
    text: "While walking by she noticed that my eyebrows were not done right she offered to help and left them much better, she was very nice and excellent service!",
  },
  {
    name: "Ruth R.",
    date: "2022-07-09",
    source: "Yelp",
    // TODO: confirm. "Helena tattoo" may be henna, microblading or permanent makeup.
    text: "Hello we like the service I did Helena tattoo it's awesome highly recommend clean place good staff bindi is best for eyebrows or Helena love it",
  },
];

export const reviewsUrl = socials.yelp.href;

/** Trim at a word boundary to about `max` characters, with an ellipsis. */
export function trimQuote(text: string, max = 220) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:!]+$/, "") + "…";
}

export function formatDate(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

// ---------------------------------------------------------------- service pages

export type Service = {
  slug: string;
  name: string;
  title: [string, string];
  intro: string;
  /** verbatim write-up from the old site's page for this service, with its heading */
  page?: { heading: string; body: string; teaser: string };
  points: string[];
  images: Img[];
  price: string; // TODO
  duration: string; // TODO
};

export const servicePages: Service[] = [
  {
    slug: "threading",
    name: "Threading",
    title: ["Brow", "threading."],
    intro:
      "A fine cotton thread, twisted and rolled across the skin, lifts unwanted hair in clean lines. It's how we shape brows, and it works for the upper lip, chin, sides and full face too.",
    points: [
      "Precise shaping for a defined, natural brow",
      "No hot wax on the delicate skin around your eyes",
      "Brows, upper lip, chin, forehead, sides and full face",
    ],
    images: [img.threadingSalon, img.threadingClose, img.browsShaped],
    price: "TODO: confirm prices",
    duration: "TODO: confirm duration",
  },
  {
    slug: "facials",
    name: "Facials",
    title: ["Facials that", "glow."],
    intro:
      "A facial at Krk is time to switch off. We use quality ingredients to deep-cleanse the skin and clear away dirt and impurities, then gently exfoliate and boost circulation so skin feels softer and looks more radiant.",
    page: {
      heading: "Facials by Krk Threading Salon and Spa",
      body: "Facials are an important step in any skincare routine, and our facials offer a luxurious experience that you can enjoy in a relaxing and comfortable environment at Krk Threading Salon and Spa. We use only high-quality ingredients that help deep clean the skin, thoroughly removing dirt and other impurities. In addition, our facials include special techniques designed to boost circulation and gently exfoliate the skin, providing a new level of softness and radiance. We are the go-to beauty salon in the area and are committed to your satisfaction! In addition, we offer permanent makeup and eyelash extensions to enhance your beauty and confidence. Book an appointment with us today.",
      teaser: "Facials are an important step in any skincare routine, and our facials offer a luxurious experience that you can enjoy in a relaxing and comfortable environment at Krk Threading Salon and Spa. We...",
    },
    points: ["Deep cleanse with quality ingredients", "Gentle exfoliation", "A boost to circulation for softer, brighter skin"],
    images: [img.ledFacial, img.charcoalMask],
    price: "TODO: confirm prices",
    duration: "TODO: confirm duration",
  },
  {
    slug: "microdermabrasion",
    name: "Microdermabrasion",
    title: ["Microdermabrasion,", "refined."],
    intro:
      "Microdermabrasion lifts away impurities from the skin's surface. It softens skin, brightens the complexion and softens the look of fine wrinkles and discolouration, improving tone and texture at a fair price.",
    page: {
      heading: "Microdermabrasion by Krk Threading Salon and Spa",
      body: "Krk Threading Salon and Spa can help you put your best face forward with our microdermabrasion services. By removing impurities from the skin's surface, microdermabrasion rejuvenates and helps clear away wrinkles and discoloration. With microdermabrasion, you'll walk away with softer skin and a brighter complexion that will have you looking and feeling your best. Our team of professionals can provide you with everything you need to improve your skin's tone, texture, and overall appearance at a fair price. Furthermore, we offer eyelash extensions and eyelash lifts to make them appear longer, thicker and darker. Call Krk Threading Salon and Spa today to schedule an appointment!",
      teaser: "Krk Threading Salon and Spa can help you put your best face forward with our microdermabrasion services. By removing impurities from the skin's surface, microdermabrasion rejuvenates and helps...",
    },
    points: ["Removes surface impurities", "Softer skin and a brighter complexion", "Softens the look of wrinkles and discolouration"],
    images: [img.microderm, img.microdermDuo],
    price: "TODO: confirm prices",
    duration: "TODO: confirm duration",
  },
  {
    slug: "microblading",
    name: "Microblading",
    title: ["Microblading,", "perfected."],
    intro:
      "Microblading is semi-permanent brow tattooing. Fine strokes that mimic real hairs fill gaps and give you a defined but natural brow. With proper care, results last up to 18 months.",
    page: {
      heading: "Microblading by Krk Threading Salon and Spa",
      body: "Are you looking for a way to enhance your eyebrows and add definition? Then, microblading could be the perfect solution for you! Microblading is a semi-permanent form of eyebrow tattooing that provides natural-looking results. It helps fill in any gaps to create a more defined look. The procedure is relatively straightforward and involves using fine needles to simulate the look of natural hairs. And, with proper care and maintenance, microblading can give you fuller, natural-looking eyebrows that last up to 18 months. Moreover, we offer facials, including BB glow facials, to reduce skin discoloration, even skin tone, and fewer wrinkles and fine lines. Contact Krk Threading Salon and Spa to schedule an appointment today!",
      teaser: "Are you looking for a way to enhance your eyebrows and add definition? Then, microblading could be the perfect solution for you! Microblading is a semi-permanent form of eyebrow tattooing that...",
    },
    points: ["Hair-like strokes for a natural finish", "Fills gaps and adds definition", "Results last up to 18 months with proper care"],
    images: [img.browMapping, img.browsShaped, img.pmuPen],
    price: "TODO: confirm prices",
    duration: "TODO: confirm duration and aftercare",
  },
  {
    slug: "bb-glow",
    name: "BB Glow",
    title: ["BB Glow,", "restored."],
    intro:
      "A BB Glow facial brings back your skin's natural glow. It nourishes and hydrates, and targets fine lines and discolouration. It's a lovely treat before a wedding, party or special occasion.",
    page: {
      heading: "BB Glow Facials by Krk Threading Salon and Spa",
      body: "BB glow facials can help restore your skin's natural glow, giving you remarkably radiant results. Our luxurious facials are designed to nourish and hydrate the skin while soothing and calming the mind. Our facials target your specific needs and can help minimize imperfections such as wrinkles, discolorations, and fine lines. They're also great for special occasions when you need that extra confidence boost! Indulge in one of our BB glow facials today to experience pure relaxation while achieving visible results. In addition, we offer threading and waxing services to remove the excess hair on your face and body. Book an appointment with Krk Threading Salon and Spa today!",
      teaser: "BB glow facials can help restore your skin's natural glow, giving you remarkably radiant results. Our luxurious facials are designed to nourish and hydrate the skin while soothing and calming the...",
    },
    points: ["Restores a natural glow", "Nourishes and hydrates", "Targets fine lines and discolouration"],
    images: [img.bbGlowPen, img.bbGlowDuo],
    price: "TODO: confirm prices",
    duration: "TODO: confirm duration",
  },
  {
    slug: "lashes",
    name: "Lashes",
    title: ["Lashes,", "lifted."],
    intro:
      "Choose a lash lift to curl and lift your own lashes, or extensions for extra length and fullness. Either way, lashes look longer, thicker and darker.",
    points: ["Lash lifts", "Eyelash extensions", "Longer, thicker, darker-looking lashes"],
    images: [img.browClient, img.browsLashes],
    price: "TODO: confirm prices",
    duration: "TODO: confirm duration",
  },
  {
    slug: "waxing",
    name: "Waxing",
    title: ["Waxing,", "smoothed."],
    intro: "Waxing for face and body, for smooth skin that lasts. Not sure whether waxing or threading suits you best? Ask us when you call.",
    points: ["Face and body", "Smooth, longer-lasting results"],
    images: [img.happyClient, img.browClient], // TODO: client to supply waxing photos
    price: "TODO: confirm prices",
    duration: "TODO: confirm duration",
  },
];

// Every real photo, for /gallery.
export const galleryPage: Img[] = [
  img.threadingSalon,
  img.threadingClose,
  img.browMapping,
  img.browsShaped,
  img.happyClient,
  img.hennaFlower,
  img.browClient,
  img.hennaPaisley,
  img.storefront,
  img.charcoalMask,
  img.ledFacial,
  img.hennaApply,
  img.browsLashes2,
];

// ---------------------------------------------------------------- navigation

export const nav = {
  services: [
    { label: "Threading", href: "/#threading" },
    { label: "Facials", href: "/#facials" },
    { label: "Microblading", href: "/#microblading" },
    { label: "BB Glow", href: "/services/bb-glow" },
    { label: "Lashes", href: "/#lashes" },
  ],
  salon: [
    { label: "About", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
  ],
  social: [socials.instagram, socials.facebook, socials.yelp, socials.google, socials.x, socials.youtube],
};
