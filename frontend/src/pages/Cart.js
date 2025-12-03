import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { HiTrash, HiMinus, HiPlus, HiCheckCircle } from 'react-icons/hi2';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (user) {
      navigate('/checkout');
    } else {
      navigate('/login?redirect=checkout');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="cart-empty-state container">
        <div className="empty-cart-content">
          <img
            src="https://m.media-amazon.com/images/G/01/cart/empty/kettle-desaturated._CB424694257_.svg"
            alt="Carrito vacío"
            className="empty-cart-img"
          />
          <h2>Tu carrito de Marmazon está vacío</h2>
          <Link to="/productos" className="btn btn-primary">
            Ver ofertas del día
          </Link>
          {!user && (
            <div className="empty-cart-auth">
              <Link to="/login" className="btn btn-secondary btn-sm">
                Inicia sesión en tu cuenta
              </Link>
              <span> o </span>
              <Link to="/register" className="link-text">
                regístrate ahora
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page container">
      <div className="cart-layout">
        {/* Cart Items */}
        <div className="cart-items-section">
          <div className="cart-header">
            <h1>Carrito de compras</h1>
            <span className="price-label">Precio</span>
          </div>

          <div className="cart-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img
                    src={item.imagen ? (item.imagen.startsWith('http') ? item.imagen : `http://localhost/ecommerce-project/backend/uploads/products/${item.imagen}`) : 'https://via.placeholder.com/150'}
                    alt={item.nombre}
                  />
                </div>

                <div className="item-details">
                  <div className="item-info-header">
                    <Link to={`/producto/${item.id}`} className="item-title">
                      {item.nombre}
                    </Link>
                    <span className="item-price-mobile">${parseFloat(item.precio).toFixed(2)}</span>
                  </div>

                  <div className="stock-status">
                    <span className="in-stock">En stock</span>
                  </div>

                  <div className="shipping-info">
                    <span className="prime-logo">✓</span>
                    <span>Envío GRATIS</span>
                  </div>

                  <div className="item-controls">
                    <div className="quantity-control">
                      <button
                        onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                        disabled={item.cantidad <= 1}
                      >
                        <HiMinus />
                      </button>
                      <span className="quantity-display">{item.cantidad}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                        disabled={item.cantidad >= item.stock}
                      >
                        <HiPlus />
                      </button>
                    </div>

                    <div className="separator">|</div>

                    <button
                      className="btn-delete"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>

                <div className="item-price-desktop">
                  <strong>${parseFloat(item.precio).toFixed(2)}</strong>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-subtotal-right">
            Subtotal ({cart.reduce((acc, item) => acc + item.cantidad, 0)} productos):
            <strong> ${getCartTotal().toFixed(2)}</strong>
          </div>
        </div>

        {/* Order Summary */}
        <div className="order-summary-sidebar">
          <div className="summary-card">
            <div className="subtotal-section">
              <span className="subtotal-text">
                Subtotal ({cart.reduce((acc, item) => acc + item.cantidad, 0)} productos):
              </span>
              <span className="subtotal-amount">
                ${getCartTotal().toFixed(2)}
              </span>
            </div>

            <div className="gift-option">
              <input type="checkbox" id="gift" />
              <label htmlFor="gift">Este pedido contiene un regalo</label>
            </div>

            <button onClick={handleCheckout} className="btn btn-secondary btn-block btn-checkout">
              Proceder al pago
            </button>
          </div>

          <div className="recommendations">
            <h4>Productos recomendados</h4>
            {/* Placeholder for recommendations */}
            <div className="rec-item">
              <div className="rec-img"></div>
              <div className="rec-info">
                <p>Protección extra</p>
                <span>$12.99</span>
                <button className="btn-sm btn-outline">Agregar</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
