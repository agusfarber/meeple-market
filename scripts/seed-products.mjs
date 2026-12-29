// Carga el catálogo inicial en la colección "products" de Firestore.
// Uso: npm run seed  (lee las claves del archivo .env)
//
// Las reglas de firestore.rules no permiten escribir productos desde la app.
// Para correr este script, la base tiene que estar en "modo de prueba"
// o con las reglas abiertas un momento. Después publicá firestore.rules.
import { initializeApp } from "firebase/app"
import { doc, getFirestore, setDoc } from "firebase/firestore"
import { readFile } from "node:fs/promises"

const env = process.env
const app = initializeApp({
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
})

const db = getFirestore(app)
const products = JSON.parse(
  await readFile(new URL("./products.json", import.meta.url), "utf-8")
)

for (const { id, ...product } of products) {
  // setDoc con id fijo: si se corre dos veces, actualiza en lugar de duplicar.
  await setDoc(doc(db, "products", id), product)
  console.log(`✔ ${product.name}`)
}

console.log(`\nListo: ${products.length} productos cargados en Firestore.`)
process.exit(0)
