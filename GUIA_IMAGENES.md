# Guía para Gestión de Imágenes de Productos

Esta guía te explica cómo añadir imágenes a tus productos para que tu tienda se vea profesional.

## 📂 Ubicación de las Imágenes
Todas las imágenes de productos se guardan en la siguiente carpeta de tu proyecto:
`c:\xampp\htdocs\ecommerce-project\backend\uploads\products\`

Si esta carpeta no existe, el sistema la creará automáticamente al subir la primera imagen desde el panel de administrador.

---

## 1. Cómo arreglar las imágenes de los productos predeterminados

Actualmente, la base de datos tiene 4 productos de ejemplo que buscan imágenes con nombres específicos. Para que se vean, debes descargar imágenes de internet y guardarlas en la carpeta mencionada arriba con estos nombres exactos:

| Producto | Nombre del Archivo Requerido |
|----------|------------------------------|
| Laptop HP 15" | `laptop.jpg` |
| iPhone 13 | `iphone.jpg` |
| Camiseta Deportiva | `camiseta.jpg` |
| Balón de Fútbol | `balon.jpg` |

**Pasos:**
1. Busca en Google Images una foto de una laptop, un iPhone, etc.
2. Descarga la imagen.
3. Renómbrala exactamente como se indica (ej. `laptop.jpg`).
4. Mueve el archivo a `c:\xampp\htdocs\ecommerce-project\backend\uploads\products\`.
5. Recarga tu página web y verás las imágenes aparecer.

---

## 2. Cómo añadir nuevos productos con imágenes (Recomendado)

Hemos habilitado un panel de administración completo para que no tengas que tocar archivos manualmente.

1. Inicia sesión como administrador:
   - **Email:** `admin@ecommerce.com`
   - **Contraseña:** `admin123`
2. Ve al menú de usuario (arriba a la derecha) y selecciona **Panel Admin** (o ve a `/admin/productos`).
3. Haz clic en el botón **"+ Nuevo Producto"**.
4. Rellena el formulario (Nombre, Precio, Stock, etc.).
5. En el campo **"Imagen del Producto"**, selecciona cualquier imagen de tu computadora.
6. Haz clic en **Guardar**.

¡Listo! El sistema subirá la imagen automáticamente a la carpeta correcta y la vinculará al producto.

## 3. Cómo cambiar la imagen de un producto existente

1. En el **Panel Admin**, busca el producto en la lista.
2. Haz clic en el botón de **Editar** (lápiz azul).
3. En el formulario que se abre, busca el campo de imagen.
4. Selecciona una nueva imagen si deseas cambiarla (si lo dejas vacío, se mantendrá la imagen actual).
5. Haz clic en **Guardar**.

---

### 💡 Tips para mejores imágenes
- Usa imágenes cuadradas (ej. 800x800 píxeles) para que se vean uniformes.
- Usa formato `.jpg` o `.png`.
- Intenta que todas tengan fondo blanco para un look más profesional (tipo Amazon).
