# 📸 GUÍA VISUAL PASO A PASO
## Instalación del Proyecto E-Commerce

---

## 🎯 ANTES DE COMENZAR

### Descargar e Instalar:
1. **XAMPP**: https://www.apachefriends.org/
2. **Node.js**: https://nodejs.org/ (versión LTS)
3. **Visual Studio Code**: https://code.visualstudio.com/

---

## 📦 PASO 1: INSTALAR XAMPP (5 minutos)

### 1.1 Descargar XAMPP
```
🌐 Ir a: https://www.apachefriends.org/
📥 Descargar la última versión para tu sistema operativo
```

### 1.2 Instalar XAMPP
```
📂 Instalar en: C:\xampp (Windows) o /Applications/XAMPP (Mac)
✅ Dejar opciones por defecto
✅ Finalizar instalación
```

### 1.3 Abrir XAMPP Control Panel
```
🚀 Buscar "XAMPP Control Panel" en tu computadora
🟢 Click en "Start" en Apache
🟢 Click en "Start" en MySQL
✅ Ambos deben aparecer con fondo verde
```

### 1.4 Verificar que funciona
```
🌐 Abrir navegador
📍 Ir a: http://localhost
✅ Debe aparecer la página de bienvenida de XAMPP
```

---

## 🗄️ PASO 2: CONFIGURAR BASE DE DATOS (3 minutos)

### 2.1 Abrir phpMyAdmin
```
🌐 En el navegador, ir a: http://localhost/phpmyadmin
✅ Debe abrir la interfaz de phpMyAdmin
```

### 2.2 Crear Base de Datos
```
📝 Click en "Nueva" o "New" (parte izquierda)
📝 Nombre de la base de datos: ecommerce_db
📝 Cotejamiento: utf8_general_ci
✅ Click en "Crear"
```

### 2.3 Importar Script SQL
```
📝 Click en la base de datos "ecommerce_db" (parte izquierda)
📑 Click en la pestaña "Importar" o "Import"
📁 Click en "Elegir archivo" o "Choose file"
📄 Seleccionar: backend/database.sql
✅ Click en "Continuar" o "Go"
⏱️ Esperar unos segundos...
✅ Debe mostrar mensaje de éxito en verde
```

### 2.4 Verificar Tablas
```
📝 Click en "ecommerce_db" en el panel izquierdo
📊 Debe mostrar 5 tablas:
   ✅ usuarios
   ✅ categorias
   ✅ productos
   ✅ ordenes
   ✅ detalle_ordenes
```

---

## 📂 PASO 3: INSTALAR BACKEND (2 minutos)

### 3.1 Copiar carpeta backend
```
Windows:
📂 Abrir: C:\xampp\htdocs
📁 Crear carpeta: "ecommerce-project"
📋 Copiar la carpeta "backend" dentro de "ecommerce-project"
📍 Ruta final: C:\xampp\htdocs\ecommerce-project\backend\

Mac/Linux:
📂 Abrir: /Applications/XAMPP/htdocs
📁 Crear carpeta: "ecommerce-project"
📋 Copiar la carpeta "backend" dentro de "ecommerce-project"
```

### 3.2 Verificar Backend
```
🌐 Abrir navegador
📍 Ir a: http://localhost/ecommerce-project/backend/
✅ Debe mostrar un JSON con información de la API:
{
  "success": true,
  "message": "API E-Commerce funcionando correctamente",
  "version": "1.0",
  ...
}
```

---

## ⚛️ PASO 4: INSTALAR FRONTEND (5 minutos)

### 4.1 Abrir Visual Studio Code
```
💻 Abrir Visual Studio Code
📂 File > Open Folder
📁 Seleccionar la carpeta "frontend" del proyecto
```

### 4.2 Abrir Terminal
```
📟 Menú: Terminal > New Terminal
O presionar: Ctrl + ` (tecla de acento grave)
✅ Debe abrirse una terminal en la parte inferior
```

### 4.3 Instalar Dependencias
```bash
# En la terminal, escribir:
npm install

# Presionar Enter
⏱️ Esperar 2-3 minutos (descargará todas las dependencias)
✅ Debe finalizar sin errores
```

### 4.4 Iniciar Aplicación
```bash
# En la terminal, escribir:
npm start

# Presionar Enter
⏱️ Esperar 30 segundos...
🌐 Se abrirá automáticamente el navegador en: http://localhost:3000
✅ Debe aparecer la página principal del e-commerce
```

---

## ✅ PASO 5: VERIFICAR INSTALACIÓN

### 5.1 Verificar XAMPP
```
✅ Apache: Estado verde en XAMPP Control Panel
✅ MySQL: Estado verde en XAMPP Control Panel
✅ Backend: http://localhost/ecommerce-project/backend/ muestra JSON
```

### 5.2 Verificar Base de Datos
```
✅ Base de datos "ecommerce_db" creada
✅ 5 tablas creadas
✅ Datos de prueba insertados
```

### 5.3 Verificar Frontend
```
✅ npm install ejecutado sin errores
✅ npm start inició correctamente
✅ http://localhost:3000 muestra la página
```

---

## 🔐 PASO 6: PROBAR EL SISTEMA

### 6.1 Probar Login como Administrador
```
🌐 En el navegador: http://localhost:3000
👤 Click en "Iniciar Sesión"
📧 Email: admin@ecommerce.com
🔒 Password: admin123
✅ Click en "Iniciar Sesión"
✅ Debe redirigir a la página principal mostrando tu nombre
```

### 6.2 Crear una Categoría
```
📋 Click en "Categorías" en el menú
➕ Click en "Nueva Categoría"
📝 Nombre: Tecnología
📝 Descripción: Productos tecnológicos
✅ Click en "Guardar"
✅ Debe aparecer en la lista de categorías
```

### 6.3 Crear un Producto
```
📦 Click en "Admin Productos" en el menú
➕ Click en "Nuevo Producto"
📝 Nombre: Laptop Dell
📝 Descripción: Laptop de alto rendimiento
💰 Precio: 899.99
📊 Stock: 10
📁 Categoría: Seleccionar "Tecnología"
🖼️ Imagen: Seleccionar una imagen
✅ Click en "Guardar"
✅ Debe aparecer en la lista de productos
```

### 6.4 Probar Compra
```
🏪 Click en "Productos" en el menú
👁️ Click en "Ver Detalles" del producto
🛒 Click en "Agregar al Carrito"
✅ El icono del carrito debe mostrar "1"
🛒 Click en el icono del carrito
✅ Debe aparecer el producto en el carrito
💳 Click en "Proceder al Pago"
📝 Llenar dirección de envío
✅ Click en "Confirmar Orden"
✅ Debe mostrar mensaje de éxito
```

### 6.5 Ver Historial de Órdenes
```
👤 Click en tu nombre en el menú
📋 Click en "Mis Órdenes"
✅ Debe aparecer la orden que acabas de crear
👁️ Click en "Ver Detalles"
✅ Debe mostrar los productos comprados
```

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### ❌ "Cannot connect to database"
```
✅ Verificar que MySQL esté corriendo (verde en XAMPP)
✅ Verificar que la base de datos "ecommerce_db" exista
✅ Verificar credenciales en: backend/config/database.php
```

### ❌ "CORS policy error"
```
✅ Verificar que Apache esté corriendo (verde en XAMPP)
✅ Verificar que el backend esté en: C:\xampp\htdocs\ecommerce-project\backend\
✅ Reiniciar Apache en XAMPP Control Panel
```

### ❌ "Cannot find module"
```
✅ Abrir terminal en la carpeta frontend
✅ Ejecutar: npm install
✅ Esperar a que termine
✅ Ejecutar: npm start
```

### ❌ "Port 3000 already in use"
```
✅ Cerrar otras instancias de npm
✅ En terminal: Ctrl + C
✅ Ejecutar nuevamente: npm start
```

### ❌ "Port 80 already in use" (Apache)
```
✅ Cerrar Skype o cualquier programa usando puerto 80
✅ O cambiar puerto de Apache en XAMPP
```

### ❌ No se cargan las imágenes
```
✅ Verificar que la carpeta exista: backend/uploads/products/
✅ Dar permisos de escritura (Mac/Linux)
✅ Verificar que la URL en el código sea correcta
```

---

## 📞 AYUDA ADICIONAL

### Documentación incluida:
1. ✅ **README.md** - Documentación completa y detallada
2. ✅ **INSTALACION_RAPIDA.md** - Guía de 15 minutos
3. ✅ **RESUMEN_PROYECTO.md** - Resumen ejecutivo
4. ✅ **Esta guía** - Instrucciones visuales paso a paso

### Archivos importantes:
- 📄 `backend/database.sql` - Script de base de datos
- 📄 `backend/config/database.php` - Configuración de BD
- 📄 `frontend/package.json` - Dependencias de React
- 📄 `frontend/src/services/api.js` - Configuración de API

---

## 🎓 COMANDOS ÚTILES

### XAMPP:
```bash
# Iniciar Apache y MySQL
Usar XAMPP Control Panel

# Ver logs de error de PHP
Ir a: C:\xampp\apache\logs\error.log
```

### Frontend:
```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start

# Detener servidor
Ctrl + C

# Limpiar caché de npm
npm cache clean --force
```

### Base de Datos:
```sql
-- Ver todas las tablas
SHOW TABLES;

-- Ver usuarios
SELECT * FROM usuarios;

-- Ver productos
SELECT * FROM productos;

-- Ver órdenes
SELECT * FROM ordenes;
```

---

## ✅ CHECKLIST FINAL

Antes de presentar, verificar:

### Backend:
- [ ] XAMPP instalado y funcionando
- [ ] Apache corriendo (verde)
- [ ] MySQL corriendo (verde)
- [ ] Backend copiado en htdocs
- [ ] API respondiendo correctamente

### Base de Datos:
- [ ] Base de datos creada
- [ ] Script SQL importado
- [ ] 5 tablas creadas
- [ ] Usuario admin existe

### Frontend:
- [ ] Node.js instalado
- [ ] npm install ejecutado
- [ ] npm start funciona
- [ ] Aplicación abre en navegador

### Funcionalidad:
- [ ] Login funciona
- [ ] Se pueden crear categorías
- [ ] Se pueden crear productos
- [ ] Se pueden subir imágenes
- [ ] Catálogo muestra productos
- [ ] Carrito funciona
- [ ] Checkout procesa órdenes
- [ ] Stock se actualiza
- [ ] Historial funciona

---

**¡Todo listo para presentar!** 🎉

Si todos los checks están marcados, el sistema está funcionando correctamente.
