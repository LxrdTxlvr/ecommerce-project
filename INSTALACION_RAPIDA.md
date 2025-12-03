# 🚀 GUÍA RÁPIDA DE INSTALACIÓN
## E-Commerce - React + PHP + MySQL

---

## ⚡ INSTALACIÓN RÁPIDA (15 minutos)

### PASO 1: Instalar XAMPP (5 minutos)
1. Descargar XAMPP: https://www.apachefriends.org/
2. Instalar en `C:\xampp`
3. Abrir XAMPP Control Panel
4. Iniciar **Apache** y **MySQL**

### PASO 2: Configurar Base de Datos (3 minutos)
1. Abrir navegador: `http://localhost/phpmyadmin`
2. Crear nueva base de datos: **ecommerce_db**
3. Importar archivo: `backend/database.sql`

### PASO 3: Copiar Backend (2 minutos)
```bash
# Copiar toda la carpeta backend a:
C:\xampp\htdocs\ecommerce-project\backend\
```

### PASO 4: Instalar Frontend (5 minutos)
```bash
# Abrir terminal en la carpeta frontend
cd frontend
npm install
npm start
```

---

## ✅ VERIFICACIÓN

### Backend funcionando:
- URL: `http://localhost/ecommerce-project/backend/`
- Debe mostrar JSON con información de la API

### Frontend funcionando:
- URL: `http://localhost:3000`
- Debe mostrar la página principal

---

## 🔐 CREDENCIALES DE PRUEBA

**Administrador:**
- Email: admin@ecommerce.com
- Password: admin123

---

## 📋 COMANDOS ÚTILES

### Iniciar Frontend:
```bash
cd frontend
npm start
```

### Detener Frontend:
`Ctrl + C` en la terminal

### Ver logs de PHP:
Ir a: `C:\xampp\apache\logs\error.log`

---

## 🐛 PROBLEMAS COMUNES

### "Cannot find module"
```bash
cd frontend
npm install
```

### "Error de conexión a base de datos"
- Verificar que MySQL esté corriendo en XAMPP
- Verificar que la base de datos `ecommerce_db` exista

### "CORS error"
- Verificar que Apache esté corriendo
- Verificar archivo `.htaccess` en backend

---

## 📞 SOPORTE RÁPIDO

1. ✅ ¿XAMPP corriendo? Apache y MySQL en verde
2. ✅ ¿Base de datos importada? 5 tablas en phpMyAdmin
3. ✅ ¿Backend copiado? Carpeta en htdocs
4. ✅ ¿Dependencias instaladas? npm install ejecutado

---

## 🎯 PRÓXIMOS PASOS

1. Login con admin@ecommerce.com / admin123
2. Crear categorías
3. Crear productos con imágenes
4. Probar compra completa
5. Ver historial de órdenes

---

¡Listo para comenzar! 🎉
