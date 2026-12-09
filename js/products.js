const products = [
  {
    id: 1,
    name: "Classic Elegance Dress",
    price: 1250,
    category: "women",
    image: "images/women/women-dress-01.jpg",
    description: "A timeless dress designed to bring effortless elegance and comfort to any occasion.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 2,
    name: "Everyday Floral Dress",
    price: 1100,
    category: "women",
    image: "images/women/women-dress-02.jpg",
    description: "A cheerful floral dress made for comfortable everyday wear.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 3,
    name: "Modern Grace Dress",
    price: 1400,
    category: "women",
    image: "images/women/women-dress-03.jpg",
    description: "A modern silhouette adds a graceful touch to day-to-evening outfits.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 4,
    name: "Soft Bloom Dress",
    price: 1300,
    category: "women",
    image: "images/women/women-dress-04.jpg",
    description: "A softly styled dress brings an easy, feminine feel to your wardrobe.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 5,
    name: "Timeless Charm Dress",
    price: 1500,
    category: "women",
    image: "images/women/women-dress-05.jpg",
    description: "A polished classic offers versatile style for special days and evenings.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 6,
    name: "Weekend Muse Dress",
    price: 1200,
    category: "women",
    image: "images/women/women-dress-07.jpg",
    description: "A relaxed dress is an effortless choice for weekend plans.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 7,
    name: "Evening Allure Dress",
    price: 1650,
    category: "women",
    image: "images/women/women-dress-09.jpg",
    description: "An elegant evening dress makes a confident impression at every celebration.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 8,
    name: "Essential Classic Shirt",
    price: 850,
    category: "men",
    image: "images/men/men-shirt-01.jpg",
    description: "A clean-cut essential shirt pairs easily with both casual and formal looks.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 9,
    name: "Weekend Pattern Shirt",
    price: 950,
    category: "men",
    image: "images/men/men-shirt-02.jpg",
    description: "A distinctive patterned shirt brings personality to your weekend style.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 10,
    name: "Relaxed Everyday Shirt",
    price: 900,
    category: "men",
    image: "images/men/men-shirt-03.jpg",
    description: "A relaxed everyday shirt combines easy comfort with a neat finish.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 11,
    name: "Smart Fit Shirt",
    price: 1050,
    category: "men",
    image: "images/men/men-shirt-04.jpg",
    description: "A smart-fitting shirt keeps your look sharp from work to dinner.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 12,
    name: "Premium Signature Shirt",
    price: 1150,
    category: "men",
    image: "images/men/men-shirt-05.jpg",
    description: "A premium shirt adds refined detail to your everyday wardrobe.",
    sizes: ["S", "M", "L", "XL"]
  }
];

function formatPrice(n) {
  return `Le ${n.toLocaleString("en-US")}`;
}