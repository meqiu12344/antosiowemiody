export type Honey = {
  slug: string;
  name: string;
  short: string;
  description: string;
  price: string;
  weight: string;
  origin: string;
  taste: string;
  color: string;
  season: string;
  benefits: string[];
  tags: string[];
  image: string;
};

export const honeys: Honey[] = [
  // --- Kategoria 40 zł ---
  {
    slug: "rzepakowy",
    name: "Miód rzepakowy",
    short: "Kremowy i łagodny. Idealny na serce i regenerację.",
    description:
      "Jeden z najpopularniejszych polskich miodów. Bardzo szybko krystalizuje, przyjmując białą lub kremową barwę i smarowną konsystencję. Jest lekkostrawny i doskonale przyswajalny przez organizm, co czyni go idealnym po wysiłku fizycznym i umysłowym.",
    price: "40 zł",
    weight: "400 g", // Zakładam standardową wagę, jak w poprzednim pliku
    origin: "Polskie pasieki",
    taste: "Bardzo słodki, łagodny",
    color: "Słomkowy do białego (po krystalizacji)",
    season: "Maj",
    benefits: ["Wspiera serce", "Szybka regeneracja", "Detoks wątroby"],
    tags: ["kremowy", "serce", "wątroba"],
    image: "/images/miod_rzepakowy.jpg",
  },
  {
    slug: "akacjowy",
    name: "Miód akacjowy",
    short: "Bardzo jasny i długo płynny. Przyjaciel żołądka.",
    description:
      "Uwielbiany za swoją delikatność i fakt, że najwolniej ulega krystalizacji. Dzięki dużej zawartości fruktozy jest bardzo słodki, ale łagodny. Polecany przy problemach z układem pokarmowym oraz dla dzieci, które nie lubią intensywnych smaków.",
    price: "40 zł",
    weight: "400 g",
    origin: "Polskie pasieki",
    taste: "Subtelny, bardzo słodki",
    color: "Prawie przezroczysty",
    season: "Przełom maja i czerwca",
    benefits: ["Łagodzi żołądek", "Wspomaga trawienie", "Dla diabetyków (łagodny)"],
    tags: ["żołądek", "płynny", "dzieci"],
    image: "/images/miod_akacjowy.jpg",
  },
  {
    slug: "lipowy",
    name: "Miód lipowy",
    short: "Najlepszy na przeziębienia. Działa napotnie i wykrztuśnie.",
    description:
      "Niezastąpiony w domowej apteczce. Posiada wyraźny aromat kwiatów lipy i lekko piekący posmak. Działa antyseptycznie, przeciwgorączkowo i uspokajająco. Idealny dodatek do herbaty z cytryną podczas jesiennych chłodów.",
    price: "40 zł",
    weight: "400 g",
    origin: "Polskie pasieki",
    taste: "Ostry, wyraźny, kwiatowy",
    color: "Złocisto-żółty",
    season: "Lipiec",
    benefits: ["Zwalcza przeziębienie", "Działa napotnie", "Ułatwia zasypianie"],
    tags: ["odporność", "grypa", "klasyk"],
    image: "/images/miod_lipowy.jpg",
  },
  {
    slug: "nostrzykowy",
    name: "Miód nostrzykowy",
    short: "Waniliowy aromat ukojnie nerwy. Obniża ciśnienie.",
    description:
      "Wyjątkowy miód o charakterystycznym, lekko waniliowym zapachu, wynikającym z zawartości kumaryny. Działa uspokajająco i nasennie. Polecany osobom żyjącym w stresie, cierpiącym na bezsenność oraz przy nadciśnieniu tętniczym.",
    price: "40 zł",
    weight: "400 g",
    origin: "Polskie pasieki",
    taste: "Słodki, lekko waniliowy",
    color: "Jasnożółty",
    season: "Lipiec",
    benefits: ["Uspokaja", "Obniża ciśnienie", "Na bezsenność"],
    tags: ["stres", "sen", "serce"],
    image: "/images/miod_nostrzykowy.jpg",
  },
  {
    slug: "nawlociowy",
    name: "Miód nawłociowy",
    short: "Polski miód Manuka. Strażnik układu moczowego.",
    description:
      "Nazywany 'nektarem życia'. Miód ten jest stosunkowo rzadki i trudny do pozyskania. Posiada silne właściwości antybiotyczne. Jest niezastąpiony w profilaktyce i leczeniu dolegliwości układu moczowego, nerek oraz prostaty.",
    price: "40 zł",
    weight: "400 g",
    origin: "Polskie pasieki",
    taste: "Słodki z kwaskowatą nutą",
    color: "Jasnożółty do bursztynowego",
    season: "Sierpień - wrzesień",
    benefits: ["Leczy drogi moczowe", "Wspiera nerki", "Silny antybiotyk"],
    tags: ["nerki", "antybiotyk", "odporność"],
    image: "/images/miod_nostrzykowy.jpg",
  },
  {
    slug: "gryczany",
    name: "Miód gryczany",
    short: "Ciemny i wyrazisty. Bogactwo żelaza dla serca.",
    description:
      "Miód dla koneserów o bardzo silnym, piekącym smaku i zapachu kwiatów gryki. Jest bogaty w żelazo i magnez, dlatego poleca się go przy anemii, osłabieniu oraz w profilaktyce chorób układu krążenia. Doskonały do wypieków (np. pierników).",
    price: "40 zł",
    weight: "400 g",
    origin: "Polskie pasieki",
    taste: "Ostry, korzenny",
    color: "Ciemnobrunatny",
    season: "Lipiec",
    benefits: ["Wzmacnia krążenie", "Bogaty w żelazo", "Oczyszcza organizm"],
    tags: ["anemia", "serce", "wyrazisty"],
    image: "/images/miod_gryczany.jpg",
  },

  // --- Kategoria 50 zł ---
  {
    slug: "faceliowy",
    name: "Miód faceliowy",
    short: "Królewski miód o cytrusowej nucie. Odkwasza organizm.",
    description:
      "Pozyskiwany z błękitnych kwiatów facelii. Ma bardzo przyjemny, delikatny smak, często określany jako lekko cytrusowy. Świetnie sprawdza się przy problemach żołądkowych, nadkwasocie oraz w stanach wyczerpania organizmu. Długo zachowuje płynność.",
    price: "50 zł",
    weight: "400 g",
    origin: "Polskie pasieki",
    taste: "Delikatny, lekko cytrusowy",
    color: "Jasnożółty do zielonkawego",
    season: "Czerwiec - lipiec",
    benefits: ["Obniża nadkwasotę", "Wspomaga trawienie", "Działa bakteriobójczo"],
    tags: ["żołądek", "cytrusowy", "delikatny"],
    image: "/images/miod_faceliowy.jpg",
  },
  {
    slug: "pylek-kwiatowy",
    name: "Pyłek Kwiatowy",
    short: "Naturalna bomba witaminowa. Energia i witalność.",
    description:
      "To nie miód, lecz pyłek kwiatowy zbierany przez pszczoły. Jest to jeden z najbardziej odżywczych produktów natury. Zawiera mnóstwo białka, witamin i minerałów. Idealny jako suplement diety wzmacniający odporność, poprawiający kondycję skóry i włosów oraz dodający energii.",
    price: "50 zł",
    weight: "200 g", // Pyłek jest lżejszy, zazwyczaj słoik mieści ok. 180-220g pyłku
    origin: "Polskie pasieki",
    taste: "Słodko-gorzki, ziołowy",
    color: "Wielobarwny (żółty, pomarańczowy, fioletowy)",
    season: "Cały sezon",
    benefits: ["Bomba witaminowa", "Wzmacnia włosy i paznokcie", "Regeneruje"],
    tags: ["superfood", "witaminy", "energia"],
    image: "/images/pylek_kwiatowy.jpg",
  },

  // --- Kategoria 60 zł ---
  {
    slug: "z-terenow-lesnych",
    name: "Miód z terenów leśnych",
    short: "Ekskluzywny aromat lasu. Żywiczny i wzmacniający.",
    description:
      "Wyjątkowy miód powstający z nektaru roślin leśnych (np. malin, jeżyn) oraz spadzi. Charakteryzuje się głębokim, żywicznym aromatem i ciemniejszą barwą. Działa silnie antybiotycznie, wykrztuśnie i wzmacniająco. Prawdziwy skarb z serca lasu.",
    price: "60 zł",
    weight: "400 g",
    origin: "Tereny leśne",
    taste: "Głęboki, żywiczny, mało słodki",
    color: "Ciemny bursztyn",
    season: "Lato",
    benefits: ["Silne działanie antybiotyczne", "Górne drogi oddechowe", "Detoks"],
    tags: ["leśny", "premium", "odporność"],
    image: "/images/pylek_kwiatowy.jpg",
  },
];

export const featuredHoneys = honeys.slice(0, 3); // Wyświetli pierwsze 3 (Rzepak, Akacja, Lipa)

export const getHoneyBySlug = (slug: string) => {
  return honeys.find((honey) => honey.slug === slug);
};