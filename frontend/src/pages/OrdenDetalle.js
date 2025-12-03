import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ordenService } from '../services/api';
import { HiCheckCircle, HiTruck } from 'react-icons/hi2';
import './OrdenDetalle.css';

const OrdenDetalle = () => {
    const { id } = useParams();
    const [orden, setOrden] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadOrdenDetalle();
    }, [id]);

    const loadOrdenDetalle = async () => {
        try {
            const response = await ordenService.getById(id);
            if (response.success) {
                setOrden(response.data);
            }
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="loading-spinner"></div>;
    if (!orden) return <div>Orden no encontrada</div>;

    return (
        <div className="orden-detalle-page container">
            <div className="detalle-header">
                <h1>Detalles del Pedido</h1>
                <div className="order-meta">
                    <span>Pedido # {orden.id}</span>
                    <span className="separator">|</span>
                    <Link to="/ordenes" className="link">Volver a mis pedidos</Link>
                </div>
            </div>

            <div className="detalle-layout">
                <div className="detalle-main">
                    <div className="shipping-status-card">
                        <h2>{orden.estado === 'completada' ? 'Entregado' : 'En camino'}</h2>
                        <div className="status-bar">
                            <div className={`step completed`}>
                                <div className="step-icon"><HiCheckCircle /></div>
                                <span>Pedido recibido</span>
                            </div>
                            <div className={`step ${orden.estado !== 'pendiente' ? 'completed' : ''}`}>
                                <div className="step-icon"><HiTruck /></div>
                                <span>Enviado</span>
                            </div>
                            <div className={`step ${orden.estado === 'completada' ? 'completed' : ''}`}>
                                <div className="step-icon"><HiCheckCircle /></div>
                                <span>Entregado</span>
                            </div>
                        </div>
                    </div>

                    <div className="items-card">
                        <h3>Productos en este pedido</h3>
                        {orden.items.map((item, index) => (
                            <div key={index} className="order-item">
                                <div className="item-img">
                                    <img
                                        src={item.imagen ? (item.imagen.startsWith('http') ? item.imagen : `http://localhost/ecommerce-project/backend/uploads/products/${item.imagen}`) : 'https://via.placeholder.com/100'}
                                        alt={item.nombre}
                                    />
                                </div>
                                <div className="item-info">
                                    <Link to={`/producto/${item.producto_id}`} className="item-name">
                                        {item.nombre}
                                    </Link>
                                    <p>Vendido por: E-Commerce Inc.</p>
                                    <div className="item-price">
                                        ${parseFloat(item.precio_unitario).toFixed(2)}
                                    </div>
                                    <div className="item-qty">
                                        Cantidad: {item.cantidad}
                                    </div>
                                </div>
                                <div className="item-actions">
                                    <button className="btn btn-secondary btn-sm">Comprar de nuevo</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="detalle-sidebar">
                    <div className="summary-card">
                        <h3>Resumen del Pedido</h3>
                        <div className="summary-row">
                            <span>Subtotal:</span>
                            <span>${parseFloat(orden.total).toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Envío:</span>
                            <span>$0.00</span>
                        </div>
                        <div className="summary-row">
                            <span>Impuestos:</span>
                            <span>$0.00</span>
                        </div>
                        <div className="summary-divider"></div>
                        <div className="summary-total">
                            <span>Total:</span>
                            <span>${parseFloat(orden.total).toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="address-card">
                        <h3>Dirección de Envío</h3>
                        <p>{orden.direccion_envio}</p>
                    </div>

                    <div className="payment-card">
                        <h3>Método de Pago</h3>
                        <p>Tarjeta de Crédito terminada en **** 1234</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrdenDetalle;
