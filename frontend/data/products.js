// frontend/data/products.js

export const products = [
  // 1. Turmeric Powder (Ground Spices)
  {
    id: "1",
    name: "Turmeric Powder",
    price: Number(5.99),
    slug: "turmeric-powder",
    image: "/turmeric-powder.png",
    rating: 4.7,
    origin: "India",
    category: "Ground Spices",
    description: "Golden turmeric with warm, earthy aroma. Perfect for curries and lattes.",
    inStock: true,
    brand: "Spice Garden",
    weight: "100g",
    newest: true, // For 'Newest' sort option
  },
  // 2. Ground Cumin (Ground Spices)
  {
    id: "2",
    name: "Ground Cumin",
    price: Number(4.49),
    slug: "ground-cumin",
    image: "/ground-cumin.png",
    rating: 4.6,
    origin: "Turkey",
    category: "Ground Spices",
    description: "Nutty and peppery cumin for bold depth in savory dishes.",
    inStock: true,
    brand: "Spice Route Select",
    weight: "100g",
    newest: false,
  },
  // 3. Garam Masala (Blends)
  {
    id: "3",
    name: "Garam Masala",
    price: Number(6.99),
    slug: "garam-masala",
    image: "/garam-masala.png",
    rating: 4.8,
    origin: "India",
    category: "Blends",
    description: "A warming blend for finishing curries with rich, rounded flavor.",
    inStock: true,
    brand: "Spice Garden",
    weight: "75g",
    newest: false,
  },
  // 4. Green Cardamom Pods (Whole Spices)
  {
    id: "4",
    name: "Green Cardamom Pods",
    price: Number(8.50),
    slug: "green-cardamom-pods",
    image: "/green-cardamom-pods.png",
    rating: 4.5,
    origin: "Guatemala",
    category: "Whole Spices",
    description: "Fragrant pods for desserts, tea, and spice blends.",
    inStock: true,
    brand: "Premium Whole",
    weight: "50g",
    newest: false,
  },
  // 5. Black Mustard Seeds (Whole Spices)
  {
    id: "5",
    name: "Black Mustard Seeds",
    price: Number(3.99),
    slug: "black-mustard-seeds",
    image: "/black-mustard-seeds.png",
    rating: 4.4,
    origin: "Canada",
    category: "Whole Spices",
    description: "Pungent seeds that pop with nutty heat when tempered in oil.",
    inStock: true,
    brand: "Spice Route Select",
    weight: "150g",
    newest: false,
  },
  // 6. Kashmiri Chili Powder (Ground Spices)
  {
    id: "6",
    name: "Kashmiri Chili Powder",
    price: Number(7.25),
    slug: "kashmiri-chili-powder",
    image: "/kashmiri-chili-powder.png",
    rating: 4.7,
    origin: "India",
    category: "Ground Spices",
    description: "Vibrant color with moderate heat; ideal for tandoori marinades.",
    inStock: true,
    brand: "Premium Whole",
    weight: "100g",
    newest: true, // For 'Newest' sort option
  },
  // 7. NEW PRODUCT: Smoked Paprika (Ground Spices)
  {
    id: "7",
    name: "Smoked Paprika",
    price: Number(5.50),
    slug: "smoked-paprika",
    image: "/smoked-paprika.png",
    rating: 4.6,
    origin: "Spain",
    category: "Ground Spices",
    description: "Deep smoky flavor perfect for stews and rubs.",
    inStock: true,
    brand: "Spice Route Select",
    weight: "100g",
    newest: false,
  },
  // 8. NEW PRODUCT: Dried Oregano (Herbs)
  {
    id: "8",
    name: "Dried Oregano",
    price: Number(3.75),
    slug: "dried-oregano",
    image: "/dried-oregano.jpeg",
    rating: 4.9,
    origin: "Greece",
    category: "Herbs",
    description: "Intense, savory flavor essential for Mediterranean dishes.",
    inStock: true,
    brand: "Herb Essentials",
    weight: "50g",
    newest: true, // For 'Newest' sort option
  },
  // 9. NEW PRODUCT: Whole Nutmeg (Whole Spices)
  {
    id: "9",
    name: "Whole Nutmeg",
    price: Number(9.99),
    slug: "whole-nutmeg",
    image: "/whole-nutmeg.jpeg",
    rating: 4.8,
    origin: "Indonesia",
    category: "Whole Spices",
    description: "Warm, sweet spice best grated fresh for baking or creamy sauces.",
    inStock: false, // Out of stock example
    brand: "Premium Whole",
    weight: "50g",
    newest: false,
  },
];

export const categories = [
    "All Spices", 
    "Ground Spices", 
    "Whole Spices", 
    "Blends",
    "Herbs"
]
export default products;