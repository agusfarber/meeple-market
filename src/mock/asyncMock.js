export const products = [
  {
    id: "catan",
    name: "Catan",
    price: 45990,
    category: "Familiares",
    img: "/productos/catan.svg",
    stock: 8,
    description: "Colonizá la isla, negociá recursos y llegá primero a 10 puntos.",
  },
  {
    id: "carcassonne",
    name: "Carcassonne",
    price: 32990,
    category: "Familiares",
    img: "/productos/carcassonne.svg",
    stock: 11,
    description: "Armá el mapa loseta por loseta y ocupá ciudades, caminos y monasterios.",
  },
  {
    id: "wingspan",
    name: "Wingspan",
    price: 72990,
    category: "Estrategia",
    img: "/productos/wingspan.svg",
    stock: 5,
    description: "Construí un hábitat y atraé aves con un motor de turnos cada vez más fino.",
  },
  {
    id: "pandemic",
    name: "Pandemic",
    price: 38990,
    category: "Cooperativos",
    img: "/productos/pandemic.svg",
    stock: 7,
    description: "El equipo viaja por el mundo para contener cuatro enfermedades antes de que colapsen.",
  },
  {
    id: "codenames",
    name: "Codenames",
    price: 24990,
    category: "Party",
    img: "/productos/codenames.svg",
    stock: 14,
    description: "Dos equipos compiten por descubrir sus palabras con una sola pista.",
  },
  {
    id: "just-one",
    name: "Just One",
    price: 21990,
    category: "Party",
    img: "/productos/just-one.svg",
    stock: 9,
    description: "Todos dan una pista a la vez, pero las repetidas se anulan. Menos es más.",
  },
]

export function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products)
    }, 2000)
  })
}
