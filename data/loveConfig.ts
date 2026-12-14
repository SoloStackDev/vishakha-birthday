import type { LoveConfig } from "@/types/love";

/**
 * ✏️  EVERYTHING PERSONAL LIVES IN THIS FILE.
 *
 * Change a value here and the website updates. Search for "TODO" to find what's
 * still optional to fill in (photo captions and dates).
 */
export const loveConfig: LoveConfig = {
  partnerName: "Vishakha",
  yourName: "Sumit",

  // The day we met (local time). Add a time if you remember it, e.g. "2026-05-27T18:30".
  relationshipStartDate: "2026-05-27",

  // Countdown popup: covers the site until this moment, then disappears.
  // "2026-12-15T00:00" = 12 midnight tonight. Set to null to turn the popup off.
  revealAt: "2026-12-15T00:00",

  hero: {
    image: "/images/hero.jpg",
    imageAlt: "The two of us together, smiling into the mirror",
    accentImage: "/images/memories/memory-01.jpg",
    accentImageAlt: "Our hands held together",
    heading: "Every love story is beautiful, but ours is my favourite.",
    headingHighlight: "ours is my favourite.",
    subtitle: "A little universe made just for us.",
    ctaLabel: "Explore Our Story",
  },

  timer: {
    heading: "We've been creating memories for…",
    subheading: "and I'd happily count every second again.",
  },

  // Photos live in /public/images/memories/. Add, remove or reorder freely.
  // TODO: add captions and dates where you'd like them (both are optional).
  memories: [
    { src: "/images/memories/memory-01.jpg", alt: "Our hands held together" },
    { src: "/images/memories/memory-02.jpg", alt: "Her smiling, close up" },
    { src: "/images/memories/memory-03.jpg", alt: "Her mirror selfie" },
    { src: "/images/memories/memory-04.jpg", alt: "The two of us in a mirror selfie" },
    { src: "/images/memories/memory-05.jpg", alt: "Her at a candlelit table overlooking the city" },
    { src: "/images/memories/memory-06.jpg", alt: "Our hands across the dinner table" },
    { src: "/images/memories/memory-07.jpg", alt: "Her at dinner, the city lights behind her" },
    { src: "/images/memories/memory-08.jpg", alt: "Holding hands at dinner" },
    { src: "/images/memories/memory-09.jpg", alt: "Her smiling in warm candlelight" },
    { src: "/images/memories/memory-10.jpg", alt: "Pizza and photo-booth strips" },
    { src: "/images/memories/memory-11.jpg", alt: "Our feet side by side" },
    { src: "/images/memories/memory-12.jpg", alt: "Her in a saree, in black and white" },
    { src: "/images/memories/memory-13.jpg", alt: "Her in a mustard saree" },
    { src: "/images/memories/memory-14.jpg", alt: "Our hands together in a cafe" },
    { src: "/images/memories/memory-15.jpg", alt: "Her among green hills" },
    { src: "/images/memories/memory-16.jpg", alt: "Her smiling at a cafe table" },
    { src: "/images/memories/memory-17.jpg", alt: "Her in a tea garden" },
    { src: "/images/memories/memory-18.jpg", alt: "Her in front of a carved wooden door" },
    { src: "/images/memories/memory-19.jpg", alt: "Her in a red saree beside a bonfire" },
    { src: "/images/memories/memory-20.jpg", alt: "Her on a balcony at night" },
    { src: "/images/memories/memory-21.jpg", alt: "Her mirror selfie in a golden outfit" },
    { src: "/images/memories/memory-22.jpg", alt: "Her mirror selfie in a floral dress" },
    { src: "/images/memories/memory-23.jpg", alt: "Her full-length mirror selfie" },
    { src: "/images/memories/memory-24.jpg", alt: "Her playing with her hair" },
    { src: "/images/memories/memory-25.jpg", alt: "Our hands, wrist watches side by side" },
    { src: "/images/memories/memory-26.jpg", alt: "Her looking out over the city at dinner" },
    { src: "/images/memories/memory-27.jpg", alt: "Her at a candlelit table, the city at dusk behind her" },
    { src: "/images/memories/memory-28.jpg", alt: "Our hands held together, watches side by side" },
    { src: "/images/memories/memory-29.jpg", alt: "Her at dinner in warm candlelight" },
    { src: "/images/memories/memory-30.jpg", alt: "Her in a brown lace top and necklace" },
    { src: "/images/memories/memory-31.jpg", alt: "Her holding a glass at dinner" },
    { src: "/images/memories/memory-32.jpg", alt: "Our hands intertwined" },
    { src: "/images/memories/memory-33.jpg", alt: "Her at our dinner table overlooking the city" },
    { src: "/images/memories/memory-34.jpg", alt: "Her necklace in golden light" },
    { src: "/images/memories/memory-35.jpg", alt: "Her at dinner, hand in her hair" },
    { src: "/images/memories/memory-36.jpg", alt: "Holding hands, close up" },
    { src: "/images/memories/memory-37.jpg", alt: "Her smiling at dinner" },
    { src: "/images/memories/memory-38.jpg", alt: "Her raising a glass" },
    { src: "/images/memories/memory-39.jpg", alt: "Her lace top in warm light" },
    { src: "/images/memories/memory-40.jpg", alt: "My watch and her hand" },
    { src: "/images/memories/memory-41.jpg", alt: "Our dinner table at night" },
    { src: "/images/memories/memory-42.jpg", alt: "Her sipping her drink" },
    { src: "/images/memories/memory-43.jpg", alt: "Her at dinner with the city lights" },
    { src: "/images/memories/memory-44.jpg", alt: "Our hands with matching watches" },
    { src: "/images/memories/memory-45.jpg", alt: "Her taking a sip, smiling" },
    { src: "/images/memories/memory-46.jpg", alt: "Her at dinner, looking away" },
    { src: "/images/memories/memory-47.jpg", alt: "Our hands and watches together" },
    { src: "/images/memories/memory-48.jpg", alt: "Her with a glass in hand" },
    { src: "/images/memories/memory-49.jpg", alt: "Our hands across the dinner table" },
    { src: "/images/memories/memory-50.jpg", alt: "Her behind a glass, city lights below" },
  ],

  // The letter. Each string in `paragraphs` is one paragraph.
  loveLetter: {
    greeting: "My love,",
    paragraphs: [
      "I want to be honest with you today. Before you, I really believed that nobody could handle me. I thought nobody would ever understand me properly, the way I actually am.",
      "And then you came and proved me wrong. You believed in me, even on the days I didn't believe in myself. You understood me without me having to explain everything.",
      "So thank you. Thank you for your support, for your patience, and for loving me the way you do. I don't always say it, but I see all of it, and I feel all of it.",
      "Today is a special day, and I am so, so happy that I get to be with you on it. Out of everyone in this world, I got you. I still can't believe how lucky that makes me.",
    ],
    closing: "Always yours,",
    signature: "Sumit",
  },

  forever: {
    heading: "If I had to choose again, I would still choose you.",
    backgroundImage: "/images/memories/memory-25.jpg",
    footer: "Made with all my love ❤️",
  },

  // Put an mp3 at public/music/our-song.mp3. The button stays hidden until the file exists.
  // Set to null to turn music off completely.
  music: { src: "/music/our-song.mp3", title: "Our song" },
};
