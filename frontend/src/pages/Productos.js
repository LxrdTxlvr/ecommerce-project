import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { productoService, categoriaService } from '../services/api';
import ProductCard from '../components/ProductCard';
import { HiFunnel, HiArrowsUpDown } from 'react-icons/hi2';
import './Productos.css';

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [selectedCategoria, setSelectedCategoria] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('featured');

  const location = useLocation();

  useEffect(() => {
    // Parse query params
    const searchParams = new URLSearchParams(location.search);
    const search = searchParams.get('search');
    const categoria = searchParams.get('categoria');

    if (search) setSearchTerm(search);
    else setSearchTerm('');

    if (categoria) setSelectedCategoria(parseInt(categoria));
    else setSelectedCategoria(null);

    const sort = searchParams.get('sort');
    if (sort === 'offers') {
      setSortBy('price-low'); // Or implement specific 'offers' logic
    } else if (sort) {
      setSortBy(sort);
    } else {
      setSortBy('featured');
    }

    loadCategorias();
  }, [location]);

  useEffect(() => {
    loadProductos();
  }, [selectedCategoria, searchTerm, sortBy]);

  const loadCategorias = async () => {
    try {
      const response = await categoriaService.getAll();
      if (response.success) {
        setCategorias(response.data);
      }
    } catch (error) {
      console.error('Error cargando categorías:', error);
    }
  };

  const loadProductos = async () => {
    try {
      setLoading(true);
      // Note: In a real app, sorting should happen on backend
      const response = await productoService.getAll(selectedCategoria, searchTerm);
      if (response.success) {
        let data = response.data;

        // Client-side sorting for demo
        if (sortBy === 'price-low') {
          data.sort((a, b) => a.precio - b.precio);
        } else if (sortBy === 'price-high') {
          data.sort((a, b) => b.precio - a.precio);
        }

        setProductos(data);
      }
    } catch (error) {
      console.error('Error cargando productos:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="productos-page container">
      {/* Sidebar Filters */}
      <aside className="filters-sidebar">
        <div className="filter-section">
          <h3><HiFunnel /> Categorías</h3>
          <ul className="category-list">
            <li>
              <button
                className={!selectedCategoria ? 'active' : ''}
                onClick={() => setSelectedCategoria(null)}
              >
                Todas las categorías
              </button>
            </li>
            {categorias.map(cat => (
              <li key={cat.id}>
                <button
                  className={selectedCategoria === cat.id ? 'active' : ''}
                  onClick={() => setSelectedCategoria(cat.id)}
                >
                  {cat.nombre}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="filter-section">
          <h3>Precio</h3>
          <div className="price-range">
            <button className="price-option">Hasta $50</button>
            <button className="price-option">$50 a $100</button>
            <button className="price-option">$100 a $200</button>
            <button className="price-option">Más de $200</button>
          </div>
        </div>

        <div className="filter-section">
          <h3>Calificación</h3>
          <div className="rating-filter">
            <button>⭐⭐⭐⭐⭐ (5)</button>
            <button>⭐⭐⭐⭐☆ (4+)</button>
            <button>⭐⭐⭐☆☆ (3+)</button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="products-content">
        <div className="products-header">
          <h1>
            {searchTerm ? `Resultados para "${searchTerm}"` : 'Todos los Productos'}
            <span className="results-count">({productos.length} productos)</span>
          </h1>

          <div className="sort-controls">
            <label><HiArrowsUpDown /> Ordenar por:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="featured">Destacados</option>
              <option value="price-low">Precio: Menor a Mayor</option>
              <option value="price-high">Precio: Mayor a Menor</option>
              <option value="newest">Más nuevos</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading-spinner"></div>
        ) : (
          <div className="products-grid-layout">
            {productos.length > 0 ? (
              productos.map(producto => (
                <ProductCard key={producto.id} product={producto} />
              ))
            ) : (
              <div className="no-results">
                <p>No se encontraron productos que coincidan con tu búsqueda.</p>
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategoria(null);
                  }}
                >
                  Limpiar filtros
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Productos;
