import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <nav className="nav container">
                <div className="nav-logo">
                    <a href="#home" className="neon-text-purple">Mi portafolio</a>
                </div>

                <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
                    <li><a href="#about" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Sobre mí</a></li>
                    <li><a href="#studies" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Estudios</a></li>
                    <li><a href="#experience" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Experiencia</a></li>
                    <li><a href="#projects" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Proyectos</a></li>
                    <li><a href="#contact" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Contacto</a></li>
                </ul>

                <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </nav>
        </header>
    );
};

export default Header;