import { products } from "../mock/asyncMock"

export function getProductById(productId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const producto = products.find((product) => product.id === productId)

      if (producto) {
        resolve(producto)
      } else {
        reject(new Error("Producto no encontrado"))
      }
    }, 500)
  })
}
