# Meeple Market

Tienda online de juegos de mesa. El catálogo y las órdenes viven en Cloud Firestore. El ingreso es con email y contraseña, y solo una sesión iniciada puede confirmar una compra.

## Firebase

La conexión está en `src/firebase/config.js`. Exporta `db` (Firestore) y `auth` (Authentication). Los datos de la cuenta se leen de variables de entorno. El archivo `.env` no se sube al repositorio.

Colecciones:

- `products`: el catálogo. Cada documento usa el id que genera Firebase.
- `orders`: las compras. Solo un usuario autenticado puede crear una, y el `userId` tiene que ser el suyo. Las reglas están en `firestore.rules`.

Documento de producto:

```json
{
  "name": "Catan",
  "description": "Colonizá la isla, negociá recursos y llegá primero a 10 puntos.",
  "price": 45990,
  "category": "familiares",
  "img": "/productos/catan.svg",
  "stock": 8
}
```

`category` va en minúscula: `estrategia`, `familiares`, `party` o `cooperativos`. `price` y `stock` son números. `img` es la ruta de la imagen dentro de `public/`.

Documento de orden:

```json
{
  "userId": "uid de Firebase Auth",
  "userEmail": "persona@email.com",
  "buyer": {
    "nombre": "Ada Lovelace",
    "telefono": "1112345678",
    "direccion": "Calle 123",
    "ciudad": "Buenos Aires"
  },
  "items": [
    { "id": "id del documento", "name": "Catan", "price": 45990, "quantity": 1 }
  ],
  "total": 45990,
  "createdAt": "serverTimestamp()"
}
```

`ItemListContainer` pide los productos con `getDocs`. Si la URL es `/category/:id`, la consulta usa `query` y `where` sobre `category`. `ItemDetailContainer` pide un solo documento con `doc` y `getDoc`, usando el id de la URL.

## Sesión y checkout

`AuthContext` guarda el usuario actual. El registro, el ingreso y el cierre de sesión pasan por Firebase Authentication. `onAuthStateChanged` mantiene la sesión al recargar. Con una sesión abierta, la barra muestra el email y el botón Salir.

`/checkout` usa renderizado condicional: sin sesión muestra el login (con enlace al registro, que vuelve al checkout); con sesión muestra el formulario de entrega y el resumen. El formulario valida los campos obligatorios. Al confirmar, guarda la orden con `addDoc` y `serverTimestamp`, muestra el id y recién ahí vacía el carrito. Si Firestore falla, el carrito se conserva y se muestra el error. Con el carrito vacío no se puede generar una orden.

El carrito se guarda en `localStorage`, así no se pierde al recargar ni al iniciar sesión.

## Catálogo en pantalla

`ItemList` recorre los productos con `.map()` y `Item` muestra la card. El detalle usa `ItemDetail` e `ItemCount`. El carrito sigue en `CartContext`: suma cantidades sin duplicar y no modifica el array original.

## Componentes

- `Layout`: navbar, contenido y footer en todas las rutas.
- `Navbar`: marca, categorías, sesión y carrito.
- `CartWidget`: cantidad del carrito y enlace a `/cart`.
- `Cart`: pedido vacío o con el listado y el total.
- `Checkout`: login o formulario de compra, según la sesión.
- `AuthForm`: registro e ingreso.
- `ItemListContainer` e `ItemDetailContainer`: leen Firestore.
- `Item`, `ItemList`, `ItemDetail` e `ItemCount`: muestran los datos.
- `AuthProvider` y `CartProvider`: estado global de la sesión y del carrito.

## Tecnologías

- React 19
- React Router 7
- Firebase: Cloud Firestore y Authentication
- Vite
- JavaScript

## Variables de entorno

Copiá `.env.example` a `.env` y completá los valores de la app web de Firebase:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

En la consola de Firebase hay que activar Firestore, activar Authentication con email y contraseña, publicar las reglas de `firestore.rules` y cargar los productos en la colección `products`.

## Rendimiento

- Las vistas de detalle, carrito, checkout y login se cargan con `React.lazy` y `Suspense` (el loader está en `Layout`).
- Firebase y React se separan en chunks propios (`vite.config.js`) para aprovechar la caché del navegador.
- Las imágenes del catálogo usan `loading="lazy"` y `Item` está envuelto en `React.memo`.

## Cargar los productos

`scripts/products.json` tiene el catálogo inicial. Con el `.env` completo y Firestore en modo de prueba (o con escritura abierta un momento), corré:

```bash
npm run seed
```

Después publicá las reglas de `firestore.rules`, que bloquean la escritura de productos desde la app.

## Despliegue en Vercel

1. Importar el repositorio de GitHub en Vercel. Detecta Vite solo: build `npm run build`, salida `dist`.
2. En **Settings → Environment Variables** cargar las seis variables `VITE_FIREBASE_*`.
3. Desplegar. `vercel.json` redirige todas las rutas a `index.html`, así funcionan `/item/:id`, `/cart` o `/checkout` al recargar.
4. En Firebase, **Authentication → Settings → Authorized domains**, agregar el dominio `*.vercel.app` del proyecto.

## Cómo ejecutarlo

1. Clonar el repositorio.
2. Instalar las dependencias:

```bash
npm install
```

3. Crear el archivo `.env` como indica la sección anterior.
4. Iniciar la aplicación:

```bash
npm run dev
```

5. Abrir en el navegador la dirección que muestra la terminal. Por defecto es http://localhost:5173.
