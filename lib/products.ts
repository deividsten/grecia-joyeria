// Product catalog — shared between client and server
export const products = [
  {
    id: "anillo-elegance",
    name: "Anillo Elegance",
    description: "Anillo elegante en acabado dorado, perfecto para cualquier ocasión.",
    price: 45.0,
    image: "/images/anillo-producto.jpg",
  },
  {
    id: "collar-luna",
    name: "Collar Luna",
    description: "Collar delicado con colgante en forma de luna, brillo sutil y elegante.",
    price: 38.0,
    image: "/images/collar-producto.jpg",
  },
  {
    id: "pulsera-aurora",
    name: "Pulsera Aurora",
    description: "Pulsera fina con destellos dorados, ideal para el día a día.",
    price: 28.0,
    image: "/images/pulsera-producto.jpg",
  },
  {
    id: "aretes-brisa",
    name: "Aretes Brisa",
    description: "Aretes livianos y brillantes, que complementan cualquier look.",
    price: 22.0,
    image: "/images/aretes-producto.jpg",
  },
] as const;