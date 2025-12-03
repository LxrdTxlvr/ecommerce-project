import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { categoriaService } from '../services/api';
import {
  HiMagnifyingGlass,
  HiShoppingCart,
  HiUser,
  HiArrowRightOnRectangle,
  HiCog6Tooth,
  HiBars3,
  HiXMark
} from 'react-icons/hi2';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    loadCategorias();
  }, []);

  const loadCategorias = async () => {
    try {
      const response = await categoriaService.getAll();
      if (response.success) {
        setCategorias(response.data);
      }
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/productos?search=${searchTerm}`);
    }
  };

  return (
    <header className="header">
      {/* Main Navbar */}
      <nav className="navbar">
        <div className="container navbar-container">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <span className="logo-icon">🛒</span>
            <span className="logo-text">Marmazon</span>
          </Link>

          {/* Search Bar (Desktop) */}
          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Buscar productos, marcas y más..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit">
              <HiMagnifyingGlass />
            </button>
          </form>

          {/* Actions */}
          <div className="navbar-actions">
            {user ? (
              <div className="user-menu-container">
                <button className="nav-link user-menu-trigger">
                  <div className="user-info">
                    <span className="greeting">Hola, {user.nombre.split(' ')[0]}</span>
                    <span className="account-label">Cuenta y Listas</span>
                  </div>
                  <HiUser className="icon-mobile" />
                </button>

                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <strong>Mi Cuenta</strong>
                  </div>
                  <Link to="/perfil" className="dropdown-item">
                    <HiUser /> Perfil
                  </Link>
                  <Link to="/ordenes" className="dropdown-item">
                    <HiShoppingCart /> Mis Órdenes
                  </Link>
                  {isAdmin() && (
                    <>
                      <div className="dropdown-divider"></div>
                      <div className="dropdown-header">
                        <strong>Administración</strong>
                      </div>
                      <Link to="/admin/categorias" className="dropdown-item">
                        <HiCog6Tooth /> Categorías
                      </Link>
                      <Link to="/admin/productos" className="dropdown-item">
                        <HiCog6Tooth /> Productos
                      </Link>
                    </>
                  )}
                  <div className="dropdown-divider"></div>
                  <button onClick={handleLogout} className="dropdown-item text-danger">
                    <HiArrowRightOnRectangle /> Cerrar Sesión
                  </button>
                </div>
              </div>
            ) : (
              <div className="auth-links">
                <Link to="/login" className="nav-link">
                  <div className="user-info">
                    <span className="greeting">Hola, identifícate</span>
                    <span className="account-label">Cuenta y Listas</span>
                  </div>
                </Link>
              </div>
            )}

            <Link to="/cart" className="nav-link cart-link">
              <div className="cart-icon-wrapper">
                <HiShoppingCart />
                {getCartCount() > 0 && (
                  <span className="cart-badge">{getCartCount()}</span>
                )}
              </div>
              <span className="cart-label">Carrito</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <HiXMark /> : <HiBars3 />}
            </button>
          </div>
        </div>
      </nav>

      {/* Secondary Navbar (Categories) */}
      <div className="secondary-navbar">
        <div className="container">
          <ul className="category-links">
            <li><Link to="/productos">Todo</Link></li>
            {categorias.map(cat => (
              <li key={cat.id}>
                <Link to={`/productos?categoria=${cat.id}`}>{cat.nombre}</Link>
              </li>
            ))}
            <li><Link to="/productos?sort=offers">Ofertas del Día</Link></li>
          </ul>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <form className="mobile-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Buscar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit"><HiMagnifyingGlass /></button>
          </form>
          <ul className="mobile-nav-links">
            <li><Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Inicio</Link></li>
            <li><Link to="/productos" onClick={() => setIsMobileMenuOpen(false)}>Productos</Link></li>
            {user ? (
              <>
                <li><Link to="/perfil" onClick={() => setIsMobileMenuOpen(false)}>Mi Perfil</Link></li>
                <li><Link to="/ordenes" onClick={() => setIsMobileMenuOpen(false)}>Mis Órdenes</Link></li>
                <li onClick={handleLogout}>Cerrar Sesión</li>
              </>
            ) : (
              <>
                <li><Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>Iniciar Sesión</Link></li>
                <li><Link to="/register" onClick={() => setIsMobileMenuOpen(false)}>Registrarse</Link></li>
              </>
            )}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
