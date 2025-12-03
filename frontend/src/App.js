import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Productos from './pages/Productos';
import ProductoDetalle from './pages/ProductoDetalle';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Ordenes from './pages/Ordenes';
import OrdenDetalle from './pages/OrdenDetalle';
import Perfil from './pages/Perfil';

// Admin
import AdminCategorias from './pages/admin/AdminCategorias';
import AdminProductos from './pages/admin/AdminProductos';

import './App.css';

// Componente para rutas protegidas
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading-page">Cargando...</div>;
  }

  return user ? children : <Navigate to="/login" />;
};

// Componente para rutas de administrador
const AdminRoute = ({ children }) => {
  const { user, loading, isAdmin } = useAuth();

  if (loading) {
    return <div className="loading-page">Cargando...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return isAdmin() ? children : <Navigate to="/" />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="App">
            <Navbar />
            <main>
              <Routes>
                {/* Rutas públicas */}
                <Route path="/" element={<Home />} />
                <Route path="/productos" element={<Productos />} />
                <Route path="/producto/:id" element={<ProductoDetalle />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Rutas del carrito */}
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={
                  <ProtectedRoute>
                    <Checkout />
                  </ProtectedRoute>
                } />

                {/* Rutas protegidas */}
                <Route path="/ordenes" element={
                  <ProtectedRoute>
                    <Ordenes />
                  </ProtectedRoute>
                } />
                <Route path="/orden/:id" element={
                  <ProtectedRoute>
                    <OrdenDetalle />
                  </ProtectedRoute>
                } />
                <Route path="/perfil" element={
                  <ProtectedRoute>
                    <Perfil />
                  </ProtectedRoute>
                } />

                {/* Rutas de administrador */}
                <Route path="/admin/categorias" element={
                  <AdminRoute>
                    <AdminCategorias />
                  </AdminRoute>
                } />
                <Route path="/admin/productos" element={
                  <AdminRoute>
                    <AdminProductos />
                  </AdminRoute>
                } />
              </Routes>
              <ToastContainer position="top-right" autoClose={3000} />
            </main>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </Router >
  );
}

export default App;
