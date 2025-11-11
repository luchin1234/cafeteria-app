export type Product = {
  id: string;
  name: string;
  desc: string;
  price: number;      // en soles
  image: string;
  tag?: string;
};

export const products: Product[] = [
  {
    id: "espresso",
    name: "Espresso clásico",
    desc: "Shot intenso de arábica, notas a cacao.",
    price: 8,
    tag: "Más pedido",
    image: "https://images.unsplash.com/photo-1518057111178-44a106bad636?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "capuccino",
    name: "Capuccino",
    desc: "Espresso con espuma de leche sedosa.",
    price: 12,
    tag: "Cremoso",
    image: "https://images.unsplash.com/photo-1494314671902-399b18174975?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "latte",
    name: "Latte de vainilla",
    desc: "Latte suave con toque de vainilla natural.",
    price: 14,
    tag: "Dulce",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "coldbrew",
    name: "Cold brew",
    desc: "24h de extracción en frío, refrescante.",
    price: 13,
    tag: "Frío",
    image: "https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=1200&auto=format&fit=crop",
  },
];
