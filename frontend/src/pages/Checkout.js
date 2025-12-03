import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ordenService } from '../services/api';
import { toast } from 'react-toastify';
import { HiLockClosed, HiCreditCard } from 'react-icons/hi2';
import './Checkout.css';

const Checkout = () => {
    const { cart, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        direccion: user?.direccion || '',
        telefono: user?.telefono || '',
        ciudad: '',
        codigoPostal: '',
        tarjetaNumero: '',
        tarjetaNombre: '',
        tarjetaExpiracion: '',
        tarjetaCVC: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (cart.length === 0) {
            toast.error('El carrito está vacío');
            return;
        }

        try {
            setLoading(true);

            const ordenData = {
                total: getCartTotal(),
                direccion_envio: `${formData.direccion}, ${formData.ciudad}, CP ${formData.codigoPostal}`,
                items: cart.map(item => ({
                    producto_id: item.id,
                    cantidad: item.cantidad,
                    precio_unitario: item.precio
                }))
            };

            const response = await ordenService.create(ordenData);

            if (response.success) {
                toast.success('¡Orden creada exitosamente!');
                clearCart();
                navigate('/ordenes');
            } else {
                toast.error(response.message || 'Error al crear la orden');
            }
        } catch (error) {
            console.error('Error en checkout:', error);
            toast.error('Error al procesar la orden');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="checkout-page container">
            <div className="checkout-header">
                <h1>Finalizar Compra</h1>
                <div className="secure-badge">
                    <HiLockClosed /> Pago Seguro
                </div>
            </div>

            <div className="checkout-layout">
                <form onSubmit={handleSubmit} className="checkout-form">
                    {/* Shipping Section */}
                    <div className="checkout-section">
                        <div className="section-header">
                            <span className="step-number">1</span>
                            <h2>Dirección de Envío</h2>
                        </div>

                        <div className="form-grid">
                            <div className="form-group full-width">
                                <label>Dirección completa</label>
                                <input
                                    type="text"
                                    name="direccion"
                                    value={formData.direccion}
                                    onChange={handleChange}
                                    required
                                    placeholder="Calle, número, colonia..."
                                />
                            </div>

                            <div className="form-group">
                                <label>Ciudad</label>
                                <input
                                    type="text"
                                    name="ciudad"
                                    value={formData.ciudad}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Código Postal</label>
                                <input
                                    type="text"
                                    name="codigoPostal"
                                    value={formData.codigoPostal}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Teléfono de contacto</label>
                                <input
                                    type="tel"
                                    name="telefono"
                                    value={formData.telefono}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Payment Section */}
                    <div className="checkout-section">
                        <div className="section-header">
                            <span className="step-number">2</span>
                            <h2>Método de Pago</h2>
                        </div>

                        <div className="payment-method-header">
                            <HiCreditCard className="card-icon" />
                            <span>Tarjeta de Crédito / Débito</span>
                        </div>

                        <div className="form-grid">
                            <div className="form-group full-width">
                                <label>Número de Tarjeta</label>
                                <input
                                    type="text"
                                    name="tarjetaNumero"
                                    value={formData.tarjetaNumero}
                                    onChange={handleChange}
                                    required
                                    placeholder="0000 0000 0000 0000"
                                    maxLength="19"
                                />
                            </div>

                            <div className="form-group full-width">
                                <label>Nombre en la tarjeta</label>
                                <input
                                    type="text"
                                    name="tarjetaNombre"
                                    value={formData.tarjetaNombre}
                                    onChange={handleChange}
                                    required
                                    placeholder="Como aparece en la tarjeta"
                                />
                            </div>

                            <div className="form-group">
                                <label>Fecha de Expiración</label>
                                <input
                                    type="text"
                                    name="tarjetaExpiracion"
                                    value={formData.tarjetaExpiracion}
                                    onChange={handleChange}
                                    required
                                    placeholder="MM/AA"
                                    maxLength="5"
                                />
                            </div>

                            <div className="form-group">
                                <label>CVC</label>
                                <input
                                    type="text"
                                    name="tarjetaCVC"
                                    value={formData.tarjetaCVC}
                                    onChange={handleChange}
                                    required
                                    placeholder="123"
                                    maxLength="4"
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-secondary btn-block btn-place-order"
                        disabled={loading}
                    >
                        {loading ? 'Procesando...' : `Pagar $${getCartTotal().toFixed(2)}`}
                    </button>
                </form>

                {/* Order Summary Sidebar */}
                <div className="checkout-sidebar">
                    <div className="order-summary-card">
                        <h3>Resumen del Pedido</h3>
                        <div className="summary-row">
                            <span>Productos ({cart.reduce((acc, item) => acc + item.cantidad, 0)}):</span>
                            <span>${getCartTotal().toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Envío:</span>
                            <span className="free-text">GRATIS</span>
                        </div>
                        <div className="summary-divider"></div>
                        <div className="summary-total">
                            <span>Total del Pedido:</span>
                            <span className="total-amount">${getCartTotal().toFixed(2)}</span>
                        </div>

                        <div className="mini-cart-items">
                            {cart.map(item => (
                                <div key={item.id} className="mini-item">
                                    <img
                                        src={item.imagen ? (item.imagen.startsWith('http') ? item.imagen : `http://localhost/ecommerce-project/backend/uploads/products/${item.imagen}`) : 'https://via.placeholder.com/50'}
                                        alt={item.nombre}
                                    />
                                    <div className="mini-item-info">
                                        <span className="mini-item-name">{item.nombre}</span>
                                        <span className="mini-item-qty">Cant: {item.cantidad}</span>
                                        <span className="mini-item-price">${parseFloat(item.precio).toFixed(2)}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
