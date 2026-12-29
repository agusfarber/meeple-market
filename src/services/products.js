import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore"
import { db } from "../firebase/config"

export class ProductNotFoundError extends Error {
  constructor() {
    super("El producto que buscás no existe.")
    this.name = "ProductNotFoundError"
  }
}

function mapProduct(document) {
  const data = document.data()

  return {
    id: document.id,
    name: data.name,
    description: data.description,
    price: Number(data.price) || 0,
    category: data.category,
    stock: Number(data.stock) || 0,
    img: data.img || data.image,
  }
}

function getDb() {
  if (!db) {
    throw new Error("La tienda no está conectada a la base de datos.")
  }

  return db
}

export async function getProducts(categoryId) {
  const productsRef = collection(getDb(), "products")
  const productsQuery = categoryId
    ? query(productsRef, where("category", "==", categoryId.toLowerCase()))
    : productsRef
  const snapshot = await getDocs(productsQuery)

  return snapshot.docs
    .map(mapProduct)
    .sort((a, b) => a.name.localeCompare(b.name, "es"))
}

export async function getProductById(productId) {
  const snapshot = await getDoc(doc(getDb(), "products", productId))

  if (!snapshot.exists()) {
    throw new ProductNotFoundError()
  }

  return mapProduct(snapshot)
}
