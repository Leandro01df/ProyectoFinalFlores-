
# ProyectoFinalFlores
E-commerce SPA (temática: telemática / productos tecnológicos) construido con React + Vite y Firebase (Firestore).

## Estructura
- `src/` - código fuente React
- `src/components` - componentes de presentación
- `src/containers` - contenedores con lógica / fetch
- `src/context` - CartContext
- `src/services` - firebase helpers
- `.env.example` - variables de entorno para Firebase

## Ejecutar localmente
1. Clonar el repositorio
2. `npm install`
3. Copiar `.env.example` a `.env` y completar las variables VITE_FIREBASE_
4. `npm run dev`

## Notas
- La colección `products` esperada en Firestore debe contener documentos con campos: `title`, `description`, `price`, `stock`, `category`, `image`.
- Al confirmar una compra se crea un documento en la colección `orders`.
