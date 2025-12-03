import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productoService } from '../services/api';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import {
  HiStar,
  HiShoppingCart,
  HiShieldCheck,
  HiTruck,
  HiArrowPath
} from 'react-icons/hi2';
import './ProductoDetalle.css';

const ProductoDetalle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cantidad, setCantidad] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useCart();

  const API_BASE_URL = 'http://localhost/ecommerce-project/backend';

  useEffect(() => {
    loadProducto();
  }, [id]);

  const loadProducto = async () => {
    try {
      setLoading(true);
      const response = await productoService.getById(id);
      if (response.success) {
        setProducto(response.data);
      } else {
        toast.error('Producto no encontrado');
        navigate('/productos');
      }
    } catch (error) {
      console.error('Error cargando producto:', error);
      toast.error('Error al cargar el producto');
      navigate('/productos');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (producto.stock >= cantidad) {
      addToCart(producto, cantidad);
      toast.success('Producto agregado al carrito');
    } else {
      toast.error('No hay suficiente stock');
    }
  };

  const handleBuyNow = () => {
    if (producto.stock >= cantidad) {
      addToCart(producto, cantidad);
      navigate('/checkout');
    } else {
      toast.error('No hay suficiente stock');
    }
  };

  if (loading) return <div className="loading-spinner"></div>;
  if (!producto) return null;

  // Mock images for gallery (since we only have 1 real image)
  const images = [
    producto.imagen ? (producto.imagen.startsWith('http') ? producto.imagen : `${API_BASE_URL}/uploads/products/${producto.imagen}`) : 'https://via.placeholder.com/500',
    // Add placeholders to simulate gallery
    'https://via.placeholder.com/500?text=Vista+2',
    'https://via.placeholder.com/500?text=Vista+3',
    'https://via.placeholder.com/500?text=Vista+4',
  ];

  return (
    <div className="producto-detalle-page container">
      <div className="product-layout">
        {/* Left Column: Image Gallery */}
        <div className="product-gallery">
          <div className="thumbnail-list">
            {images.map((img, index) => (
              <button
                key={index}
                className={`thumbnail ${activeImage === index ? 'active' : ''}`}
                onMouseEnter={() => setActiveImage(index)}
              >
                <img src={img} alt={`Vista ${index + 1}`} />
              </button>
            ))}
          </div>
          <div className="main-image">
            <img src={images[activeImage]} alt={producto.nombre} />
          </div>
        </div>

        {/* Middle Column: Product Info */}
        <div className="product-main-info">
          <h1 className="product-title-large">{producto.nombre}</h1>

          <div className="rating-row">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <HiStar key={i} className="star-filled" />
              ))}
            </div>
            <span className="rating-text">4.8 (125 calificaciones)</span>
          </div>

          <div className="price-block">
            <span className="price-symbol">$</span>
            <span className="price-amount">{Math.floor(producto.precio)}</span>
            <span className="price-decimals">{(producto.precio % 1).toFixed(2).substring(2)}</span>
          </div>

          <div className="product-features">
            <h3>Acerca de este artículo</h3>
            <ul className="feature-list">
              <li>{producto.descripcion}</li>
              <li>Categoría: {producto.categoria_nombre}</li>
              <li>Stock disponible: {producto.stock} unidades</li>
              <li>Garantía de fábrica de 1 año</li>
              <li>Envío asegurado a todo el país</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Buy Box */}
        <div className="buy-box">
          <div className="price-row-buybox">
            <span className="currency">$</span>
            <span className="amount">{parseFloat(producto.precio).toFixed(2)}</span>
          </div>

          <div className="delivery-message">
            <span className="free-delivery">Envío GRATIS</span>
            <span className="delivery-date">Llega: <strong>mañana</strong></span>
          </div>

          <div className="stock-status">
            {producto.stock > 0 ? (
              <span className="in-stock">Disponible</span>
            ) : (
              <span className="out-of-stock">No disponible</span>
            )}
          </div>

          {producto.stock > 0 && (
            <div className="quantity-selector">
              <label>Cantidad:</label>
              <select
                value={cantidad}
                onChange={(e) => setCantidad(Number(e.target.value))}
              >
                {[...Array(Math.min(10, producto.stock))].map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </select>
            </div>
          )}

          <div className="action-buttons">
            <button
              className="btn btn-primary btn-block"
              onClick={handleAddToCart}
              disabled={producto.stock === 0}
            >
              <HiShoppingCart /> Agregar al Carrito
            </button>
            <button
              className="btn btn-secondary btn-block"
              onClick={handleBuyNow}
              disabled={producto.stock === 0}
            >
              Comprar Ahora
            </button>
          </div>

          <div className="security-info">
            <div className="security-item">
              <HiShieldCheck /> Transacción Segura
            </div>
            <div className="security-item">
              <HiTruck /> Enviado por Marmazon
            </div>
            <div className="security-item">
              <HiArrowPath /> Política de devoluciones
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductoDetalle;
