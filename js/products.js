const products = [
  {
    id: 1,
    name: "Classic Elegance Dress",
    price: 280,
    category: "women",
    image: "images/women/women-dress-01.jpg",
    description: "A timeless dress designed to bring effortless elegance and comfort to any occasion.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: false
  },
  {
    id: 2,
    name: "Everyday Floral Dress",
    price: 210,
    category: "women",
    image: "images/women/women-dress-02.jpg",
    description: "A cheerful floral dress made for comfortable everyday wear.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: false
  },
  {
    id: 3,
    name: "Modern Grace Dress",
    price: 340,
    category: "women",
    image: "images/women/women-dress-03.jpg",
    description: "A modern silhouette adds a graceful touch to day-to-evening outfits.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: false
  },
  {
    id: 4,
    name: "Soft Bloom Dress",
    price: 300,
    category: "women",
    image: "images/women/women-dress-04.jpg",
    description: "A softly styled dress brings an easy, feminine feel to your wardrobe.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: false
  },
  {
    id: 5,
    name: "Timeless Charm Dress",
    price: 380,
    category: "women",
    image: "images/women/women-dress-05.jpg",
    description: "A polished classic offers versatile style for special days and evenings.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    soldOut: true,
    isNew: false
  },
  {
    id: 6,
    name: "Weekend Muse Dress",
    price: 250,
    category: "women",
    image: "images/women/women-dress-07.jpg",
    description: "A relaxed dress is an effortless choice for weekend plans.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: false
  },
  {
    id: 7,
    name: "Evening Allure Dress",
    price: 450,
    category: "women",
    image: "images/women/women-dress-09.jpg",
    description: "An elegant evening dress makes a confident impression at every celebration.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: false
  },
  {
    id: 8,
    name: "Essential Classic Shirt",
    price: 350,
    category: "men",
    image: "images/men/men-shirt-01.jpg",
    description: "A clean-cut essential shirt pairs easily with both casual and formal looks.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: false
  },
  {
    id: 9,
    name: "Weekend Pattern Shirt",
    price: 250,
    category: "men",
    image: "images/men/men-shirt-02.jpg",
    description: "A distinctive patterned shirt brings personality to your weekend style.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
     soldOut: true,
    isNew: false
  },
  {
    id: 10,
    name: "Relaxed Everyday Shirt",
    price: 120,
    oldPrice: 150,
    category: "men",
    image: "images/men/men-shirt-03.jpg",
    description: "A relaxed everyday shirt combines easy comfort with a neat finish.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: false
  },
  {
    id: 11,
    name: "Smart Fit Shirt",
    price: 190,
    oldPrice: 220,
    category: "men",
    image: "images/men/men-shirt-04.jpg",
    description: "A smart-fitting shirt keeps your look sharp from work to dinner.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
     soldOut: true,
    isNew: false
  },
  {
    id: 43,
    name: "Smart Casual Edge",
    price: 350,
    category: "men",
    image: "images/men/men-shirt-06.jpg",
    description: "Upgrade your every day rotation with this effortless men's casual outfit.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    soldOut: true,
    isNew: false
},
{
  id: 44,
    name: "Relaxed Weekend Look",
    price: 300,
    category: "men",
    image: "images/men/men-shirt-07.jpg",
    description: "Effortless, comfortable and always on point.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    soldOut: true,
    isNew: false
},
  {
    id: 12,
    name: "Premium Signature Shirt",
    price: 230,
    category: "men",
    image: "images/men/men-shirt-05.jpg",
    description: "A premium shirt adds refined detail to your everyday wardrobe.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: false
  },
  {
    id: 13,
    name: "Urban Leather Tote",
    price: 250,
    category: "men",
    image: "images/men/men-bag-01.jpg",
    description: "A structured leather tote brings refined utility to everyday city carry.",
    sizes: ["One Size"],
    type: "bags",
     soldOut: true,
    isNew: false
  },
  {
    id: 14,
    name: "Executive Crossbody Bag",
    price: 180,
    category: "men",
    image: "images/men/men-bag-02.jpg",
    description: "A streamlined crossbody bag keeps essentials organized with understated sophistication.",
    sizes: ["One Size"],
    type: "bags",
    isNew: false
  },
  {
    id: 15,
    name: "Modern Travel Holdall",
    price: 500,
    oldPrice: 2500,
    category: "men",
    image: "images/men/men-bag-03.jpg",
    description: "A spacious travel holdall combines polished design with generous everyday storage.",
    sizes: ["One Size"],
    type: "bags",
     soldOut: true,
    isNew: true
  },
  {
    id: 16,
    name: "Tailored Urban Jacket",
    price: 360,
    category: "men",
    image: "images/men/men-jacket-01.jpg",
    description: "A tailored urban jacket adds clean structure and versatile polish to your wardrobe.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: true
  },
  {
    id: 17,
    name: "Refined Weekend Jacket",
    price: 410,
    category: "men",
    image: "images/men/men-jacket-02.jpg",
    description: "A refined weekend jacket balances relaxed comfort with a confident silhouette.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: false
  },
  {
    id: 18,
    name: "Classic Leather Loafers",
    price: 190,
    category: "men",
    image: "images/men/men-loafers-01.jpg",
    description: "Classic leather loafers deliver timeless style with an effortlessly polished finish.",
    sizes: ["40", "41", "42", "43", "44"],
    type: "shoes",
     soldOut: true,
    isNew: true
  },
  {
    id: 19,
    name: "Elegant Penny Loafers",
    price: 280,
    category: "men",
    image: "images/men/men-loafers-02.jpg",
    description: "Elegant penny loafers pair refined detailing with all-day versatility.",
    sizes: ["40", "41", "42", "43", "44"],
    type: "shoes",
     soldOut: true,
    isNew: false
  },
  {
    id: 20,
    name: "Slimline Leather Loafers",
    price: 330,
    category: "men",
    image: "images/men/men-loafers-03.jpg",
    description: "Slimline leather loafers offer a sleek profile for smart and casual looks.",
    sizes: ["40", "41", "42", "43", "44"],
    type: "shoes",
    isNew: false
  },
  {
    id: 21,
    name: "Handsome Tassel Loafers",
    price: 420,
    category: "men",
    image: "images/men/men-loafers-04.jpg",
    description: "Handsome tassel loafers add sophisticated character to tailored outfits.",
    sizes: ["40", "41", "42", "43", "44"],
    type: "shoes",
    isNew: false
  },
  {
    id: 22,
    name: "Premium Soft Loafers",
    price: 510,
    category: "men",
    image: "images/men/men-loafers-05.jpg",
    description: "Premium soft loafers combine supple comfort with a distinguished appearance.",
    sizes: ["40", "41", "42", "43", "44"],
    type: "shoes",
    isNew: false
  },
  {
    id: 23,
    name: "Modern Court Sneakers",
    price: 400,
    oldPrice: 500,
    category: "men",
    image: "images/men/men-sneakers-01.jpg",
    description: "Modern court sneakers bring clean lines and lightweight comfort to daily wear.",
    sizes: ["40", "41", "42", "43", "44"],
    type: "shoes",
    isNew: true
  },
  {
    id: 24,
    name: "Urban Leather Sneakers",
    price: 450,
    category: "men",
    image: "images/men/men-sneakers-02.jpg",
    description: "Urban leather sneakers balance contemporary style with dependable comfort.",
    sizes: ["40", "41", "42", "43", "44"],
    type: "shoes",
    isNew: false
  },
  {
    id: 25,
    name: "Elevated Everyday Sneakers",
    price: 500,
    oldPrice: 600,
    category: "men",
    image: "images/men/men-sneakers-03.jpg",
    description: "Elevated everyday sneakers add a polished finish to relaxed outfits.",
    sizes: ["40", "41", "42", "43", "44"],
    type: "shoes",
    isNew: false
  },
  {
    id: 26,
    name: "Tailored Straight Trousers",
    price: 300,
    category: "men",
    image: "images/men/men-trousers-01.jpg",
    description: "Tailored straight trousers offer a refined fit for work and evening looks.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: false
  },
  {
    id: 27,
    name: "Modern Pleated Trousers",
    price: 320,
    category: "men",
    image: "images/men/men-trousers-02.jpg",
    description: "Modern pleated trousers bring elegant structure and effortless movement.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: false
  },
  {
    id: 28,
    name: "Sophisticated Leather Bag",
    price: 290,
    category: "women",
    image: "images/women/women-bag-01.jpg",
    description: "A sophisticated leather bag adds graceful structure to polished everyday looks.",
    sizes: ["One Size"],
    type: "bags",
    isNew: true
  },
  {
    id: 29,
    name: "Elegant City Shoulder Bag",
    price: 230,
    category: "women",
    image: "images/women/women-bag-02.jpg",
    description: "An elegant city shoulder bag combines sleek proportions with practical storage.",
    sizes: ["One Size"],
    type: "bags",
    isNew: false
  },
  {
    id: 30,
    name: "Refined Mini Top Handle",
    price: 160,
    category: "women",
    image: "images/women/women-bag-03.jpg",
    description: "A refined mini top handle bag lends an elegant accent to special occasions.",
    sizes: ["One Size"],
    type: "bags",
    isNew: false
  },
  {
    id: 31,
    name: "Classic Structured Satchel",
    price: 370,
    category: "women",
    image: "images/women/women-bag-04.jpg",
    description: "A classic structured satchel brings timeless sophistication to daily carry.",
    sizes: ["One Size"],
    type: "bags",
    isNew: false
  },
  {
    id: 32,
    name: "Luxury Evening Clutch",
    price: 100,
    category: "women",
    image: "images/women/women-bag-05.jpg",
    description: "A luxury evening clutch adds a sleek finishing touch to elegant ensembles.",
    sizes: ["One Size"],
    type: "bags",
    isNew: false
  },
  {
    id: 33,
    name: "Graceful Linen Dress",
    price: 280,
    category: "women",
    image: "images/women/women-dress-06.jpg",
    description: "A graceful linen dress offers breathable ease with a beautifully relaxed silhouette.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: true
  },
  {
    id: 34,
    name: "Sculpted Evening Dress",
    price: 380,
    category: "women",
    image: "images/women/women-dress-10.jpg",
    description: "A sculpted evening dress creates a confident silhouette for memorable celebrations.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: false
  },
  {
    id: 35,
    name: "Contemporary Occasion Dress",
    price: 410,
    category: "women",
    image: "images/women/women-dress-11.jpg",
    description: "A contemporary occasion dress balances modern detail with timeless elegance.",
    sizes: ["S", "M", "L", "XL"],
    type: "clothing",
    isNew: false
  },
  {
    id: 36,
    name: "Classic Patent Heels",
    price: 190,
    category: "women",
    image: "images/women/women-heels-01.jpg",
    description: "Classic patent heels add a sleek, polished lift to dressy outfits.",
    sizes: ["37", "38", "39", "40", "41"],
    type: "shoes",
    isNew: true
  },
  {
    id: 37,
    name: "Elegant Slingback Heels",
    price: 280,
    category: "women",
    image: "images/women/women-heels-02.jpg",
    description: "Elegant slingback heels bring graceful lines and refined charm to any look.",
    sizes: ["37", "38", "39", "40", "41"],
    type: "shoes",
    isNew: true
  },
  {
    id: 38,
    name: "Modern Pointed Heels",
    price: 380,
    category: "women",
    image: "images/women/women-heels-03.jpg",
    description: "Modern pointed heels provide a sharp silhouette with understated elegance.",
    sizes: ["37", "38", "39", "40", "41"],
    type: "shoes",
    isNew: false
  },
  {
    id: 39,
    name: "Sophisticated Block Heels",
    price: 420,
    category: "women",
    image: "images/women/women-heels-04.jpg",
    description: "Sophisticated block heels offer poised height with reassuring comfort.",
    sizes: ["37", "38", "39", "40", "41"],
    type: "shoes",
    isNew: false
  },
  {
    id: 40,
    name: "Timeless Court Heels",
    price: 240,
    category: "women",
    image: "images/women/women-heels-05.jpg",
    description: "Timeless court heels create a polished finish for work and evening wear.",
    sizes: ["37", "38", "39", "40", "41"],
    type: "shoes",
    isNew: false
  },
  {
    id: 41,
    name: "Refined Strappy Heels",
    price: 510,
    category: "women",
    image: "images/women/women-heels-06.jpg",
    description: "Refined strappy heels add delicate detail and elegant height to special looks.",
    sizes: ["37", "38", "39", "40", "41"],
    type: "shoes",
    isNew: false
  },
  {
    id: 42,
    name: "Luxury Evening Heels",
    price: 650,
    category: "women",
    image: "images/women/women-heels-07.jpg",
    description: "Luxury evening heels make a sophisticated statement with a graceful silhouette.",
    sizes: ["37", "38", "39", "40", "41"],
    type: "shoes",
    isNew: false
  }
];

function formatPrice(n) {
  return `Le ${n.toLocaleString("en-US")}`;
}

function priceHTML(product) {
  if (product.oldPrice && product.oldPrice > product.price) {
    return `<span class="old-price">${formatPrice(product.oldPrice)}</span> <span class="sale-price">${formatPrice(product.price)}</span>`;
  }
  return formatPrice(product.price);
}

function saleBadgeHTML(product) {
  if (product.oldPrice && product.oldPrice > product.price) {
    const percent = Math.round((1 - product.price / product.oldPrice) * 100);
    return `<span class="sale-badge">-${percent}%</span>`;
  }
  return "";
}

function isSoldOut(product) {
  return product.soldOut === true;
}

function soldOutBadgeHTML(product) {
  return isSoldOut(product) ? `<span class="soldout-badge">Sold out</span>` : "";
}



