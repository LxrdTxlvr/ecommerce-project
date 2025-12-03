import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { HiStar, HiShoppingCart } from 'react-icons/hi2';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product);
    };

    return (
        <Link to={`/producto/${product.id}`} className="product-card">
            <div className="product-card-image">
                <img
                    src={product.imagen ? (product.imagen.startsWith('http') ? product.imagen : `http://localhost/ecommerce-project/backend/uploads/products/${product.imagen}`) : 'https://via.placeholder.com/300'}
                    alt={product.nombre}
                />
                {product.stock < 5 && product.stock > 0 && (
                    <span className="badge-low-stock">¡Pocos en stock!</span>
                )}
                {product.stock === 0 && (
                    <span className="badge-out-stock">Agotado</span>
                )}
            </div>

            <div className="product-card-info">
                <h3 className="product-title" title={product.nombre}>{product.nombre}</h3>

                <div className="product-rating">
                    {[...Array(5)].map((_, i) => (
                        <HiStar key={i} className="star-filled" />
                    ))}
                    <span className="rating-count">(12)</span>
                </div>

                <div className="product-price-row">
                    <div className="price-container">
                        <span className="currency-symbol">$</span>
                        <span className="price-whole">{Math.floor(product.precio)}</span>
                        <span className="price-fraction">{(product.precio % 1).toFixed(2).substring(2)}</span>
                    </div>

                    <button
                        className="btn-add-cart"
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                        title="Agregar al carrito"
                    >
                        <HiShoppingCart />
                    </button>
                </div>

                {product.stock > 0 ? (
                    <div className="delivery-info">
                        <span className="prime-check">✓</span>
                        <span className="delivery-text">Envío GRATIS mañana</span>
                    </div>
                ) : (
                    <div className="delivery-info text-danger">
                        No disponible por el momento
                    </div>
                )}
            </div>
        </Link>
    );
};

export default ProductCard;
