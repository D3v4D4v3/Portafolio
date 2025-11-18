import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="container">
                <p className="hero-greeting neon-text-green">Hola, mi nombre es</p>
                <h1 className="hero-name">David Cervantes Malfavon.</h1>
                <h2 className="hero-title">Construyo cosas para la web.</h2>
                <p className="hero-description">
                    Soy un desarrollador especializado en crear experiencias digitales excepcionales.
                    Actualmente me enfoco en construir aplicaciones web accesibles y centradas en el usuario.
                </p>
                <a href="#projects" className="cta-button neon-border">
                    Ver mis proyectos
                </a>
            </div>
        </section>
    );
};

export default Hero;