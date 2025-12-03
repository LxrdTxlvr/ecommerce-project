import React, { useState, useEffect } from 'react';
import { productoService, categoriaService } from '../../services/api';
import { toast } from 'react-toastify';
import { HiPlus, HiTrash, HiXMark, HiPhoto } from 'react-icons/hi2';
import { FaEdit } from 'react-icons/fa';
import './Admin.css';

const AdminProductos = () => {
    const [productos, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);

    // Form states
    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        precio: '',
        stock: '',
        categoria_id: ''
    });
    const [imageFile, setImageFile] = useState(null);

    const API_BASE_URL = 'http://localhost/ecommerce-project/backend';

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [prodRes, catRes] = await Promise.all([
                productoService.getAll(),
                categoriaService.getAll()
            ]);

            if (prodRes.success) setProductos(prodRes.data);
            if (catRes.success) setCategorias(catRes.data);
        } catch (error) {
            console.error('Error:', error);
            toast.error('Error al cargar datos');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        Object.keys(formData).forEach(key => {
            data.append(key, formData[key]);
        });
        if (imageFile) {
            data.append('imagen', imageFile);
        }

        try {
            if (editingId) {
                await productoService.update(editingId, data); // Note: Service needs to handle FormData
                toast.success('Producto actualizado');
            } else {
                await productoService.create(data);
                toast.success('Producto creado');
            }
            closeModal();
            loadData();
        } catch (error) {
            console.error('Error:', error);
            toast.error('Error al guardar producto');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este producto?')) {
            try {
                await productoService.delete(id);
                toast.success('Producto eliminado');
                loadData();
            } catch (error) {
                console.error('Error:', error);
                toast.error('Error al eliminar producto');
            }
        }
    };

    const openModal = (producto = null) => {
        if (producto) {
            setEditingId(producto.id);
            setFormData({
                nombre: producto.nombre,
                descripcion: producto.descripcion,
                precio: producto.precio,
                stock: producto.stock,
                categoria_id: producto.categoria_id
            });
        } else {
            setEditingId(null);
            setFormData({
                nombre: '',
                descripcion: '',
                precio: '',
                stock: '',
                categoria_id: ''
            });
        }
        setImageFile(null);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingId(null);
        setImageFile(null);
    };

    return (
        <div className="admin-page container">
            <div className="admin-header">
                <h1>Gestión de Productos</h1>
                <button className="btn btn-primary" onClick={() => openModal()}>
                    <HiPlus /> Nuevo Producto
                </button>
            </div>

            <div className="admin-content">
                {loading ? (
                    <div className="loading-spinner"></div>
                ) : (
                    <div className="table-responsive">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Img</th>
                                    <th>Nombre</th>
                                    <th>Categoría</th>
                                    <th>Precio</th>
                                    <th>Stock</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {productos.map(prod => (
                                    <tr key={prod.id}>
                                        <td>
                                            <div className="table-img">
                                                {prod.imagen ? (
                                                    <img src={prod.imagen.startsWith('http') ? prod.imagen : `${API_BASE_URL}/uploads/products/${prod.imagen}`} alt={prod.nombre} />
                                                ) : (
                                                    <div className="no-img"><HiPhoto /></div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="font-weight-bold">{prod.nombre}</td>
                                        <td>{prod.categoria_nombre}</td>
                                        <td>${parseFloat(prod.precio).toFixed(2)}</td>
                                        <td>
                                            <span className={`stock-badge ${prod.stock < 5 ? 'low' : 'ok'}`}>
                                                {prod.stock}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="action-buttons">
                                                <button
                                                    className="btn-icon btn-edit"
                                                    onClick={() => openModal(prod)}
                                                    title="Editar"
                                                >
                                                    <FaEdit />
                                                </button>
                                                <button
                                                    className="btn-icon btn-delete"
                                                    onClick={() => handleDelete(prod.id)}
                                                    title="Eliminar"
                                                >
                                                    <HiTrash />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content modal-lg">
                        <div className="modal-header">
                            <h2>{editingId ? 'Editar Producto' : 'Nuevo Producto'}</h2>
                            <button className="btn-close" onClick={closeModal}>
                                <HiXMark />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                <div className="form-row">
                                    <div className="form-group col-2">
                                        <label>Nombre</label>
                                        <input
                                            type="text"
                                            value={formData.nombre}
                                            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="form-group col-2">
                                        <label>Categoría</label>
                                        <select
                                            value={formData.categoria_id}
                                            onChange={(e) => setFormData({ ...formData, categoria_id: e.target.value })}
                                            required
                                        >
                                            <option value="">Seleccionar...</option>
                                            {categorias.map(cat => (
                                                <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Descripción</label>
                                    <textarea
                                        value={formData.descripcion}
                                        onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                                        rows="4"
                                        required
                                    />
                                </div>

                                <div className="form-row">
                                    <div className="form-group col-2">
                                        <label>Precio</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={formData.precio}
                                            onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="form-group col-2">
                                        <label>Stock</label>
                                        <input
                                            type="number"
                                            value={formData.stock}
                                            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Imagen del Producto</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setImageFile(e.target.files[0])}
                                        className="file-input"
                                    />
                                    <small className="text-muted">Deja vacío para mantener la imagen actual (si existe).</small>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                                    Cancelar
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Guardar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProductos;
