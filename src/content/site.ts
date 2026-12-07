// All copy and media for the site lives here.
// Artwork titles, media, sizes and statements come from the artist's own Instagram captions;
// biography, awards and exhibitions come from the Vascan "Cre8ive of the week" feature.

export type Img = { src: string; w: number; h: number; alt: string };

export const site = {
  name: "Popoola Nurudeen",
  short: "Nurudeen",
  role: "Visual Artist",
  city: "Lagos, Nigeria",
  url: "https://nurudeenpopoola.vercel.app",
  tagline: "Communicating with the BLUE — art as a mirror, colour as a voice.",
  // Add a public email address here to show it on the contact page and in the footer.
  email: "",
  instagram: { handle: "@nurudeenpopoola", href: "https://instagram.com/nurudeenpopoola" },
  vascan: "https://creatives.vascan.io/r/nurudeen-popoola",
};

export const socials = [
  { label: "Instagram", href: site.instagram.href },
  { label: "Vascan", href: site.vascan },
];

export const bio = {
  short:
    "Popoola Nurudeen is a Nigerian visual artist working in Lagos. His paintings render people in deep blue — a colour he treats not as sadness but as depth — set against bold fields of colour, haloed like icons, holding the small objects that carry their stories.",
  paragraphs: [
    "He obtained a Higher National Diploma (HND) in Fine Art, specialising in Painting, from Yaba College of Technology, Lagos, where he received several distinctions, including Best Student in Painting (2014 and 2015) and Overall Best Graduating Student in the School of Art, Design and Printing (2016).",
    "His achievements include winning the World Bipolar Day Art Competition (2018), receiving the Best Painting/Mixed Media award at the Life in My City Arts Festival (LIMCAF) (2018), and being a finalist at the Annual NOK Exhibition in 2023.",
    "Nurudeen has participated in numerous solo, duo and group exhibitions locally and internationally, including the Dak’Art Biennale, Senegal (2022), Green Fuse, Graham Contemporary, Johannesburg (2023), Off Confines (2024), Roots & Horizons (2025), and The Quiet Between Us, his third solo exhibition, held at TR Art Gallery, Lagos, in 2026.",
  ],
  practice: [
    "Portrait painting is one of the ways I find myself reconnecting with pure Impressionism and Realism.",
    "The way charcoal glides across the surface is one of the many reasons it remains one of my favourite mediums.",
  ],
};

export const stats = [
  { value: "03", label: "Solo exhibitions" },
  { value: "03", label: "Countries exhibited" },
  { value: "2018", label: "LIMCAF best painting" },
];

export const exhibitions = [
  { year: "2026", title: "The Quiet Between Us", venue: "TR Art Gallery, Lagos", note: "Third solo exhibition" },
  { year: "2025", title: "Roots & Horizons", venue: "", note: "" },
  { year: "2024", title: "Off Confines", venue: "", note: "" },
  { year: "2023", title: "Green Fuse", venue: "Graham Contemporary, Johannesburg", note: "" },
  { year: "2023", title: "Annual NOK Exhibition", venue: "", note: "Finalist" },
  { year: "2022", title: "Dak’Art Biennale", venue: "Dakar, Senegal", note: "" },
];

export const awards = [
  { year: "2023", title: "Finalist, Annual NOK Exhibition" },
  { year: "2018", title: "Best Painting / Mixed Media, Life in My City Arts Festival (LIMCAF)" },
  { year: "2018", title: "Winner, World Bipolar Day Art Competition" },
  { year: "2016", title: "Overall Best Graduating Student, School of Art, Design and Printing, Yaba College of Technology" },
  { year: "2014–15", title: "Best Student in Painting, Yaba College of Technology" },
];

export type Work = {
  slug: string;
  title: string;
  series?: string;
  category: "Painting" | "Charcoal";
  medium: string;
  size: string;
  year: string;
  status: "Not available" | "Enquire";
  excerpt: string;
  story: string[];
  image: Img;
  gallery: Img[];
  video?: { src: string; poster: string };
};

const img = (src: string, w: number, h: number, alt: string): Img => ({ src, w, h, alt });

export const works: Work[] = [
  {
    slug: "the-colour-of-character",
    title: "The Colour of Character",
    series: "Iwa series",
    category: "Painting",
    medium: "Acrylic on canvas",
    size: "46 × 46 in",
    year: "2026",
    status: "Enquire",
    excerpt: "Character is never a single colour.",
    story: [
      "Character is never a single colour. It changes with circumstance, adapts to its surroundings, yet carries within it something that remains true.",
      "She sits with quiet grace, the chameleon resting upon her hand — a symbol of transformation, adaptability, and the wisdom to evolve without losing oneself.",
      "Her blue skin speaks of identity and inner strength, while the marks upon her face carry memory and heritage.",
      "Iwa is not simply how we appear; it is what remains beneath every colour, every change, every season of becoming.",
      "Sometimes, the greatest act of transformation is becoming more of who we truly are.",
    ],
    image: img("/works/colour-of-character.jpg", 1785, 1800, "The Colour of Character — a blue-skinned woman in a cream dress holds a chameleon before a stained-glass arch"),
    gallery: [img("/works/colour-of-character-detail.jpg", 1785, 1800, "Detail of the face, tribal marks and gold earrings")],
    video: { src: "/video/colour-of-character-reel.mp4", poster: "/video/colour-of-character-reel.jpg" },
  },
  {
    slug: "iwalewa",
    title: "Iwalewa",
    series: "Iwa series",
    category: "Painting",
    medium: "Acrylic on canvas",
    size: "40 × 42 in",
    year: "2026",
    status: "Enquire",
    excerpt: "The Beauty of Being. Iwa ni ewa — a good character is beautiful.",
    story: [
      "There is a beauty that does not ask to be seen. It lives quietly in the way we carry ourselves, in the things we nurture, in the responsibilities we hold close, and in the character we reveal when no one is watching.",
      "She turns, not to be admired, but to remind us that beauty is more than the face. The hen rests in her hands — a symbol of care, provision, patience and home.",
      "And behind her, colours unfold like fragments of a life: joy, struggle, memory, hope. Her blue is not sadness. It is depth. A quiet ocean of stories beneath the surface.",
      "She wears her headscarf like a crown, not because she seeks a throne, but because there is dignity in knowing who you are.",
      "Iwa ni ewa. Indeed… a good character is beautiful! For when everything else fades — the clothes, the colours, the applause, even the image we leave behind — what remains is the person we chose to become.",
    ],
    image: img("/works/iwalewa.jpg", 1800, 1696, "Iwalewa — a blue-skinned woman in a red headscarf holds a hen, framed in a circle of colour"),
    gallery: [img("/works/iwalewa-detail.jpg", 1800, 1698, "Close detail of the face with tribal marks and red lips")],
    video: { src: "/video/iwalewa-reel.mp4", poster: "/video/iwalewa-reel.jpg" },
  },
  {
    slug: "within-the-lagos-lines",
    title: "Within The Lagos Lines",
    category: "Painting",
    medium: "Mixed media on canvas",
    size: "60 × 48 in",
    year: "2026",
    status: "Not available",
    excerpt: "She is reading the magazine. He might already be reading her heart.",
    story: [
      "In a city that never slows down, two young hearts share a moment that might be the beginning of something beautiful.",
      "She is absorbed in the details of a magazine, while he seems more interested in the story unfolding beside him. Perhaps he is admiring her, searching for the courage to speak, or quietly wondering if she might feel the same way.",
      "The yellow and black lines evoke Lagos, a city of endless movement, unexpected encounters, and love stories waiting to happen.",
      "She is reading the magazine. He might already be reading her heart. And somewhere between the lines of Lagos, a love story may be finding its first words.",
    ],
    image: img("/works/within-the-lagos-lines.jpg", 1480, 1800, "Within The Lagos Lines — a young couple in blue reads a magazine against yellow and black lines"),
    gallery: [
      img("/works/lagos-lines-detail-1.jpg", 1480, 1800, "Detail of the young man in a green cap and glasses"),
      img("/works/lagos-lines-detail-2.jpg", 1480, 1800, "Detail of the young woman reading"),
      img("/works/lagos-lines-wall.jpg", 1480, 1800, "The painting hung above a stairwell"),
    ],
  },
  {
    slug: "an-ode-to-forever",
    title: "An Ode to Forever",
    category: "Painting",
    medium: "Acrylic on canvas",
    size: "60 × 48 in",
    year: "2026",
    status: "Not available",
    excerpt: "Love is a beautiful story written in colours, gestures and promises.",
    story: [
      "Love is a beautiful story written in colours, gestures and promises. Against a vibrant backdrop of many hues, a red rose whispers of passion, wine and grapes celebrate life’s sweetness, while an old typewriter holds a timeless declaration: “I will love you now and forever.”",
      "Perhaps love is not just about the moments we share, but the promises we keep. The rose may wither, the wine may run dry, and the pages may grow old, but some promises are meant to outlive time.",
      "I will love you now and forever.",
    ],
    image: img("/works/ode-to-forever.jpg", 1468, 1800, "An Ode to Forever — a couple in blue reads a letter beside wine, a rose and a typewriter"),
    gallery: [
      img("/works/ode-detail.jpg", 1468, 1800, "Detail of the couple’s faces with halos"),
      img("/works/ode-wall.jpg", 1468, 1800, "The painting hung on a white wall"),
      img("/studio/ode-artist-1.jpg", 1350, 1800, "The artist standing beside An Ode to Forever"),
    ],
    video: { src: "/video/ode-to-forever-reel.mp4", poster: "/video/ode-to-forever-reel.jpg" },
  },
  {
    slug: "beyond-my-beginnings",
    title: "Beyond My Beginnings",
    category: "Painting",
    medium: "Acrylic on canvas",
    size: "60 × 40 in",
    year: "2026",
    status: "Enquire",
    excerpt: "Greatness is not determined by where we begin, but by how far we dare to dream.",
    story: [
      "Greatness is not determined by where we begin, but by how far we dare to dream.",
      "In “Beyond My Beginnings” the streets in the background represent our different beginnings, reminding us that our circumstances should never limit our aspirations.",
      "The lilac backdrop, royal chair and golden vase symbolise royalty, greatness and distinction — a reminder that we can become kings and queens in whatever fields we choose to pursue.",
      "The young boy embodies hope and the possibilities of tomorrow, while the white rabbit represents the tenderness and innocence of childhood.",
      "Our beginnings do not have to define our destinations. Dream bigger, aspire higher.",
    ],
    image: img("/works/beyond-my-beginnings.jpg", 1350, 1800, "Beyond My Beginnings — a blue-skinned boy on a wooden throne holds a white rabbit, a golden vase beside him"),
    gallery: [],
    video: { src: "/video/beyond-my-beginnings-reel.mp4", poster: "/video/beyond-my-beginnings-reel.jpg" },
  },
  {
    slug: "the-blue-of-yesterday",
    title: "The Blue of Yesterday",
    category: "Painting",
    medium: "Acrylic on canvas",
    size: "48 × 36 in",
    year: "2026",
    status: "Not available",
    excerpt: "He is not simply sitting — he is remembering.",
    story: [
      "He sits where memory meets the present, wrapped in shades of blue — the colour of silence, distance, and stories never fully told.",
      "Behind him, an old portrait hangs on a wounded wall, quietly witnessing another time.",
      "The cracks reveal history, the blue carries the weight of memory, and his stillness speaks of things words cannot explain.",
      "He is not simply sitting — he is remembering.",
    ],
    image: img("/works/blue-of-yesterday.jpg", 848, 1113, "The Blue of Yesterday — a man in a blue suit sits backwards on a chair before a cracked yellow wall and an old portrait"),
    gallery: [
      img("/works/blue-of-yesterday-detail-1.jpg", 1350, 1800, "Detail of the face, halo and gilded frame"),
      img("/works/blue-of-yesterday-detail-2.jpg", 1350, 1800, "A brush loaded with blue paint held against the canvas"),
    ],
    video: { src: "/video/blue-of-yesterday-reel.mp4", poster: "/video/blue-of-yesterday-reel.jpg" },
  },
  {
    slug: "charcoal-studies",
    title: "Charcoal Studies",
    category: "Charcoal",
    medium: "Charcoal on paper",
    size: "16 × 11 in",
    year: "2026",
    status: "Enquire",
    excerpt: "On this rainy afternoon, my charcoal bar and paper are my hot cup of tea!",
    story: [
      "The way charcoal glides across the surface is one of the many reasons it remains one of my favourite mediums.",
      "On this rainy afternoon, my charcoal bar and paper are my hot cup of tea! I created these four sketches and must say, I’m quite pleased with how they turned out.",
    ],
    image: img("/works/sketch-03.jpg", 1350, 1800, "Charcoal portrait study of a young man looking straight ahead"),
    gallery: [
      img("/works/sketch-01.jpg", 1350, 1800, "Charcoal portrait study of a man in a headwrap"),
      img("/works/sketch-02.jpg", 1350, 1800, "Charcoal figure study of a woman in a bodice"),
      img("/works/sketch-04.jpg", 1350, 1800, "Charcoal profile study of a bearded man"),
      img("/studio/studio-1.jpg", 1350, 1800, "The artist seated beneath four framed charcoal studies"),
    ],
    video: { src: "/video/charcoal-sketches.mp4", poster: "/video/charcoal-sketches.jpg" },
  },
];

export const getWork = (slug: string) => works.find((w) => w.slug === slug);

export const studio = {
  hero: img("/studio/studio-2.jpg", 1350, 1800, "Popoola Nurudeen in his studio beneath framed charcoal studies"),
  a: img("/studio/studio-4.jpg", 1350, 1800, "The artist in a teal T-shirt, framed sketches on the wall above"),
  b: img("/studio/ode-artist-3.jpg", 1350, 1800, "The artist beside An Ode to Forever"),
  c: img("/studio/lagos-lines-artist.jpg", 1486, 1800, "The artist reading a magazine beside Within The Lagos Lines"),
  d: img("/studio/studio-3.jpg", 1350, 1800, "The artist seen from behind, looking up at his charcoal studies"),
  e: img("/studio/studio-5.jpg", 1350, 1800, "The artist seated, chin in hand, in his studio"),
  portrait: img("/studio/portrait-blue.jpg", 865, 1210, "Portrait of Popoola Nurudeen in a striped fila and round glasses, toned blue"),
};

export const reels = [
  { title: "The Blue of Yesterday", label: "In progress", src: "/video/blue-of-yesterday-brush.mp4", poster: "/video/blue-of-yesterday-brush.jpg", href: "/works/the-blue-of-yesterday" },
  { title: "Iwalewa", label: "Iwa series", src: "/video/iwalewa-reel.mp4", poster: "/video/iwalewa-reel.jpg", href: "/works/iwalewa" },
  { title: "Charcoal Studies", label: "On the wall", src: "/video/sketches-framed.mp4", poster: "/video/sketches-framed.jpg", href: "/works/charcoal-studies" },
  { title: "Beyond My Beginnings", label: "Details", src: "/video/beyond-my-beginnings-reel.mp4", poster: "/video/beyond-my-beginnings-reel.jpg", href: "/works/beyond-my-beginnings" },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/works" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
