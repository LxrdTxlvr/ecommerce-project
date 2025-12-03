import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-top">
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="back-to-top">
                    Volver arriba
                </button>
            </div>

            <div className="footer-content container">
                <div className="footer-section">
                    <h3>Conócenos</h3>
                    <ul>
                        <li><Link to="/">Sobre Nosotros</Link></li>
                        <li><Link to="/">Carreras</Link></li>
                        <li><Link to="/">Prensa</Link></li>
                        <li><Link to="/">Inversores</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Gana Dinero con Nosotros</h3>
                    <ul>
                        <li><Link to="/">Vender productos</Link></li>
                        <li><Link to="/">Vender apps</Link></li>
                        <li><Link to="/">Afiliados</Link></li>
                        <li><Link to="/">Publicidad</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Métodos de Pago</h3>
                    <ul>
                        <li><Link to="/">Tarjetas de Crédito</Link></li>
                        <li><Link to="/">Tarjetas de Regalo</Link></li>
                        <li><Link to="/">Meses sin intereses</Link></li>
                        <li><Link to="/">Pago en efectivo</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Ayuda</h3>
                    <ul>
                        <li><Link to="/">Rastrear pedido</Link></li>
                        <li><Link to="/">Devoluciones</Link></li>
                        <li><Link to="/">Atención al cliente</Link></li>
                        <li><Link to="/">Seguridad</Link></li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <div className="social-links">
                        <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebook /></a>
                        <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter /></a>
                        <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
                        <a href="https://youtube.com" target="_blank" rel="noreferrer"><FaYoutube /></a>
                    </div>
                    <p>&copy; {new Date().getFullYear()} Marmazon. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
