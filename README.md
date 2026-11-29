# Sistema de Gestión de Inventario — React, TypeScript y Cloud Firestore

Aplicación web para la gestión de inventario conectada al proyecto de Cloud Firestore `productos-2a9a6`. Implementa operaciones CRUD completas, modelado de datos con objetos anidados (`Map`), consultas compuestas con índice en servidor, sincronización en tiempo real mediante `onSnapshot` y paginación por cursores (`limit(5)` + `startAfter()`).

---

## Funcionalidades y Operaciones Firestore

Todas las operaciones de acceso a datos se centralizan en `src/services/productoService.ts` sobre la colección `productos`:

- **Registro (`crearProducto`):** Inserta nuevos documentos con ID autogenerado mediante `addDoc()`, validando nombre, categoría, precio (`>= 0`) y stock (`>= 0`).
- **Lectura (`obtenerProductos`):** Recupera los documentos de la colección mediante `getDocs()`.
- **Actualización (`actualizarProducto`):** Modifica campos específicos de un documento existente usando `doc()` y `updateDoc()`.
- **Eliminación (`eliminarProducto`):** Borra un documento seleccionado mediante `doc()` y `deleteDoc()`, previa confirmación del usuario.
- **Consulta compuesta (`obtenerTecnologiaDisponible`):** Filtra directamente en Firestore con `where("categoria", "==", "Tecnología")`, `where("stock", ">", 0)` y `orderBy("stock", "asc")`, capturando el enlace de creación del índice compuesto si Firestore retorna `failed-precondition`.
- **Sincronización en tiempo real (`suscribirProductos`):** Mantiene el listado actualizado automáticamente con `onSnapshot()` tanto en la vista general como en la vista filtrada, cancelando la suscripción con `unsubscribe()` al desmontar o cambiar de filtro.
- **Paginación por cursores (`obtenerProductosPaginados`):** Navega el catálogo ordenado alfabéticamente (`orderBy("nombre", "asc")`) en bloques de 5 documentos (`limit(5)`) usando cursores `startAfter()` e historial de páginas.

---

## Modelo de Datos NoSQL (`productos`)

Cada documento en la colección `productos` sigue la siguiente estructura:

```json
{
  "nombre": "Laptop Dell XPS 13",
  "categoria": "Tecnología",
  "precio": 1299,
  "stock": 2,
  "proveedor": {
    "nombre": "Distribuidora ABC",
    "ciudad": "Quito"
  }
}
```

---

## Diagrama de Flujo

```text
[ Escritura / Edición ]
  ProductoForm.tsx ──(validación)──▶ productoService.ts (addDoc / updateDoc) ──▶ Firestore (productos)

[ Lectura en Tiempo Real y Filtro ]
  Firestore (productos) ──(onSnapshot / query + where + orderBy)──▶ App.tsx ──▶ ProductoList.tsx
                                                                       ▲
                                                        cleanup: unsubscribe()

[ Paginación por Cursores ]
  ProductoPaginado.tsx ──(orderBy("nombre","asc"), limit(5), startAfter(cursor))──▶ productoService.ts ──▶ Firestore
```

---

## Estructura del Proyecto

```text
finalFirebase/
├── Entregables/                        # Capturas y enlaces de verificación
│   ├── Actividad # 1/                  # Evidencias de registro y validación
│   ├── Actividad # 2/                  # Evidencias CRUD y mapa proveedor
│   ├── Actividad # 3/                  # Evidencias de filtro e índice compuesto
│   ├── Actividad # 4/                  # Enlace de edición en vivo (onSnapshot)
│   └── Actividad # 5/                  # Evidencias de paginación por cursores
├── public/                             # Recursos estáticos públicos
│   ├── favicon.svg                     # Ícono de la aplicación
│   └── icons.svg                       # Sprites e íconos SVG
├── src/                                # Código fuente principal
│   ├── assets/                         # Recursos gráficos internos
│   ├── components/                     # Componentes de interfaz React
│   │   ├── ProductoForm.tsx            # Formulario de creación y edición
│   │   ├── ProductoList.tsx            # Listado en tiempo real y filtro compuesto
│   │   └── ProductoPaginado.tsx        # Catálogo paginado con limit(5) y startAfter()
│   ├── firebase/                       # Configuración del cliente Firebase
│   │   └── config.ts                   # Inicialización de Firebase y Cloud Firestore
│   ├── services/                       # Capa de acceso a datos en Firestore
│   │   └── productoService.ts          # CRUD, query, onSnapshot y paginación
│   ├── types/                          # Definiciones TypeScript
│   │   └── producto.ts                 # Interfaces Proveedor, Producto y ProductoInput
│   ├── App.tsx                         # Componente raíz de la aplicación
│   ├── index.css                       # Tokens de diseño (DESIGN.md) y estilos globales
│   └── main.tsx                        # Punto de entrada React
├── DESIGN.md                           # Sistema de diseño visual
├── index.html                          # Plantilla HTML principal
├── package.json                        # Dependencias y scripts del proyecto
├── README.md                           # Documentación del proyecto y evidencias
├── tsconfig.json                       # Configuración de TypeScript
└── vite.config.ts                      # Configuración de Vite
```

---

## Tecnologías

| Tecnología | Uso |
| :--- | :--- |
| **React 19** | Construcción de la interfaz de usuario y manejo de estado |
| **TypeScript** | Tipado estricto de componentes, servicios y modelos de dominio |
| **Vite 8** | Entorno de desarrollo rápido y empaquetado de producción |
| **Firebase SDK 13** | Conexión y operaciones en tiempo real con Cloud Firestore |

---

## Instalación y Ejecución

1. Clonar el repositorio e ingresar a la carpeta del proyecto:
   ```bash
   cd finalFirebase
   ```
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Generar la compilación de producción:
   ```bash
   npm run build
   ```

---

## Evidencias de Verificación

| Evidencia | Captura |
| :--- | :--- |
| Validación de campos obligatorios en formulario | ![Formulario Obligatorio](Entregables/Actividad%20%23%201/Formulario%20Obligatorio.PNG) |
| Confirmación de registro exitoso | ![Registro Exitoso](Entregables/Actividad%20%23%201/Registro%20Exitoso.PNG) |
| Documento creado en Firebase Console | ![Console Registro Exitoso](Entregables/Actividad%20%23%201/Console%20Fire%20Base%20Registro%20Exitoso.PNG) |
| Listado general de productos | ![Listado de Productos](Entregables/Actividad%20%23%202/Listados%20de%20Productos.PNG) |
| Edición de producto en la interfaz | ![Edición de Producto](Entregables/Actividad%20%23%202/Edicion%20Producto.PNG) |
| Confirmación de edición exitosa | ![Edición Exitosa](Entregables/Actividad%20%23%202/Edicion%20Exitosa.PNG) |
| Cambio reflejado en Firebase Console | ![Console Edición Exitosa](Entregables/Actividad%20%23%202/Console%20Edicion%20Existosa.PNG) |
| Eliminación de producto en la interfaz | ![Eliminación de Producto](Entregables/Actividad%20%23%202/Eliminacion%20de%20un%20producto.PNG) |
| Documento eliminado en Firebase Console | ![Console Producto Eliminado](Entregables/Actividad%20%23%202/Console%20Producto%20Eliminado.PNG) |
| Filtro compuesto de Tecnología con stock > 0 | ![Filtro Exitoso](Entregables/Actividad%20%23%203/Filtro%20Exitoso.PNG) |
| Solicitud de índice compuesto | ![Índice Compuesto](Entregables/Actividad%20%23%203/Indice.PNG) |
| Índice compuesto habilitado en Firebase Console | ![Índice Exitoso](Entregables/Actividad%20%23%203/Indice%20Exitoso.PNG) |
| Video de edición en vivo (`onSnapshot`) | [evidencia-edicion-en-vivo.txt](Entregables/Actividad%20%23%204/evidencia-edicion-en-vivo.txt) |
| Paginación por cursores — Página 1 (5 productos) | ![Paginación Página 1](Entregables/Actividad%20%23%205/Mostrando%20Filtros%20de%205%20productos.PNG) |
| Paginación por cursores — Página 2 | ![Paginación Página 2](Entregables/Actividad%20%23%205/Mostrando%20Filtros%20de%205%20productos%202.PNG) |
| Paginación por cursores — Página 3 | ![Paginación Página 3](Entregables/Actividad%20%23%205/Mostrando%20Filtros%20de%205%20productos%203.PNG) |
| Código de paginación con `limit(5)` y `startAfter()` | ![Código limit 5](Entregables/Actividad%20%23%205/Codigo%20limit%205.PNG) |
