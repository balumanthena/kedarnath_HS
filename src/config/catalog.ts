export type ProductCategory =
  | "Cold-Pressed Oils"
  | "Dry Fruits & Nuts"
  | "Traditional Foods"
  | "Millets & Health Foods"
  | "Rice & Grains"
  | "Spices & Powders"
  | "Snacks & Others";

export type ProductFilterId = "all" | ProductCategory;

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  image: string | null;
  imageStatus: "available" | "pending";
  expectedFilename?: string;
  packaging?: string;
  verified: boolean;
}

export interface ShowcaseCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

export const CATEGORY_ORDER: readonly ProductCategory[] = [
  "Cold-Pressed Oils",
  "Dry Fruits & Nuts",
  "Traditional Foods",
  "Millets & Health Foods",
  "Rice & Grains",
  "Spices & Powders",
  "Snacks & Others",
] as const;

export const PRODUCT_CATEGORIES: readonly ShowcaseCategory[] = [
  {
    id: "cold-pressed-oils",
    title: "Traditional Cold-Pressed Oils",
    subtitle: "Lakdi Ghani · Glass Bottled",
    description:
      "Groundnut, coconut, sunflower, sesame, mustard, flaxseed, and almond oils pressed using traditional wooden methods.",
    imageSrc: "/images/KedarnathHS Organic Oil Collection copy.png",
    imageAlt: "Kedarnath HS traditional cold-pressed oils in glass bottles",
    href: "#products",
  },
  {
    id: "dry-fruits",
    title: "Handpicked Dry Fruits",
    subtitle: "Whole Kernels · Sealed Jars & Pouches",
    description:
      "Whole almonds, cashews, walnuts, and pistachios carefully sorted and packed in airtight glass jars.",
    imageSrc: "/images/Kedarnath HS Dry Fruit Collection copy.png",
    imageAlt:
      "Kedarnath HS handpicked almonds, cashews, and walnuts in glass jars",
    href: "#products",
  },
] as const;

export const PRODUCTS: readonly Product[] = [
  // A. Cold-Pressed Oils (7)
  {
    id: "groundnut-oil",
    name: "Cold-Pressed Groundnut Oil",
    category: "Cold-Pressed Oils",
    description:
      "Carefully selected groundnuts, gently pressed in small wooden batches for everyday Indian cooking.",
    image: "/images/products/groundnut-oil.webp",
    imageStatus: "available",
    packaging: "Glass Bottle",
    verified: true,
  },
  {
    id: "coconut-oil",
    name: "Cold-Pressed Coconut Oil",
    category: "Cold-Pressed Oils",
    description:
      "Pure cold-pressed coconut oil extracted gently from mature coconuts and bottled in clear glass.",
    image: "/images/products/coconut-oil.webp",
    imageStatus: "available",
    packaging: "Glass Bottle",
    verified: true,
  },
  {
    id: "sunflower-oil",
    name: "Cold-Pressed Sunflower Oil",
    category: "Cold-Pressed Oils",
    description:
      "Light, golden sunflower oil cold-pressed in traditional batches without high-heat refining.",
    image: "/images/products/Premium Cold-Pressed Sunflower Oil.png",
    imageStatus: "available",
    packaging: "Glass Bottle",
    verified: true,
  },
  {
    id: "sesame-oil",
    name: "Wood-Pressed Sesame Oil",
    category: "Cold-Pressed Oils",
    description:
      "Rich, aromatic sesame oil extracted slowly using traditional wood-pressed methods.",
    image: "/images/products/KedarnathHS Wood-Pressed Sesame Oil.png",
    imageStatus: "available",
    packaging: "Glass Bottle",
    verified: true,
  },
  {
    id: "mustard-oil",
    name: "Cold-Pressed Mustard Oil",
    category: "Cold-Pressed Oils",
    description:
      "Pungent, golden mustard oil pressed in small batches to preserve its natural kitchen character.",
    image: "/images/products/kedarnath-mustard-oil.png",
    imageStatus: "available",
    packaging: "Glass Bottle",
    verified: true,
  },
  {
    id: "flaxseed-oil",
    name: "Cold-Pressed Flaxseed Oil",
    category: "Cold-Pressed Oils",
    description:
      "Small-batch cold-pressed flaxseed oil bottled in glass to protect its delicate flavour.",
    image: "/images/products/KedarnathHS Cold-Pressed Flaxseed Oil.png",
    imageStatus: "available",
    packaging: "Glass Bottle",
    verified: true,
  },
  {
    id: "almond-oil",
    name: "Cold-Pressed Almond Oil",
    category: "Cold-Pressed Oils",
    description:
      "Delicately pressed sweet almond oil bottled in glass for culinary and traditional household use.",
    image: "/images/products/Organic Almond Oil Still Life.png",
    imageStatus: "available",
    packaging: "Glass Bottle",
    verified: true,
  },

  // B. Dry Fruits & Nuts (4)
  {
    id: "almonds",
    name: "Whole Almonds",
    category: "Dry Fruits & Nuts",
    description:
      "Carefully sorted whole almonds selected for natural crunch and packed in wooden-lid glass jars.",
    image: "/images/products/almonds.webp",
    imageStatus: "available",
    packaging: "Glass Jar",
    verified: true,
  },
  {
    id: "cashews",
    name: "Whole Cashews",
    category: "Dry Fruits & Nuts",
    description:
      "Plump, creamy whole cashews chosen for everyday culinary use and festive gifting.",
    image: "/images/products/Premium Whole Cashew Jar on Slate.png",
    imageStatus: "available",
    packaging: "Glass Jar",
    verified: true,
  },
  {
    id: "walnuts",
    name: "Walnut Kernels",
    category: "Dry Fruits & Nuts",
    description:
      "Natural walnut kernels packed in airtight glass jars to preserve texture and earthy flavour.",
    image: "/images/products/Premium Walnut Kernels Jar.png",
    imageStatus: "available",
    packaging: "Glass Jar",
    verified: true,
  },
  {
    id: "pistachios",
    name: "Whole Pistachios",
    category: "Dry Fruits & Nuts",
    description:
      "Naturally split roasted pistachios selected for freshness and packed in glass jars.",
    image: "/images/products/KedarnathHS Premium Pistachio Jar.png",
    imageStatus: "available",
    packaging: "Glass Jar",
    verified: true,
  },

  // C. Traditional Foods (5)
  {
    id: "country-cow-ghee",
    name: "Country Cow Ghee",
    category: "Traditional Foods",
    description:
      "Rich, aromatic country cow ghee prepared traditionally and packed in glass jars.",
    image: "/images/products/Rustic Country Cow Ghee Product Display.png",
    imageStatus: "available",
    packaging: "Glass Jar",
    verified: true,
  },
  {
    id: "forest-honey",
    name: "Forest Honey",
    category: "Traditional Foods",
    description:
      "Pure natural forest honey bottled in clear glass jars with natural depth of flavour.",
    image: "/images/products/Rustic Forest Honey Jar with Honeycomb.png",
    imageStatus: "available",
    packaging: "Glass Jar",
    verified: true,
  },
  {
    id: "organic-jaggery",
    name: "Organic Jaggery (Bellam)",
    category: "Traditional Foods",
    description:
      "Traditional unrefined jaggery packed in resealable pouches for everyday sweetening.",
    image: "/images/products/Kedarnath Organic Jaggery Pouch.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "amla-with-honey",
    name: "Amla with Honey",
    category: "Traditional Foods",
    description:
      "Traditional Indian gooseberry steeped in natural honey for everyday household use.",
    image: "/images/products/Amla with Honey Organic Jar.png",
    imageStatus: "available",
    packaging: "Glass Jar",
    verified: true,
  },
  {
    id: "rock-salt",
    name: "Rock Salt (Saindhava Lavanam)",
    category: "Traditional Foods",
    description:
      "Unrefined natural rock salt packed cleanly for daily traditional Indian cooking.",
    image: "/images/products/Premium Rock Salt Packaging.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },

  // D. Millets & Health Foods (11)
  {
    id: "siridhanya-millets",
    name: "Siridhanya Millets",
    category: "Millets & Health Foods",
    description:
      "Traditional Indian millet grains cleaned and packed in resealable stand-up pouches.",
    image: "/images/products/Organic Siridhanya Millet Packaging.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "ragi-java",
    name: "Ragi Java Mix",
    category: "Millets & Health Foods",
    description:
      "Traditional finger millet health drink mix prepared for wholesome morning preparation.",
    image: "/images/products/Rustic Ragi Java Organic Drink Package.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "sajja-java",
    name: "Sajja Java Mix",
    category: "Millets & Health Foods",
    description:
      "Traditional pearl millet drink mix packed in resealable pouches for easy preparation.",
    image: "/images/products/Organic Pearl Millet Drink Pouch.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "korra-java",
    name: "Korra Java Mix",
    category: "Millets & Health Foods",
    description:
      "Foxtail millet health drink mix crafted from clean, finely milled millet grains.",
    image: "/images/products/Korra Java Millet Drink Packaging.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "jonna-java",
    name: "Jonna Java Mix",
    category: "Millets & Health Foods",
    description:
      "Traditional sorghum millet drink mix packed fresh in resealable stand-up pouches.",
    image: "/images/products/Kedarnath Jonna Java Sorghum Drink.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "millet-malt",
    name: "Traditional Millet Malt",
    category: "Millets & Health Foods",
    description:
      "Wholesome sprouted millet malt powder prepared for warm milk or water mixes.",
    image: "/images/products/Traditional Millet Malt Nutrition Pouch.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "mixed-millet-flour",
    name: "Mixed Millet Flour",
    category: "Millets & Health Foods",
    description:
      "Balanced stone-milled blend of traditional millets for rotis, dosas, and everyday baking.",
    image: "/images/products/Kedarnath Mixed Millet Flour Package.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "ragi-flour",
    name: "Ragi Flour (Finger Millet)",
    category: "Millets & Health Foods",
    description:
      "Finely milled finger millet flour packed in airtight pouches for traditional recipes.",
    image: "/images/products/Organic Ragi Flour Premium Pouch.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "sajja-flour",
    name: "Sajja Flour (Pearl Millet)",
    category: "Millets & Health Foods",
    description:
      "Freshly milled pearl millet flour suited for traditional flatbreads and porridge.",
    image: "/images/products/KedarnathHS Organic Pearl Millet Flour.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "korra-flour",
    name: "Korra Flour (Foxtail Millet)",
    category: "Millets & Health Foods",
    description:
      "Cleanly milled foxtail millet flour packed in resealable pouches.",
    image: "/images/products/Organic Foxtail Millet Flour Packaging.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "jonna-flour",
    name: "Jonna Flour (Sorghum)",
    category: "Millets & Health Foods",
    description:
      "Traditional sorghum flour milled cleanly for jowar rotis and everyday staples.",
    image: "/images/products/Organic Sorghum Flour Packaging Mockup.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },

  // E. Rice & Grains (6)
  {
    id: "organic-rice",
    name: "Organic Rice",
    category: "Rice & Grains",
    description:
      "Cleanly harvested everyday rice grains packed in resealable stand-up pouches.",
    image: "/images/products/KedarnathHS Organic Rice Packaging.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "traditional-rice",
    name: "Traditional Heirloom Rice",
    category: "Rice & Grains",
    description:
      "Heritage Indian rice variety selected for natural aroma and everyday meals.",
    image: "/images/products/Traditional Rice Organic Packaging.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "desi-single-polished-rice",
    name: "Desi Single-Polished Rice",
    category: "Rice & Grains",
    description:
      "Minimally milled single-polished rice preserving natural grain texture.",
    image: "/images/products/Desi Single-Polished Rice Pouch.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "brown-rice",
    name: "Traditional Brown Rice",
    category: "Rice & Grains",
    description:
      "Whole-grain unpolished brown rice packed cleanly for wholesome daily cooking.",
    image: "/images/products/Traditional Brown Rice Organic Pouch.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "flattened-rice",
    name: "Flattened Rice (Atukulu / Poha)",
    category: "Rice & Grains",
    description:
      "Crisp, clean flattened rice flakes ideal for traditional breakfast preparations.",
    image: "/images/products/KedarnathHS Flattened Rice Packaging.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "pulses-dals",
    name: "Traditional Pulses & Dals",
    category: "Rice & Grains",
    description:
      "Unpolished everyday pulses and dals cleaned and sorted for Indian home kitchens.",
    image: "/images/products/traditional-pulses-dals.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },

  // F. Spices & Powders (8)
  {
    id: "kashmiri-chilli-powder",
    name: "Kashmiri Chilli Powder",
    category: "Spices & Powders",
    description:
      "Vibrant, mild-heat Kashmiri chilli powder packed in glass jars to retain rich colour.",
    image: "/images/products/Kedarnath Kashmiri Chili Powder Jar.png",
    imageStatus: "available",
    packaging: "Glass Jar",
    verified: true,
  },
  {
    id: "red-chilli-powder",
    name: "Red Chilli Powder",
    category: "Spices & Powders",
    description:
      "Sun-dried red chillies ground cleanly and sealed in airtight pouches.",
    image: "/images/products/Organic Red Chilli Powder Packaging.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "turmeric-powder",
    name: "Turmeric Powder",
    category: "Spices & Powders",
    description:
      "Aromatic golden turmeric powder milled cleanly for everyday Indian cooking.",
    image: "/images/products/Organic Turmeric Powder Pouch.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "coriander-powder",
    name: "Coriander Powder",
    category: "Spices & Powders",
    description:
      "Freshly ground coriander seeds packed to preserve warm, citrusy kitchen aroma.",
    image: "/images/products/Organic Coriander Powder Pouch.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "cumin-powder",
    name: "Cumin Powder",
    category: "Spices & Powders",
    description:
      "Earthy, aromatic cumin powder ground from clean whole jeera seeds.",
    image: "/images/products/Organic Cumin Powder Pouch.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "moringa-powder",
    name: "Moringa Powder",
    category: "Spices & Powders",
    description:
      "Shade-dried green moringa leaf powder packed in glass jars.",
    image: "/images/products/Organic Moringa Powder Jar.png",
    imageStatus: "available",
    packaging: "Glass Jar",
    verified: true,
  },
  {
    id: "curry-leaf-powder",
    name: "Curry Leaf Powder (Karivepaku Podi)",
    category: "Spices & Powders",
    description:
      "Traditional roasted curry leaf condiment powder prepared for rice and breakfast dishes.",
    image: "/images/products/Premium Curry Leaf Powder in Green Packaging.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "ginger-powder",
    name: "Ginger Powder (Allam Podi)",
    category: "Spices & Powders",
    description:
      "Finely ground dried ginger powder packed cleanly for culinary and traditional use.",
    image: "/images/products/Organic Ginger Powder Pouch with Fresh Ginger.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },

  // G. Snacks & Others (4)
  {
    id: "organic-biscuits",
    name: "Organic Millet Biscuits",
    category: "Snacks & Others",
    description:
      "Crisp, wholesome millet biscuits baked in small batches for everyday tea-time.",
    image: "/images/products/KedarnathHS Organic Biscuits Display.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "organic-jaggery-biscuits",
    name: "Jaggery Millet Biscuits",
    category: "Snacks & Others",
    description:
      "Millet biscuits naturally sweetened with traditional jaggery.",
    image: "/images/products/Organic Jaggery Biscuits in Nature.png",
    imageStatus: "available",
    packaging: "Resealable Pouch",
    verified: true,
  },
  {
    id: "organic-millet-laddus",
    name: "Millet Laddus",
    category: "Snacks & Others",
    description:
      "Traditional handcrafted millet laddus prepared with jaggery and roasted nuts.",
    image: "/images/products/Organic Millet Laddus Packaging.png",
    imageStatus: "available",
    packaging: "Box / Pouch",
    verified: true,
  },
  {
    id: "organic-kids-noodles",
    name: "Millet Kids’ Noodles",
    category: "Snacks & Others",
    description:
      "Wholesome millet-based noodles crafted as a clean everyday pantry option.",
    image: "/images/products/organic-kids-noodles.png",
    imageStatus: "available",
    packaging: "Box / Pouch",
    verified: true,
  },
] as const;

export const PENDING_IMAGE_MANIFEST = PRODUCTS.filter(
  (product) => product.imageStatus === "pending"
);
