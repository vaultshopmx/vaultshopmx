export type Category = "Ropa" | "Calzado" | "Accesorios";

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;          // en pesos mexicanos
  category: Category;
  image: string;          // URL o ruta local en /public/products/
  tag?: string;           // "NEW", "SOLD", "HOT" — opcional
  description?: string;   // descripción corta — opcional
}

// ─── EDITA ESTE ARRAY CON TUS PRODUCTOS REALES ───────────────────────────────
// Para cambiar imágenes: pon tus fotos en /public/products/ y actualiza `image`
// Ejemplo: image: "/products/mi-foto.jpg"
// ─────────────────────────────────────────────────────────────────────────────
export const products: Product[] = [
  {
    id: 1,
    name: "Essentials Hoodie Oatmeal",
    brand: "Fear of God Essentials",
    price: 4200,
    category: "Ropa",
    image: "https://picsum.photos/seed/foge1/600/750",
    tag: "HOT",
    description: "Talla M · Condición 9/10",
  },
  {
    id: 2,
    name: "Cloud 5 Undyed White",
    brand: "On Running",
    price: 3800,
    category: "Calzado",
    image: "https://picsum.photos/seed/on2/600/750",
    tag: "NEW",
    description: "Talla 27 cm · Sin uso",
  },
  {
    id: 3,
    name: "Pulsera Alhambra 4 Tréboles",
    brand: "Van Cleef & Arpels",
    price: 42000,
    category: "Accesorios",
    image: "https://picsum.photos/seed/vc3/600/750",
    tag: "HOT",
    description: "Nácar blanco · Oro amarillo 18k",
  },
  {
    id: 4,
    name: "Essentials T-Shirt Taupe",
    brand: "Fear of God Essentials",
    price: 1950,
    category: "Ropa",
    image: "https://picsum.photos/seed/foge4/600/750",
    description: "Talla L · Condición 10/10",
  },
  {
    id: 5,
    name: "Cloudmonster Ivory",
    brand: "On Running",
    price: 4500,
    category: "Calzado",
    image: "https://picsum.photos/seed/on5/600/750",
    tag: "NEW",
    description: "Talla 28 cm · Sin uso · Caja original",
  },
  {
    id: 6,
    name: "Collar Vintage Alhambra",
    brand: "Van Cleef & Arpels",
    price: 68000,
    category: "Accesorios",
    image: "https://picsum.photos/seed/vc6/600/750",
    description: "Ónice negro · Cadena Forçat",
  },
  {
    id: 7,
    name: "Essentials Sweatpant Stretch Limo",
    brand: "Fear of God Essentials",
    price: 3100,
    category: "Ropa",
    image: "https://picsum.photos/seed/foge7/600/750",
    description: "Talla S · Condición 9.5/10",
  },
  {
    id: 8,
    name: "Cloudswift 3 AD",
    brand: "On Running",
    price: 4100,
    category: "Calzado",
    image: "https://picsum.photos/seed/on8/600/750",
    tag: "NEW",
    description: "Talla 26.5 cm · Caja original",
  },
  {
    id: 9,
    name: "Aretes Sweet Alhambra",
    brand: "Van Cleef & Arpels",
    price: 31500,
    category: "Accesorios",
    image: "https://picsum.photos/seed/vc9/600/750",
    description: "Trébol · Nácar rosa · Oro blanco",
  },
  {
    id: 10,
    name: "Essentials Fleece Short",
    brand: "Fear of God Essentials",
    price: 2400,
    category: "Ropa",
    image: "https://picsum.photos/seed/foge10/600/750",
    tag: "HOT",
    description: "Talla M · Condición 10/10",
  },
  {
    id: 11,
    name: "Cloudnova Cobalt Flame",
    brand: "On Running",
    price: 3600,
    category: "Calzado",
    image: "https://picsum.photos/seed/on11/600/750",
    description: "Talla 27.5 cm · Condición 9/10",
  },
  {
    id: 12,
    name: "Anillo Magic Alhambra",
    brand: "Van Cleef & Arpels",
    price: 19800,
    category: "Accesorios",
    image: "https://picsum.photos/seed/vc12/600/750",
    tag: "NEW",
    description: "Turquesa · Oro amarillo 18k",
  },
];

export const brands = [...new Set(products.map((p) => p.brand))];
export const categories: Category[] = ["Ropa", "Calzado", "Accesorios"];
