import React from 'react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: "Meteor Scape",
            description: "Juego web interactivo con temática espacial desarrollado con Three.js y React. Incluye física de partículas y efectos visuales avanzados.",
            technologies: ["React", "JavaScript"],
            github: "https://github.com/D3v4D4v3/Meteor-Scape",
            demo: "https://d3v4d4v3.github.io/Meteor-Scape",
            featured: true
        },
        {
            title: "Formulario CRUD",
            description: "Sistema completo de Create, Read, Update, Delete con validaciones en tiempo real y interfaz intuitiva. Conexión con API REST.",
            technologies: ["React", "Node.js", "MongoDB"],
            github: "https://github.com/D3v4D4v3/Formulario-CRUD",
            demo: "https://d3v4d4v3.github.io/Formulario-CRUD",
            featured: true
        },
        {
            title: "Tic Tac Toe",
            description: "Clásico juego de tres en raya con inteligencia artificial, modo multijugador y estadísticas en tiempo real. Diseño responsive.",
            technologies: ["React", "JavaScript"],
            github: "https://github.com/D3v4D4v3/T3",
            demo: "https://d3v4d4v3.github.io/T3",
            featured: true
        },
        {
            title: "E-commerce Accesible",
            description: "Plataforma de comercio electrónico diseñada específicamente para usuarios con discapacidades. Cumple con WCAG 2.1 AA.",
            technologies: ["React", "Node.js"],
            github: "https://github.com/D3v4D4v3/Ecommerce-Accesible",
            demo: "https://d3v4d4v3.github.io/Ecommerce-Accesible",
            featured: true
        },
        {
            title: "Red Social",
            description: "Aplicación de red social con funcionalidades de publicaciones, comentarios, likes y sistema de amigos. Chat en tiempo real.",
            technologies: ["React", "Firebase"],
            github: "https://github.com/D3v4D4v3/Animalbook",
            demo: "https://d3v4d4v3.github.io/Animalbook/",
            featured: true
        },
        {
            title: "Cheat Sheet",
            description: "Colección interactiva de referencias rápidas para lenguajes de programación. Búsqueda en tiempo real y favoritos.",
            technologies: ["React", "Markdown"],
            github: "https://github.com/D3v4D4v3/Glosario",
            demo: "https://d3v4d4v3.github.io/Glosario",
            featured: true
        },
        {
            title: "Animación CSS",
            description: "Galeria de animaciones y efectos CSS puros. Incluye keyframes, transforms y transitions con ejemplos interactivos.",
            technologies: ["HTML5", "CSS3", "JavaScript"],
            github: "https://github.com/D3v4D4v3/Animacion-CSS",
            demo: "https://d3v4d4v3.github.io/Animacion-CSS",
            featured: true
        },
        {
            title: "Formulario de Registro",
            description: "Sistema de autenticación y registro con validaciones avanzadas, verificación por email y recuperación de contraseña.",
            technologies: ["React", "Firebase"],
            github: "https://github.com/D3v4D4v3/Formulario-de-registro",
            demo: "https://d3v4d4v3.github.io/Formulario-de-registro",
            featured: true
        }
    ];

    return (
        <section id="projects" className="projects">
            <div className="container">
                <h2 className="section-title">
                    <span className="section-number neon-text-green">03.</span>
                    Proyectos Destacados
                </h2>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div key={index} className={`project-card ${project.featured ? 'featured' : ''}`}>
                            <div className="project-header">
                                <div className="project-links">
                                    <a
                                        href={project.github}
                                        className="project-link"
                                        aria-label="GitHub"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                    </a>
                                    <a
                                        href={project.demo}
                                        className="project-link"
                                        aria-label="Demo"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {/* Icono de play (flecha hacia la derecha) */}
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </a>
                                </div>
                                <h3 className="project-title neon-text-purple">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                            </div>

                            <div className="project-technologies">
                                {project.technologies.map((tech, techIndex) => (
                                    <span key={techIndex} className="technology-tag">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="projects-note">
                    <p className="neon-text-green">
                         <strong>Nota:</strong> No olvides echarles un vistazo.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Projects;