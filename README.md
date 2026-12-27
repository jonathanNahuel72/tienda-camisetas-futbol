# Camisetas Store

E-commerce de camisetas de fútbol hecho con React como proyecto final del curso de React JS de Coderhouse. Permite ver el catálogo, filtrar por categoría, ver el detalle de cada camiseta, armar un carrito, registrarse o iniciar sesión y finalizar la compra. Los productos y las órdenes se guardan en Firebase.

## Tecnologías

- React 19 + Vite
- React Router (`react-router-dom`)
- Firebase: Cloud Firestore y Firebase Authentication (email y contraseña)
- Context API (carrito y sesión)
- Vercel (despliegue)

## Instalación y ejecución

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/jonathanNahuel72/tienda-camisetas-futbol.git
   cd tienda-camisetas-futbol
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Crear un archivo `.env` en la raíz copiando `.env.example` y completando los datos del proyecto de Firebase.

4. Ejecutar en modo desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir la dirección que muestra la terminal (por defecto `http://localhost:5173`).

## Variables de entorno

El archivo `.env` no se sube al repositorio (está en `.gitignore`). En Vercel se cargan en *Settings → Environment Variables*.

```
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```

## Rutas

| Ruta | Qué muestra |
|---|---|
| `/` | Catálogo completo |
| `/category/:id` | Productos de una categoría (`selecciones`, `clubes-argentinos`, `clubes-europeos`, `retro`) |
| `/item/:id` | Detalle de un producto |
| `/cart` | Carrito |
| `/checkout` | Finalizar compra (pide iniciar sesión) |
| `/login` | Iniciar sesión |
| `/register` | Crear cuenta |
| `*` | Página 404 |

`vercel.json` redirige todas las rutas a `index.html` para que funcionen al recargar la página en producción.

## Estructura

```
src/
  firebase/config.js        inicializa Firebase y exporta db y auth
  context/                  CartContext + CartProvider, AuthContext + AuthProvider
  hooks/                    useCart, useAuth
  services/                 getProducts, getProductById, createOrder (toda la lógica de Firestore)
  components/               Navbar, CartWidget, UserMenu, ItemListContainer, ItemList, Item,
                            ItemDetailContainer, ItemDetail, ItemCount, Cart, CartItem, Checkout, AuthForm
  pages/                    Login, Register, NotFound
  layouts/Layout.jsx        Navbar + página actual + Footer
```

## Autenticación

- `AuthProvider` usa `onAuthStateChanged` para saber si hay un usuario y mantener la sesión al recargar. Expone `user`, `loading`, `register`, `login` y `logout`.
- Con sesión iniciada, la barra muestra el email y el botón **Salir**.
- Los errores de registro e inicio de sesión se muestran con mensajes claros.

## Checkout

- Usa renderizado condicional: si no hay sesión muestra el formulario de inicio de sesión (sin perder el carrito); si hay sesión muestra el formulario de compra.
- Si el carrito está vacío, redirige a `/cart`.
- Datos obligatorios: nombre y apellido, teléfono, dirección y ciudad. Hay un campo opcional de información adicional.
- Al confirmar se verifica sesión, carrito y stock, se crea la orden con `addDoc`, se descuenta el stock y se muestra el ID de la orden. El carrito se vacía solo si la orden se guardó bien.

## Colecciones de Firestore

### `products`

El ID del documento es el que se usa en la ruta `/item/:id`. Ejemplo (`docs/products.example.json` tiene los 8 productos):

```json
{
  "title": "Camiseta Argentina Titular 2026",
  "category": "selecciones",
  "description": "La clásica albiceleste a bastones celestes y blancos...",
  "price": 85000,
  "stock": 12,
  "image": "/images/argentina-titular.svg",
  "season": "2026",
  "sizes": ["S", "M", "L", "XL"]
}
```

### `orders`

```json
{
  "userId": "uid del usuario",
  "userEmail": "cliente@mail.com",
  "buyer": {
    "name": "Juan Pérez",
    "phone": "1122334455",
    "address": "Calle 123",
    "city": "Ezeiza",
    "notes": "Timbre 2"
  },
  "items": [
    { "id": "argentina-titular-2026", "title": "Camiseta Argentina Titular 2026", "price": 85000, "quantity": 1 }
  ],
  "total": 85000,
  "date": "serverTimestamp()"
}
```

## Reglas de seguridad

Están en `firestore.rules` y se publican en la consola de Firebase (*Firestore → Reglas*):

- `products`: lectura pública; un usuario logueado solo puede descontar el stock.
- `orders`: solo un usuario logueado puede crear una orden y siempre a su propio nombre (`userId`).
