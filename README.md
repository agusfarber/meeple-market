# Meeple Market

Tienda online de juegos de mesa. Este repositorio es el e-commerce del proyecto final: arrancó como la estructura base con Vite y React, sumó el layout inicial y ahora muestra el catálogo con datos cargados de forma asíncrona.

## Catálogo

Los productos no están escritos en el JSX. Viven en `src/mock/asyncMock.js`. La función `getProducts` devuelve una promesa que, a los 2 segundos, resuelve un array con `id`, `name`, `price`, `category`, `img`, `stock` y `description`.

`ItemListContainer` pide esos datos una sola vez, al montarse, con `useEffect` y un array de dependencias vacío. Mientras la promesa no resuelve, la pantalla muestra «Cargando productos...». Cuando llegan, los guarda en el estado `items` y se los pasa a `ItemList`. Ese componente recorre el array con `.map()` y renderiza un `Item` por producto, usando `product.id` como `key`. `Item` solo muestra la card.

## Componentes

- `Navbar`: barra superior con el nombre de la tienda, las categorías de juegos (Estrategia, Familiares, Party y Cooperativos) y el carrito.
- `CartWidget`: ícono de carrito con la cantidad de productos. Por ahora el número está fijo en 3.
- `ItemListContainer`: sección principal. Recibe la prop `greeting` desde `App`, carga los productos y los guarda en estado.
- `ItemList`: recibe `items` por props y arma el listado.
- `Item`: card de un producto, con imagen, nombre, descripción, categoría, precio y stock.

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
