# Meeple Market

Tienda online de juegos de mesa. Este repositorio es el e-commerce del proyecto final: tiene el layout, el catálogo, el detalle, la navegación y un carrito compartido en toda la app.

## Catálogo

Los productos no están escritos en el JSX. Viven en `src/mock/asyncMock.js`. La función `getProducts` devuelve una promesa que, a los 2 segundos, resuelve un array con `id`, `name`, `price`, `category`, `img`, `stock` y `description`.

`ItemListContainer` pide esos datos con `useEffect`. El array de dependencias incluye el `id` de la URL. En `/` no hay id y muestra todos los productos. En `/category/:id` filtra por esa categoría, por ejemplo `/category/estrategia`. El mismo componente sirve para las dos vistas. Mientras la promesa no resuelve, la pantalla muestra «Cargando productos...». Cuando llegan, los guarda en el estado `items` y se los pasa a `ItemList`. Ese componente recorre el array con `.map()` y renderiza un `Item` por producto, usando `product.id` como `key`. `Item` muestra la card resumida y un enlace a `/item/:id`.

## Detalle

`getProductById`, en `src/services/getProductById.js`, recibe un id y devuelve una promesa. A los 500 ms busca ese id en el mismo array del catálogo: si lo encuentra, resuelve con el producto; si no, rechaza. El id no está escrito dentro de la función.

`ItemDetailContainer` lee el id con `useParams` desde `/item/:id`, ejecuta esa promesa en un `useEffect` y guarda el producto en estado. Mientras llega, muestra «Cargando...». Después se lo pasa a `ItemDetail`, que arma la ficha completa: imagen, nombre, precio, categoría, descripción y stock. Ahí se reutiliza `ItemCount`, que recibe el stock del producto. El contador no baja de 0 ni supera el stock.

## Navegación

`react-router-dom` envuelve la app con `BrowserRouter`. `Layout` deja fijos el `Navbar` y el `Footer`, y cambia solo el contenido con `Outlet`. Las rutas son `/`, `/category/:id`, `/item/:id` y una ruta `*` para las direcciones que no existen. Los enlaces internos usan `NavLink` y `Link`, así la página no se recarga.

## Carrito

El carrito vive en `src/context/CartContext.jsx`. `CartProvider` envuelve la aplicación y guarda un array. `useCart` es el hook para leerlo desde cualquier página.

`addItem` suma la cantidad si el producto ya está, y si no, lo agrega. Nunca modifica el array original: usa `.map()`, `.filter()` y copias con spread. `removeItem` saca un juego por id y `clear` vacía el carrito. `totalItems` y `totalPrice` se calculan a partir del array.

En la ficha, `ItemCount` elige una cantidad que no pasa el stock que queda y el botón Agregar llama a `addItem`. El ícono del navbar muestra esa cantidad y lleva a `/cart`. Si el carrito está vacío, la página lo dice y ofrece volver al catálogo. Si tiene juegos, lista cantidad, precio, subtotal y total, y permite eliminar uno o vaciar todo.

## Componentes

- `Layout`: marco de todas las páginas, con navbar, contenido y footer.
- `Navbar`: marca, categorías de juegos y carrito. Cada categoría apunta a `/category/:id`.
- `CartWidget`: ícono que muestra la cantidad real del carrito y enlaza a `/cart`.
- `Cart`: página del pedido, vacía o con el listado y el total.
- `Footer`: pie visible en todas las rutas.
- `ItemListContainer`: listado completo o filtrado por la categoría de la URL.
- `ItemList`: recibe `items` por props y arma el listado.
- `Item`: card resumida, con imagen, nombre, categoría y precio.
- `ItemDetailContainer`: pide el producto cuyo id viene en `/item/:id`.
- `NotFound`: página para una URL que no existe.
- `ItemDetail`: ficha completa del producto.
- `ItemCount`: cantidad elegida, entre 0 y el stock que todavía se puede agregar.
- `CartProvider`: estado global del carrito.

## Tecnologías

- React 19
- React Router 7
- Vite
- JavaScript

## Cómo ejecutarlo

1. Clonar el repositorio.
2. Instalar las dependencias:

```bash
npm install
```

3. Iniciar la aplicación:

```bash
npm run dev
```

4. Abrir en el navegador la dirección que muestra la terminal. Por defecto es http://localhost:5173.
