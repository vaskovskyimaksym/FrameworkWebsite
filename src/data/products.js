const directory = '../assets/products/'

const productImages = import.meta.glob('../assets/products/**/*.{jpg,jpeg,png,avif,webp}', {
  eager: true,
  import: 'default',
})

function getProductImage(category, fileName) {
  return productImages[directory + category + '/' + fileName]
}

export const products = [
  { title: 'Modern Sleeper Sofa', category: 'Sofas', price: 799, imageSrc: getProductImage('sofas', '01.jpg'), materials: ['Fabric', 'Wood'], length: 220, width: 110, color: 'Brown' },
  { title: 'Velvet Lounge', category: 'Sofas', price: 1299, imageSrc: getProductImage('sofas', '02.jpg'), materials: ['Velvet', 'Oak'], length: 280, width: 180, color: 'Green' },
  { title: 'Couch With Five Pillows', category: 'Sofas', price: 1499, imageSrc: getProductImage('sofas', '03.jpg'), materials: ['Fabric', 'Wood'], length: 320, width: 210, color: 'Gray' },
  { title: 'Modern Modular Sectional Couch', category: 'Sofas', price: 1399, imageSrc: getProductImage('sofas', '04.jpg'), materials: ['Fabric', 'Wood', 'Metal'], length: 310, width: 205, color: 'Green' },

  { title: 'Swivel Accent Chair', category: 'Chairs', price: 349, imageSrc: getProductImage('chairs', '01.jpg'), materials: ['Wool', 'Wood'], length: 82, width: 78, color: 'White' },
  { title: 'Modern Accent Chair', category: 'Chairs', price: 279, imageSrc: getProductImage('chairs', '02.jpg'), materials: ['Fabric', 'Wood'], length: 74, width: 70, color: 'Gray' },
  { title: 'Sleek Chaise Lounge Chair', category: 'Chairs', price: 189, imageSrc: getProductImage('chairs', '03.jpg'), materials: ['Plastic'], length: 58, width: 55, color: 'Gold' },
  { title: 'Oak Dining Chair', category: 'Chairs', price: 229, imageSrc: getProductImage('chairs', '04.webp'), materials: ['Oak', 'Fabric'], length: 60, width: 52, color: 'White' },

  { title: 'Solid Wood Boucle Armchair', category: 'Armchairs', price: 429, imageSrc: getProductImage('armchairs', '01.jpg'), materials: ['Boucle', 'Wood', 'Fabric'], length: 88, width: 82, color: 'Beige' },
  { title: 'Vintage Velvet Armchair', category: 'Armchairs', price: 519, imageSrc: getProductImage('armchairs', '02.jpg'), materials: ['Velvet', 'Plastic'], length: 92, width: 86, color: 'Green' },
  { title: 'Modern Reading Chair', category: 'Armchairs', price: 399, imageSrc: getProductImage('armchairs', '03.jpg'), materials: ['Fabric', 'Wood'], length: 85, width: 80, color: 'Blue' },
  { title: 'Fabric Accent Armchair', category: 'Armchairs', price: 329, imageSrc: getProductImage('armchairs', '04.jpg'), materials: ['Fabric', 'Wood'], length: 80, width: 76, color: 'Yellow' },

  { title: 'Shaker Triple Wardrobe', category: 'Closets', price: 899, imageSrc: getProductImage('closets', '01.jpg'), materials: ['Wood'], length: 180, width: 60, color: 'Gray' },
  { title: 'Modern Sliding Closet', category: 'Closets', price: 1199, imageSrc: getProductImage('closets', '02.jpg'), materials: ['Wood', 'Glass'], length: 240, width: 65, color: 'Beige' },
  { title: 'Wooden Bedroom Wardrobe', category: 'Closets', price: 949, imageSrc: getProductImage('closets', '03.jpg'), materials: ['Wood'], length: 200, width: 58, color: 'Brown' },
  { title: 'Tall Storage Wardrobe', category: 'Closets', price: 699, imageSrc: getProductImage('closets', '04.jpg'), materials: ['Wood', 'Metal'], length: 175, width: 55, color: 'Gray' },

  { title: 'Oval Scandinavian Coffee Table', category: 'Tables', price: 299, imageSrc: getProductImage('tables', '01.jpg'), materials: ['Oak'], length: 110, width: 60, color: 'Beige' },
  { title: 'Minimalist Coffee Table', category: 'Tables', price: 349, imageSrc: getProductImage('tables', '02.jpg'), materials: ['Wood', 'Glass'], length: 120, width: 70, color: 'Black' },
  { title: 'Wooden Kitchen Table', category: 'Tables', price: 599, imageSrc: getProductImage('tables', '03.jpg'), materials: ['Wood'], length: 180, width: 90, color: 'Beige' },
  { title: 'Modern Glass Table', category: 'Tables', price: 459, imageSrc: getProductImage('tables', '04.jpg'), materials: ['Glass', 'Metal'], length: 130, width: 75, color: 'Clear' },

  { title: 'Eight-Drawer Dresser', category: 'Dressers', price: 649, imageSrc: getProductImage('dressers', '01.jpg'), materials: ['Wood'], length: 150, width: 45, color: 'Brown' },
  { title: 'Oak Chest of Drawers', category: 'Dressers', price: 579, imageSrc: getProductImage('dressers', '02.jpg'), materials: ['Oak'], length: 140, width: 48, color: 'Brown' },
  { title: 'Modern Four-Drawer Dresser', category: 'Dressers', price: 499, imageSrc: getProductImage('dressers', '03.jpg'), materials: ['Wood'], length: 120, width: 44, color: 'Brown' },
  { title: 'Short Bedroom Dresser', category: 'Dressers', price: 619, imageSrc: getProductImage('dressers', '04.jpg'), materials: ['Wood'], length: 85, width: 48, color: 'Brown' },

  { title: 'Boho Red Rug', category: 'Rugs', price: 249, imageSrc: getProductImage('rugs', '01.jpg'), materials: ['Wool', 'Cotton'], length: 240, width: 160, color: 'Red' },
  { title: 'Modern Wool Rug', category: 'Rugs', price: 329, imageSrc: getProductImage('rugs', '02.webp'), materials: ['Wool'], length: 300, width: 200, color: 'Yellow' },
  { title: 'Rectangular Jute Rug', category: 'Rugs', price: 199, imageSrc: getProductImage('rugs', '03.jpg'), materials: ['Jute'], length: 180, width: 180, color: 'Beige' },
  { title: 'Natue Living Room Rug', category: 'Rugs', price: 279, imageSrc: getProductImage('rugs', '04.jpg'), materials: ['Wool', 'Cotton'], length: 260, width: 180, color: 'Green' },

  { title: 'Marlo Linen Floor Lamp', category: 'Lamps', price: 189, imageSrc: getProductImage('lamps', '01.jpg'), materials: ['Metal', 'Glass'], length: 45, width: 45, color: 'Yellow' },
  { title: 'Modern Arc Floor Lamp', category: 'Lamps', price: 249, imageSrc: getProductImage('lamps', '02.jpg'), materials: ['Metal', 'Glass'], length: 55, width: 55, color: 'Gray' },
  { title: 'Black Reading Lamp', category: 'Lamps', price: 169, imageSrc: getProductImage('lamps', '03.jpg'), materials:['Metal', 'Glass'], length: 35, width: 30, color: 'Black' },
  { title: 'Wooden Tripod Lamp', category: 'Lamps', price: 219, imageSrc: getProductImage('lamps', '04.jpg'), materials: ['Wood', 'Fabric'], length: 50, width: 50, color: 'Brown' },
]
