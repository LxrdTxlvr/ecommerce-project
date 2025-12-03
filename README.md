# E-COMMERCE - Proyecto Tercer Parcial
## Sistema de Comercio Electrónico con React + PHP + MySQL

---

## 📋 DESCRIPCIÓN DEL PROYECTO

Sistema completo de e-commerce que incluye:
- **Frontend**: React.js con manejo de estado y rutas
- **Backend**: PHP con arquitectura MVC
- **Base de Datos**: MySQL (XAMPP)
- **Funcionalidades**: Autenticación, CRUD, Carrito de Compras, Gestión de Órdenes

---

## 🗓️ CRONOGRAMA DE ENTREGA

| Fecha | Entregable |
|-------|-----------|
| **30 Octubre** | Configuración del Proyecto, Entidades y Base de Datos |
| **06 Noviembre** | Implementación de Mantenimientos (CRUD) |
| **13 Noviembre** | Desarrollo del Catálogo y Carrito de Compras |
| **20 Noviembre** | Proceso Transaccional de Venta y Órdenes |
| **27 Noviembre** | Autenticación, Autorización y Perfil de Usuario |

---

## 🛠️ REQUISITOS PREVIOS

### Software Necesario:
1. **XAMPP** (Apache + MySQL + PHP)
   - Descargar desde: https://www.apachefriends.org/
   
2. **Node.js** (v14 o superior)
   - Descargar desde: https://nodejs.org/
   
3. **Visual Studio Code**
   - Descargar desde: https://code.visualstudio.com/

---

## 📁 ESTRUCTURA DEL PROYECTO

```
ecommerce-project/
│
├── backend/                    # API PHP
│   ├── api/                   # Endpoints de la API
│   │   ├── auth.php          # Autenticación
│   │   ├── categorias.php    # CRUD Categorías
│   │   ├── productos.php     # CRUD Productos
│   │   └── ordenes.php       # Gestión de Órdenes
│   │
│   ├── config/               # Configuración
│   │   └── database.php      # Conexión a BD
│   │
│   ├── models/               # Modelos de datos
│   │   ├── Usuario.php
│   │   ├── Categoria.php
│   │   ├── Producto.php
│   │   └── Orden.php
│   │
│   ├── uploads/              # Archivos subidos
│   │   └── products/         # Imágenes de productos
│   │
│   ├── database.sql          # Script de base de datos
│   ├── .htaccess            # Configuración Apache
│   └── index.php            # Punto de entrada
│
└── frontend/                 # Aplicación React
    ├── public/
    ├── src/
    │   ├── components/      # Componentes reutilizables
    │   │   └── Navbar.js
    │   │
    │   ├── context/         # Context API
    │   │   ├── AuthContext.js
    │   │   └── CartContext.js
    │   │
    │   ├── pages/           # Páginas de la aplicación
    │   │   ├── Home.js
    │   │   ├── Productos.js
    │   │   ├── ProductoDetalle.js
    │   │   ├── Cart.js
    │   │   ├── Checkout.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Ordenes.js
    │   │   └── admin/
    │   │       ├── AdminCategorias.js
    │   │       └── AdminProductos.js
    │   │
    │   ├── services/        # Servicios API
    │   │   └── api.js
    │   │
    │   ├── App.js          # Componente principal
    │   └── index.js        # Punto de entrada
    │
    └── package.json        # Dependencias
```

---

## 🚀 INSTALACIÓN Y CONFIGURACIÓN

### PASO 1: Configurar XAMPP

1. **Instalar XAMPP**
   - Ejecutar el instalador
   - Instalar en: `C:\xampp`

2. **Iniciar Servicios**
   - Abrir XAMPP Control Panel
   - Iniciar **Apache**
   - Iniciar **MySQL**

3. **Verificar instalación**
   - Abrir navegador: `http://localhost`
   - Debe aparecer el Dashboard de XAMPP

---

### PASO 2: Configurar Base de Datos

1. **Acceder a phpMyAdmin**
   - URL: `http://localhost/phpmyadmin`

2. **Crear Base de Datos**
   - Click en "Nueva" o "New"
   - Nombre: `ecommerce_db`
   - Collation: `utf8_general_ci`
   - Click en "Crear"

3. **Importar Script SQL**
   - Seleccionar la base de datos `ecommerce_db`
   - Click en la pestaña "Importar" o "Import"
   - Click en "Elegir archivo" o "Choose file"
   - Seleccionar: `backend/database.sql`
   - Click en "Continuar" o "Go"

4. **Verificar Tablas**
   Deben crearse las siguientes tablas:
   - `usuarios`
   - `categorias`
   - `productos`
   - `ordenes`
   - `detalle_ordenes`

5. **Usuario Administrador por Defecto**
   - Email: `admin@ecommerce.com`
   - Password: `admin123`

---

### PASO 3: Configurar Backend (PHP)

1. **Copiar carpeta backend a XAMPP**
   ```
   Copiar la carpeta: backend/
   Pegar en: C:\xampp\htdocs\ecommerce-project\backend\
   ```

2. **Verificar Configuración**
   - Abrir: `backend/config/database.php`
   - Verificar credenciales:
     ```php
     define('DB_HOST', 'localhost');
     define('DB_USER', 'root');
     define('DB_PASS', '');
     define('DB_NAME', 'ecommerce_db');
     ```

3. **Probar API**
   - Abrir navegador: `http://localhost/ecommerce-project/backend/`
   - Debe mostrar JSON con información de la API

4. **Crear carpeta de uploads**
   - Verificar que exista: `backend/uploads/products/`
   - Dar permisos de escritura (en caso de Linux/Mac)

---

### PASO 4: Configurar Frontend (React)

1. **Abrir terminal en Visual Studio Code**
   - Menú: Terminal > New Terminal

2. **Navegar a la carpeta frontend**
   ```bash
   cd frontend
   ```

3. **Instalar dependencias**
   ```bash
   npm install
   ```

   Esto instalará:
   - React
   - React Router DOM
   - Axios
   - React Toastify
   - React Quill (para editor HTML)
   - React Icons

4. **Verificar URL de la API**
   - Abrir: `frontend/src/services/api.js`
   - Verificar que la URL sea: `http://localhost/ecommerce-project/backend/api`
   - Abrir: `frontend/src/context/AuthContext.js`
   - Verificar la misma URL

5. **Iniciar servidor de desarrollo**
   ```bash
   npm start
   ```

6. **Abrir aplicación**
   - El navegador se abrirá automáticamente en: `http://localhost:3000`
   - Si no, abrir manualmente

---

## 👤 CREDENCIALES DE ACCESO

### Usuario Administrador
- **Email**: admin@ecommerce.com
- **Password**: admin123
- **Permisos**: Acceso completo a gestión de categorías y productos

### Usuarios Clientes
Se pueden registrar desde la aplicación con el botón "Registrarse"

---

## 📚 FUNCIONALIDADES IMPLEMENTADAS

### ✅ Funcionalidades de Cliente (Front-end)

1. **Catálogo de Productos**
   - Listado de productos con imágenes
   - Muestra precio y stock disponible
   - Información de categoría

2. **Búsqueda y Filtrado**
   - Búsqueda por nombre de producto
   - Filtro por categoría
   - Resultados en tiempo real

3. **Detalle del Producto**
   - Información completa del producto
   - Descripción enriquecida (HTML)
   - Selección de cantidad
   - Botón agregar al carrito

4. **Carrito de Compras**
   - Agregar productos al carrito
   - Actualizar cantidades
   - Eliminar productos
   - Ver total de compra
   - Persistencia en localStorage

5. **Proceso de Compra**
   - Revisión de productos
   - Formulario de dirección de envío
   - Confirmación de orden
   - Registro transaccional

6. **Historial de Órdenes**
   - Ver todas las órdenes realizadas
   - Detalle de cada orden
   - Productos comprados
   - Total pagado

---

### ✅ Gestión de Usuarios y Seguridad

1. **Autenticación**
   - Login con email y contraseña
   - Registro de nuevos usuarios
   - Sesiones seguras con PHP sessions
   - Logout

2. **Roles de Usuario**
   - **Administrador**: Acceso a CRUD de categorías y productos
   - **Cliente**: Acceso a catálogo y compras

3. **Autorización**
   - Rutas protegidas en React
   - Verificación de permisos en backend
   - Restricción de acceso a módulos administrativos

---

### ✅ Funcionalidades de Administración (Back-end)

1. **CRUD de Categorías**
   - Crear nueva categoría
   - Editar categoría existente
   - Eliminar categoría (soft delete)
   - Listar todas las categorías

2. **CRUD de Productos**
   - Crear nuevo producto con imagen
   - Editar producto existente
   - Actualizar imagen
   - Eliminar producto (soft delete)
   - Gestión de stock
   - Descripción enriquecida con editor HTML

3. **Persistencia de Datos**
   - Base de datos MySQL
   - Relaciones entre tablas
   - Integridad referencial

4. **Gestión de Inventario**
   - Actualización automática de stock
   - Verificación de disponibilidad
   - Prevención de sobreventa

5. **Transacciones Atómicas**
   - Registro de venta con BEGIN TRANSACTION
   - Actualización de stock
   - Creación de orden y detalle
   - COMMIT o ROLLBACK según resultado

6. **Gestión de Archivos**
   - Subida de imágenes de productos
   - Almacenamiento local
   - Validación de formatos
   - Nombres únicos para archivos

---

## 🔧 TECNOLOGÍAS UTILIZADAS

### Frontend
- React 18
- React Router DOM v6
- Axios (peticiones HTTP)
- React Toastify (notificaciones)
- React Quill (editor WYSIWYG)
- React Icons
- CSS3

### Backend
- PHP 7.4+
- PDO (PHP Data Objects)
- Arquitectura MVC
- RESTful API

### Base de Datos
- MySQL 5.7+
- Transacciones ACID
- Relaciones entre tablas

---

## 📝 GUÍA DE USO

### Para Clientes:

1. **Registrarse**
   - Click en "Registrarse"
   - Llenar formulario
   - Confirmar registro

2. **Iniciar Sesión**
   - Click en "Iniciar Sesión"
   - Ingresar email y contraseña

3. **Explorar Productos**
   - Ver catálogo completo
   - Filtrar por categoría
   - Buscar productos específicos

4. **Agregar al Carrito**
   - Click en "Ver Detalles" en un producto
   - Seleccionar cantidad
   - Click en "Agregar al Carrito"

5. **Realizar Compra**
   - Click en icono del carrito
   - Revisar productos
   - Click en "Proceder al Pago"
   - Llenar información de envío
   - Confirmar orden

6. **Ver Historial**
   - Click en menú de usuario
   - Seleccionar "Mis Órdenes"
   - Ver detalles de cada orden

---

### Para Administradores:

1. **Iniciar Sesión**
   - Email: admin@ecommerce.com
   - Password: admin123

2. **Gestionar Categorías**
   - Menú: "Categorías"
   - Crear nueva categoría
   - Editar categorías existentes
   - Eliminar categorías sin productos

3. **Gestionar Productos**
   - Menú: "Admin Productos"
   - Crear nuevo producto con imagen
   - Editar productos existentes
   - Actualizar stock
   - Eliminar productos

---

## 🐛 SOLUCIÓN DE PROBLEMAS COMUNES

### Error: "No se puede conectar a la base de datos"
**Solución:**
- Verificar que MySQL esté ejecutándose en XAMPP
- Verificar credenciales en `backend/config/database.php`
- Verificar que la base de datos `ecommerce_db` exista

### Error: "CORS policy"
**Solución:**
- Verificar que Apache esté ejecutándose
- Verificar archivo `.htaccess` en backend
- Verificar que `mod_headers` esté habilitado en Apache

### Error: "Cannot find module"
**Solución:**
```bash
cd frontend
npm install
```

### No se cargan las imágenes de productos
**Solución:**
- Verificar que la carpeta `backend/uploads/products/` exista
- Verificar permisos de escritura en la carpeta
- Verificar que la ruta en el código sea correcta

### La sesión no persiste
**Solución:**
- Verificar que `session.cookie_samesite` no esté en "Strict" en php.ini
- Verificar que `withCredentials: true` esté en las peticiones Axios

---

## 📊 ESTRUCTURA DE LA BASE DE DATOS

### Tabla: usuarios
- id (PK)
- nombre
- email (UNIQUE)
- password (HASHED)
- rol (admin/cliente)
- telefono
- direccion
- fecha_registro
- activo

### Tabla: categorias
- id (PK)
- nombre
- descripcion
- fecha_creacion
- activo

### Tabla: productos
- id (PK)
- nombre
- descripcion
- descripcion_html
- precio
- stock
- categoria_id (FK)
- imagen
- fecha_creacion
- activo

### Tabla: ordenes
- id (PK)
- usuario_id (FK)
- total
- estado
- fecha_orden
- direccion_envio
- notas

### Tabla: detalle_ordenes
- id (PK)
- orden_id (FK)
- producto_id (FK)
- cantidad
- precio_unitario
- subtotal

---

## 🎯 CARACTERÍSTICAS DESTACADAS

1. **Seguridad**
   - Contraseñas hasheadas con bcrypt
   - Protección contra SQL Injection (PDO prepared statements)
   - Validación de sesiones
   - Autorización por roles

2. **Transacciones Atómicas**
   - Garantiza integridad de datos
   - Previene inconsistencias
   - Rollback automático en errores

3. **Gestión de Estado**
   - Context API de React
   - LocalStorage para carrito
   - Sesiones PHP para autenticación

4. **Experiencia de Usuario**
   - Interfaz intuitiva
   - Notificaciones en tiempo real
   - Responsive design
   - Búsqueda y filtrado dinámico

5. **Arquitectura Escalable**
   - Separación de responsabilidades
   - Patrón MVC en backend
   - Componentes reutilizables en frontend
   - API RESTful

---

## 📞 SOPORTE

Para dudas o problemas:
1. Revisar esta documentación
2. Verificar logs en consola del navegador (F12)
3. Revisar logs de PHP en XAMPP
4. Consultar con el profesor

---

## 📅 PRESENTACIÓN FINAL

El proyecto debe ser presentado mostrando:
1. Funcionalidad completa del sistema
2. Base de datos con datos de prueba
3. Demostración de cada módulo
4. Explicación de la arquitectura
5. Código fuente

---

## ✅ CHECKLIST DE ENTREGA

- [ ] Base de datos creada e importada
- [ ] Backend funcionando en XAMPP
- [ ] Frontend iniciando correctamente
- [ ] Login y registro funcionando
- [ ] CRUD de categorías funcionando
- [ ] CRUD de productos funcionando
- [ ] Catálogo de productos visible
- [ ] Búsqueda y filtros funcionando
- [ ] Carrito de compras operativo
- [ ] Proceso de checkout completo
- [ ] Órdenes registrándose correctamente
- [ ] Historial de órdenes visible
- [ ] Stock actualizándose automáticamente
- [ ] Permisos de administrador funcionando

---

## 🎓 NOTAS IMPORTANTES

1. **Backup**: Realiza backups frecuentes de tu base de datos
2. **Pruebas**: Prueba todas las funcionalidades antes de presentar
3. **Datos de Prueba**: Crea productos y categorías de ejemplo
4. **Documentación**: Documenta cualquier cambio que realices
5. **Tiempo**: No dejes todo para el último momento

---

¡Éxito con tu proyecto! 🚀
