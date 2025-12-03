import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { HiUserCircle, HiPencilSquare, HiArrowRightOnRectangle } from 'react-icons/hi2';
import './Perfil.css';

const Perfil = () => {
    const { user, logout } = useAuth();
    const [formData, setFormData] = useState({
        nombre: user?.nombre || '',
        email: user?.email || '',
        telefono: user?.telefono || '',
        direccion: user?.direccion || ''
    });
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Mock API call - in real app use userService.update(formData)
            // For now we just simulate success
            await new Promise(resolve => setTimeout(resolve, 1000));

            toast.success('Perfil actualizado correctamente');
            setIsEditing(false);
        } catch (error) {
            console.error('Error:', error);
            toast.error('Error al actualizar perfil');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="perfil-page container">
            <div className="perfil-header">
                <h1>Mi Cuenta</h1>
                <p>Administra tu información personal y preferencias</p>
            </div>

            <div className="perfil-layout">
                <div className="perfil-sidebar">
                    <div className="user-card">
                        <div className="user-avatar">
                            <HiUserCircle />
                        </div>
                        <h3>{user?.nombre}</h3>
                        <p>{user?.email}</p>
                        <span className="role-badge">{user?.rol}</span>
                    </div>

                    <nav className="perfil-nav">
                        <button className="nav-item active">Información Personal</button>
                        <button className="nav-item">Seguridad</button>
                        <button className="nav-item">Preferencias</button>
                        <button className="nav-item text-danger" onClick={logout}>
                            <HiArrowRightOnRectangle /> Cerrar Sesión
                        </button>
                    </nav>
                </div>

                <div className="perfil-content">
                    <div className="content-card">
                        <div className="card-header">
                            <h2>Información Personal</h2>
                            {!isEditing && (
                                <button
                                    className="btn-edit"
                                    onClick={() => setIsEditing(true)}
                                >
                                    <HiPencilSquare /> Editar
                                </button>
                            )}
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Nombre Completo</label>
                                    <input
                                        type="text"
                                        name="nombre"
                                        value={formData.nombre}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Correo Electrónico</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        disabled={true} // Email usually not editable directly
                                        className="input-disabled"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Teléfono</label>
                                    <input
                                        type="tel"
                                        name="telefono"
                                        value={formData.telefono}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        placeholder="Agrega un número de teléfono"
                                    />
                                </div>

                                <div className="form-group full-width">
                                    <label>Dirección de Envío Predeterminada</label>
                                    <textarea
                                        name="direccion"
                                        value={formData.direccion}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        rows="3"
                                        placeholder="Agrega una dirección"
                                    />
                                </div>
                            </div>

                            {isEditing && (
                                <div className="form-actions">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => setIsEditing(false)}
                                        disabled={loading}
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={loading}
                                    >
                                        {loading ? 'Guardando...' : 'Guardar Cambios'}
                                    </button>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Perfil;
