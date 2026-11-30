import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore"
import { db } from "../firebase/config"

function mapProduct(document) {
  const data = document.data()

  return {
    id: document.id,
    name: data.name,
    description: data.description,
    price: data.price,
    category: data.category,
    stock: data.stock,
    img: data.img || data.image,
  }
}

export async function getProducts(categoryId) {
  if (!db) {
    throw new Error("Firebase no está configurado.")
  }

  const productsRef = collection(db, "products")
  const productsQuery = categoryId
    ? query(productsRef, where("category", "==", categoryId.toLowerCase()))
    : productsRef
  const snapshot = await getDocs(productsQuery)

  return snapshot.docs.map(mapProduct)
}

export async function getProductById(productId) {
  if (!db) {
    throw new Error("Firebase no está configurado.")
  }

  const snapshot = await getDoc(doc(db, "products", productId))

  if (!snapshot.exists()) {
    throw new Error("Producto no encontrado")
  }

  return mapProduct(snapshot)
}
