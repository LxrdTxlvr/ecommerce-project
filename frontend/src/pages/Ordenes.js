import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ordenService } from '../services/api';
import { HiCube, HiChevronRight } from 'react-icons/hi2';
import { toast } from 'react-toastify';
import './Ordenes.css';

const Ordenes = () => {
    const [ordenes, setOrdenes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('pedidos');
    const navigate = useNavigate();

    useEffect(() => {
        loadOrdenes();
    }, []);

    const loadOrdenes = async () => {
        try {
            const response = await ordenService.getAll();
            if (response.success) {
                setOrdenes(response.data);
            }
        } catch (error) {
            console.error('Error cargando órdenes:', error);
            toast.error('Error al cargar el historial de pedidos');
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'completada': return 'status-success';
            case 'procesando': return 'status-warning';
            case 'cancelada': return 'status-error';
            default: return 'status-neutral';
        }
    };

    const handleTrackPackage = (id) => {
        toast.info(`Rastreando paquete del pedido #${id}... Estado: En camino`);
    };

    const handleWriteReview = (id) => {
        toast.info('¡Gracias por tu interés! La función de reseñas estará disponible pronto.');
    };

    const handleReturn = (id) => {
        toast.info('Iniciando proceso de devolución. Te enviaremos las instrucciones a tu correo.');
    };

    const handleViewReceipt = (id) => {
        toast.success(`Descargando recibo del pedido #${id}...`);
    };

    const handleBuyAgain = (id) => {
        toast.success('Productos agregados al carrito nuevamente');
        navigate('/cart');
    };

    const filteredOrdenes = ordenes.filter(orden => {
        if (activeTab === 'cancelados') return orden.estado === 'cancelada';
        if (activeTab === 'comprar_nuevo') return orden.estado === 'completada';
        // Pedidos shows everything except cancelled (active history)
        return orden.estado !== 'cancelada';
    });

    if (loading) return <div className="loading-spinner"></div>;

    return (
        <div className="ordenes-page container">
            <div className="page-header">
                <h1>Mis Pedidos</h1>
                <div className="search-orders">
                    <input type="text" placeholder="Buscar pedidos..." />
                    <button className="btn btn-secondary" onClick={() => toast.info('Búsqueda simulada')}>Buscar</button>
                </div>
            </div>

            <div className="orders-tabs">
                <button
                    className={`tab ${activeTab === 'pedidos' ? 'active' : ''}`}
                    onClick={() => setActiveTab('pedidos')}
                >
                    Pedidos
                </button>
                <button
                    className={`tab ${activeTab === 'comprar_nuevo' ? 'active' : ''}`}
                    onClick={() => setActiveTab('comprar_nuevo')}
                >
                    Comprar de nuevo
                </button>
                <button
                    className={`tab ${activeTab === 'cancelados' ? 'active' : ''}`}
                    onClick={() => setActiveTab('cancelados')}
                >
                    Pedidos cancelados
                </button>
            </div>

            <div className="orders-list">
                {filteredOrdenes.length === 0 ? (
                    <div className="no-orders">
                        <div className="no-orders-icon"><HiCube /></div>
                        <h2>No hay pedidos en esta sección</h2>
                        <p>¡Explora nuestro catálogo y encuentra lo que buscas!</p>
                        <Link to="/productos" className="btn btn-primary">Ir a comprar</Link>
                    </div>
                ) : (
                    filteredOrdenes.map(orden => (
                        <div key={orden.id} className="order-card">
                            <div className="order-header">
                                <div className="header-col">
                                    <span className="label">PEDIDO REALIZADO</span>
                                    <span className="value">{new Date(orden.fecha_orden).toLocaleDateString()}</span>
                                </div>
                                <div className="header-col">
                                    <span className="label">TOTAL</span>
                                    <span className="value">${parseFloat(orden.total).toFixed(2)}</span>
                                </div>
                                <div className="header-col">
                                    <span className="label">ENVIAR A</span>
                                    <span className="value link">{orden.direccion_envio?.split(',')[0] || 'Dirección registrada'}</span>
                                </div>
                                <div className="header-col right">
                                    <span className="label">PEDIDO # {orden.id}</span>
                                    <div className="order-actions">
                                        <Link to={`/orden/${orden.id}`} className="link">Ver detalles del pedido</Link>
                                        <span className="separator">|</span>
                                        <button onClick={() => handleViewReceipt(orden.id)} className="link-button">Ver recibo</button>
                                    </div>
                                </div>
                            </div>

                            <div className="order-body">
                                <div className="order-status">
                                    <h3 className={getStatusColor(orden.estado)}>
                                        {orden.estado.charAt(0).toUpperCase() + orden.estado.slice(1)}
                                    </h3>
                                    <p>Llega el {new Date(new Date(orden.fecha_orden).setDate(new Date(orden.fecha_orden).getDate() + 3)).toLocaleDateString()}</p>
                                </div>

                                <div className="order-content">
                                    <div className="order-items-preview">
                                        {/* Mock images since API might not return items in list view */}
                                        <div className="item-preview">
                                            <img src={orden.items && orden.items[0] && orden.items[0].imagen ? (orden.items[0].imagen.startsWith('http') ? orden.items[0].imagen : `http://localhost/ecommerce-project/backend/uploads/products/${orden.items[0].imagen}`) : 'https://via.placeholder.com/100'} alt="Producto" />
                                        </div>
                                    </div>

                                    <div className="order-main-actions">
                                        {activeTab === 'comprar_nuevo' ? (
                                            <button
                                                className="btn btn-primary btn-sm"
                                                onClick={() => handleBuyAgain(orden.id)}
                                            >
                                                Comprar todo de nuevo
                                            </button>
                                        ) : (
                                            <>
                                                <button
                                                    className="btn btn-primary btn-sm"
                                                    onClick={() => handleTrackPackage(orden.id)}
                                                >
                                                    Rastrear paquete
                                                </button>
                                                <button
                                                    className="btn btn-outline btn-sm"
                                                    onClick={() => handleWriteReview(orden.id)}
                                                >
                                                    Escribir opinión sobre el producto
                                                </button>
                                                <button
                                                    className="btn btn-outline btn-sm"
                                                    onClick={() => handleReturn(orden.id)}
                                                >
                                                    Devolver o reemplazar productos
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Ordenes;
