import React, { useState, useEffect } from 'react';
import { categoriaService } from '../../services/api';
import { toast } from 'react-toastify';
import { HiPlus, HiTrash, HiXMark } from 'react-icons/hi2';
import { FaEdit } from 'react-icons/fa';
import './Admin.css';

const AdminCategorias = () => {
    const [categorias, setCategorias] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        imagen: ''
    });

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
            console.error('Error:', error);
            toast.error('Error al cargar categorías');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await categoriaService.update(editingId, formData);
                toast.success('Categoría actualizada');
            } else {
                await categoriaService.create(formData);
                toast.success('Categoría creada');
            }
            closeModal();
            loadCategorias();
        } catch (error) {
            console.error('Error:', error);
            toast.error('Error al guardar categoría');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar esta categoría?')) {
            try {
                await categoriaService.delete(id);
                toast.success('Categoría eliminada');
                loadCategorias();
            } catch (error) {
                console.error('Error:', error);
                toast.error('Error al eliminar categoría');
            }
        }
    };

    const openModal = (categoria = null) => {
        if (categoria) {
            setEditingId(categoria.id);
            setFormData({
                nombre: categoria.nombre,
                descripcion: categoria.descripcion,
                imagen: categoria.imagen || ''
            });
        } else {
            setEditingId(null);
            setFormData({
                nombre: '',
                descripcion: '',
                imagen: ''
            });
        }
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingId(null);
        setFormData({ nombre: '', descripcion: '', imagen: '' });
    };

    return (
        <div className="admin-page container">
            <div className="admin-header">
                <h1>Gestión de Categorías</h1>
                <button className="btn btn-primary" onClick={() => openModal()}>
                    <HiPlus /> Nueva Categoría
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
                                    <th>ID</th>
                                    <th>Nombre</th>
                                    <th>Descripción</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {categorias.map(cat => (
                                    <tr key={cat.id}>
                                        <td>#{cat.id}</td>
                                        <td className="font-weight-bold">{cat.nombre}</td>
                                        <td>{cat.descripcion}</td>
                                        <td>
                                            <div className="action-buttons">
                                                <button
                                                    className="btn-icon btn-edit"
                                                    onClick={() => openModal(cat)}
                                                    title="Editar"
                                                >
                                                    <FaEdit />
                                                </button>
                                                <button
                                                    className="btn-icon btn-delete"
                                                    onClick={() => handleDelete(cat.id)}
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
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>{editingId ? 'Editar Categoría' : 'Nueva Categoría'}</h2>
                            <button className="btn-close" onClick={closeModal}>
                                <HiXMark />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label>Nombre</label>
                                    <input
                                        type="text"
                                        value={formData.nombre}
                                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Descripción</label>
                                    <textarea
                                        value={formData.descripcion}
                                        onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                                        rows="3"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>URL de Imagen (Opcional)</label>
                                    <input
                                        type="text"
                                        value={formData.imagen}
                                        onChange={(e) => setFormData({ ...formData, imagen: e.target.value })}
                                        placeholder="https://..."
                                    />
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

export default AdminCategorias;
