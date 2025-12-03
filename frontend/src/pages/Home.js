import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiStar } from 'react-icons/hi2';
import { productoService, categoriaService } from '../services/api';
import './Home.css';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // CONFIGURACIÓN DE IMÁGENES DE CATEGORÍAS
  // ==========================================
  // Como la base de datos no tiene imágenes para categorías, las definimos aquí.
  // Puedes cambiar las URL por las que tú quieras.
  // Asegúrate de usar el nombre de la categoría en minúsculas y sin acentos.
  const categoryImages = {
    'electronica': 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=500&q=80',
    'ropa': 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=500&q=80',
    'hogar': 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=500&q=80',
    'deportes': 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=500&q=80',
    'libros': 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=500&q=80',
    'juguetes': 'https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?auto=format&fit=crop&w=500&q=80',
    'belleza': 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80',
    'automotriz': 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=500&q=80',
    'mascotas': 'https://unsplash.com/es/fotos/un-perro-acostado-en-un-sofa-junto-a-un-gato-UlV5fgvD8PU',
    'salud': 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80',
    'bebes': 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=500&q=80',
    'herramientas': 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=500&q=80'
  };

  // Fallback image
  const defaultImage = 'https://via.placeholder.com/500x300?text=Categoria';

  const normalizeString = (str) => {
    return str ? str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim() : '';
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          categoriaService.getAll(),
          productoService.getAll()
        ]);

        if (catRes.success) {
          setCategories(catRes.data);
        }

        if (prodRes.success) {
          // Take first 4 products as featured
          setFeaturedProducts(prodRes.data.slice(0, 4));
        }
      } catch (error) {
        console.error('Error loading home data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) return <div className="loading-spinner"></div>;

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content container">
          <div className="hero-text">
            <h1>Descubre las Mejores Ofertas</h1>
            <p>Hasta 50% de descuento en productos seleccionados. Envío gratis en tu primera compra.</p>
            <Link to="/productos" className="btn btn-primary btn-lg">
              Comprar Ahora <HiArrowRight />
            </Link>
          </div>
        </div>
        <div className="hero-overlay"></div>
      </section>

      {/* Categories Section */}
      <section className="categories-section container">
        <h2>Explora por Categorías</h2>
        <div className="categories-grid">
          {categories.map((cat) => (
            <Link to={`/productos?categoria=${cat.id}`} key={cat.id} className="category-card">
              <div className="category-image">
                <img
                  src={categoryImages[normalizeString(cat.nombre)] || defaultImage}
                  alt={cat.nombre}
                  onError={(e) => { e.target.src = defaultImage }}
                />
              </div>
              <h3>{cat.nombre}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section container">
        <div className="section-header">
          <h2>Más Vendidos</h2>
          <Link to="/productos" className="view-all-link">Ver todo</Link>
        </div>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <Link to={`/producto/${product.id}`} key={product.id} className="product-card-home">
              <div className="product-image">
                <img
                  src={product.imagen ? (product.imagen.startsWith('http') ? product.imagen : `http://localhost/ecommerce-project/backend/uploads/products/${product.imagen}`) : 'https://via.placeholder.com/300'}
                  alt={product.nombre}
                />
              </div>
              <div className="product-info">
                <h3>{product.nombre}</h3>
                <div className="rating">
                  {[...Array(5)].map((_, i) => (
                    <HiStar key={i} className="star-filled" />
                  ))}
                </div>
                <div className="price">${parseFloat(product.precio).toFixed(2)}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Banner Section */}
      <section className="banner-section">
        <div className="container banner-content">
          <div className="banner-text">
            <h2>Oferta Especial de Temporada</h2>
            <p>Ahorra en grande en artículos para el hogar y jardín.</p>
            <Link to="/productos" className="btn btn-secondary">Ver Ofertas</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
