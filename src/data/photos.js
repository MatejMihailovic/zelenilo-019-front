// Project photos shown in the slideshow and around the site.
//
// To add a photo: drop a .jpg/.jpeg into src/assets/work/ and add an entry below
// (the `id` is the file name without extension). Resized AVIF/WebP versions (max. 1600 px)
// are generated automatically at build time by vite-imagetools, so photos straight
// from a phone camera are fine.

const thumbs = import.meta.glob("../assets/work/*.{jpg,jpeg}", {
  import: "default",
  eager: true,
  query: "?w=360&format=webp&quality=70&as=metadata:src",
});
// Served to the few browsers without AVIF support.
const fallbacks = import.meta.glob("../assets/work/*.{jpg,jpeg}", {
  import: "default",
  eager: true,
  query: "?w=1600&h=1600&fit=inside&format=webp&quality=70&as=metadata:src;width;height",
});
const avifMedium = import.meta.glob("../assets/work/*.{jpg,jpeg}", {
  import: "default",
  eager: true,
  query: "?w=960&h=960&fit=inside&format=avif&quality=50&as=metadata:src;width",
});
const avifLarge = import.meta.glob("../assets/work/*.{jpg,jpeg}", {
  import: "default",
  eager: true,
  query: "?w=1600&h=1600&fit=inside&format=avif&quality=50&as=metadata:src;width",
});

function buildSrcSet(variants) {
  const seen = new Set();
  return variants
    .filter(({ width }) => !seen.has(width) && seen.add(width))
    .map(({ src, width }) => `${src} ${width}w`)
    .join(", ");
}

function resolveImage(id) {
  const key = [`../assets/work/${id}.jpg`, `../assets/work/${id}.jpeg`].find((path) => fallbacks[path]);
  if (!key) throw new Error(`Missing photo: src/assets/work/${id}.jpg`);
  return {
    src: fallbacks[key].src,
    width: fallbacks[key].width,
    height: fallbacks[key].height,
    thumb: thumbs[key].src,
    avifSrcSet: buildSrcSet([avifMedium[key], avifLarge[key]]),
  };
}

// Order here is the order of the slideshow.
const PHOTOS = [
  {
    id: "garden-08",
    category: "gardens",
    caption: {
      sr: "Bočno dvorište — staza, travnjak i orezano žbunje",
      en: "Side yard — path, lawn and trimmed shrubs",
      de: "Seitlicher Hof – Weg, Rasen und geschnittene Sträucher",
    },
  },
  {
    id: "park-04",
    category: "parks",
    caption: {
      sr: "Održavanje parka — košenje travnjaka među mladim stablima",
      en: "Park maintenance — mowing the lawn among young trees",
      de: "Parkpflege – Rasenmähen zwischen jungen Bäumen",
    },
  },
  {
    id: "garden-05",
    category: "gardens",
    caption: {
      sr: "Travnjak i cvetno žbunje uz baštenski zid",
      en: "Lawn and flowering shrubs along the garden wall",
      de: "Rasen und Blütensträucher entlang der Gartenmauer",
    },
  },
  {
    id: "garden-04",
    category: "gardens",
    caption: {
      sr: "Ukrasna leja sa hostama ispred ulaza",
      en: "Ornamental bed with hostas by the entrance",
      de: "Zierbeet mit Funkien am Eingang",
    },
  },
  {
    id: "vineyard-before",
    category: "vineyards",
    caption: {
      sr: "Vinograd pre raščišćavanja",
      en: "Vineyard before clearing",
      de: "Weinberg vor dem Freischneiden",
    },
  },
  {
    id: "vineyard-after",
    category: "vineyards",
    caption: {
      sr: "Vinograd posle raščišćavanja i košenja",
      en: "Vineyard after clearing and mowing",
      de: "Weinberg nach dem Freischneiden und Mähen",
    },
  },
  {
    id: "park-01",
    category: "parks",
    caption: {
      sr: "Uređenje zelene površine između zgrada — sadnja mladih stabala",
      en: "Renovating a green space between apartment blocks — planting young trees",
      de: "Neugestaltung einer Grünfläche zwischen Wohnblöcken – Pflanzung junger Bäume",
    },
  },
  {
    id: "garden-09",
    category: "gardens",
    caption: {
      sr: "Nova leja sa kamenom ivicom i baštenskim svetiljkama",
      en: "New planting bed with stone edging and garden lights",
      de: "Neues Pflanzbeet mit Steineinfassung und Gartenleuchten",
    },
  },
  {
    id: "garden-03",
    category: "gardens",
    caption: {
      sr: "Staza od kamenih ploča kroz travnjak",
      en: "Stone-slab path across the lawn",
      de: "Trittplattenweg durch den Rasen",
    },
  },
  {
    id: "forest-05",
    category: "forests",
    caption: {
      sr: "Planinska šuma u jesen",
      en: "Mountain forest in autumn",
      de: "Bergwald im Herbst",
    },
  },
  {
    id: "park-02",
    category: "parks",
    caption: {
      sr: "Mlada stabla posađena uz stazu",
      en: "Newly planted young trees along the path",
      de: "Frisch gepflanzte junge Bäume am Weg",
    },
  },
  {
    id: "garden-07",
    category: "gardens",
    caption: {
      sr: "Prednje dvorište sa magnolijom, klekom i saksijama",
      en: "Front yard with magnolia, junipers and potted plants",
      de: "Vorgarten mit Magnolie, Wacholder und Kübelpflanzen",
    },
  },
  {
    id: "forest-01",
    category: "forests",
    caption: {
      sr: "Pogled sa šumskog terena na obalu",
      en: "View from the forest site towards the shore",
      de: "Blick vom Waldgelände auf das Ufer",
    },
  },
  {
    id: "park-03",
    category: "parks",
    caption: {
      sr: "Ukrasna trešnja u cvatu tokom radova na uređenju",
      en: "Ornamental cherry in bloom during landscaping works",
      de: "Blühende Zierkirsche während der Gestaltungsarbeiten",
    },
  },
  {
    id: "garden-01",
    category: "gardens",
    caption: {
      sr: "Uređeno dvorište sa travnjakom i ukrasnim četinarima",
      en: "Tidy yard with a lawn and ornamental conifers",
      de: "Gepflegter Hof mit Rasen und Ziernadelgehölzen",
    },
  },
  {
    id: "forest-02",
    category: "forests",
    caption: {
      sr: "Hrastova šuma sa čistim podrastom",
      en: "Oak forest with a clear understory",
      de: "Eichenwald mit freiem Unterwuchs",
    },
  },
  {
    id: "garden-02",
    category: "gardens",
    caption: {
      sr: "Pokošen travnjak i orezana živa ograda u hladu",
      en: "Freshly mown lawn and trimmed hedge in the shade",
      de: "Frisch gemähter Rasen und geschnittene Hecke im Schatten",
    },
  },
  {
    id: "garden-06",
    category: "gardens",
    caption: {
      sr: "Dvorište sa kamenom stazom i mladim drvećem",
      en: "Yard with a stone path and young trees",
      de: "Hof mit Steinweg und jungen Bäumen",
    },
  },
  {
    id: "forest-03",
    category: "forests",
    caption: {
      sr: "Obeležena stabla u hrastovoj šumi",
      en: "Marked trees in an oak forest",
      de: "Markierte Bäume im Eichenwald",
    },
  },
  {
    id: "forest-06",
    category: "forests",
    caption: {
      sr: "Pogled na dolinu sa šumskog terena",
      en: "View over the valley from the forest site",
      de: "Blick ins Tal vom Waldgelände",
    },
  },
];

export const CATEGORIES = ["gardens", "parks", "vineyards", "forests"];

const photos = PHOTOS.map((photo) => ({ ...photo, ...resolveImage(photo.id) }));

export const photoById = Object.fromEntries(photos.map((photo) => [photo.id, photo]));

export default photos;
