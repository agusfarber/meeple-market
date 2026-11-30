# Meeple Market

Tienda online de juegos de mesa. Este repositorio es el e-commerce del proyecto final: arrancó como la estructura base con Vite y React, sumó el layout y el catálogo, y ahora también muestra el detalle de un producto.

## Catálogo

Los productos no están escritos en el JSX. Viven en `src/mock/asyncMock.js`. La función `getProducts` devuelve una promesa que, a los 2 segundos, resuelve un array con `id`, `name`, `price`, `category`, `img`, `stock` y `description`.

`ItemListContainer` pide esos datos una sola vez, al montarse, con `useEffect` y un array de dependencias vacío. Mientras la promesa no resuelve, la pantalla muestra «Cargando productos...». Cuando llegan, los guarda en el estado `items` y se los pasa a `ItemList`. Ese componente recorre el array con `.map()` y renderiza un `Item` por producto, usando `product.id` como `key`. `Item` muestra la card resumida: imagen, nombre, categoría y precio.

## Detalle

`getProductById`, en `src/services/getProductById.js`, recibe un id y devuelve una promesa. A los 500 ms busca ese id en el mismo array del catálogo: si lo encuentra, resuelve con el producto; si no, rechaza. El id no está escrito dentro de la función.

`ItemDetailContainer` ejecuta esa promesa en un `useEffect`, guarda el producto en estado y, mientras llega, muestra «Cargando...». Después se lo pasa a `ItemDetail`, que arma la ficha completa: imagen, nombre, precio, categoría, descripción y stock. Ahí se reutiliza `ItemCount`, que recibe el stock del producto. El contador no baja de 0 ni supera el stock.

## Componentes

- `Navbar`: barra superior con el nombre de la tienda, las categorías de juegos (Estrategia, Familiares, Party y Cooperativos) y el carrito.
- `CartWidget`: ícono de carrito con la cantidad de productos. Por ahora el número está fijo en 3.
- `ItemListContainer`: sección principal. Recibe la prop `greeting` desde `App`, carga los productos y los guarda en estado.
- `ItemList`: recibe `items` por props y arma el listado.
- `Item`: card resumida, con imagen, nombre, categoría y precio.
- `ItemDetailContainer`: pide un producto por id y guarda el resultado.
- `ItemDetail`: ficha completa del producto.
- `ItemCount`: cantidad elegida, entre 0 y el stock del producto.

## Tecnologías

- React 19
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
