export const products = [
  {
    id: 1,
    name: "Kashmiri Saffron",
    price: 750.0,
    imageUrl: "https://placehold.co/400x400/F28C28/FFFFFF?text=Saffron",
    category: "Spices",
    rating: 5,
    stock: 20,
    description: "Highest quality Mongra saffron from the fields of Kashmir.",
  },
  {
    id: 2,
    name: "California Almonds",
    price: 450.5,
    imageUrl: "https://placehold.co/400x400/D2B48C/FFFFFF?text=Almonds",
    category: "Dry Fruits",
    rating: 4,
    stock: 50,
    description: "Crisp and nutritious almonds, perfect for a healthy snack.",
  },
  {
    id: 3,
    name: "Tellicherry Black Pepper",
    price: 200.0,
    imageUrl: "https://placehold.co/400x400/36454F/FFFFFF?text=Pepper",
    category: "Spices",
    rating: 5,
    stock: 100,
    description: "Bold and pungent, the finest black pepper for any dish.",
  },
  {
    id: 4,
    name: "Organic Cashews",
    price: 600.0,
    imageUrl: "https://placehold.co/400x400/F5DEB3/FFFFFF?text=Cashews",
    category: "Dry Fruits",
    rating: 4,
    stock: 40,
    description: "Creamy and delicious organic cashews.",
  },
] satisfies Array<{
  id: number
  name: string
  price: number
  imageUrl: string
  category: string
  rating: number
  stock: number
  description: string
}>

export const categories = [
  { id: "spices", name: "Spices" },
  { id: "dry-fruits", name: "Dry Fruits" },
]

// Provide a default export to support `import raw from './raw-products'` if needed.
export default products
