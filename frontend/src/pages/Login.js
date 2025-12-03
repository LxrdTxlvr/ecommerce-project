import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      toast.success('¡Bienvenido de nuevo!');
      const redirect = new URLSearchParams(location.search).get('redirect');
      navigate(redirect ? `/${redirect}` : '/');
    } else {
      toast.error('Credenciales inválidas');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1 className="auth-logo">Marmazon</h1>

        <div className="auth-card">
          <h1>Iniciar Sesión</h1>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Correo electrónico</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoFocus
              />
            </div>

            <div className="form-group">
              <div className="label-row">
                <label>Contraseña</label>
                <Link to="/forgot-password" className="forgot-link">
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              Continuar
            </button>
          </form>

          <div className="auth-divider">
            <span>¿Eres nuevo en Marmazon?</span>
          </div>

          <Link to="/register" className="btn btn-secondary btn-block create-account-btn">
            Crea tu cuenta de Marmazon
          </Link>
        </div>

        <div className="auth-footer">
          <div className="footer-links">
            <Link to="/">Condiciones de uso</Link>
            <Link to="/">Aviso de privacidad</Link>
            <Link to="/">Ayuda</Link>
          </div>
          <p>© 2025-{new Date().getFullYear()}, Marmazon.com, Inc. y afiliados</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
