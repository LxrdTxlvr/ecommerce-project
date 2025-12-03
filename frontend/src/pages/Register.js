import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Las contraseñas no coinciden');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    const success = await register(formData);
    if (success) {
      toast.success('Cuenta creada exitosamente');
      navigate('/');
    } else {
      toast.error('Error al registrar usuario');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1 className="auth-logo">Marmazon</h1>

        <div className="auth-card">
          <h1>Crear cuenta</h1>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Tu nombre</label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                placeholder="Nombre y apellido"
              />
            </div>

            <div className="form-group">
              <label>Correo electrónico</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Contraseña</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Al menos 6 caracteres"
              />
              <div className="info-text">
                La contraseña debe tener al menos 6 caracteres.
              </div>
            </div>

            <div className="form-group">
              <label>Vuelve a escribir la contraseña</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              Continuar
            </button>
          </form>

          <div className="auth-divider">
            <span>¿Ya tienes una cuenta? <Link to="/login" className="link-text">Iniciar sesión</Link></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
