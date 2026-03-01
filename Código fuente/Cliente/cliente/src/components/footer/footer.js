import React from 'react';
import './footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="row">
                    <div className="col-md-4">
                        <h4>Contacto</h4>
                        <ul className="list-unstyled">
                            <li><a href="tel:+123456789">Teléfono: +123 456 789</a></li>
                            <li><a href="mailto:info@petpals.com">Correo Electrónico: info@petpals.com</a></li>
                        </ul>
                    </div>
                    <div className="col-md-4">
                        <h4>Redes Sociales</h4>
                        <ul className="list-inline social-icons">
                            <li><a href="/"><i className="fa-brands fa-facebook-f"></i></a></li>
                            <li><a href="/"><i className="fa-brands fa-x-twitter"></i></a></li>
                            <li><a href="/s"><i className="fa-brands fa-instagram"></i></a></li>
                        </ul>
                    </div>
                    <div className="col-md-4">
                        <h4>Enlaces Útiles</h4>
                        <ul className="list-unstyled">
                            <li><a href="/">Política de Privacidad</a></li>
                            <li><a href="/">Términos y Condiciones</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
