import React from 'react';
import './About.css';
import myPhoto from '../assets/yo.png';

const About = () => {
    const skills = [
        'JavaScript (ES6+)',
        'React',
        'Node.js',
        'TypeScript',
        'HTML & CSS',
        'Python',
        'Git & GitHub',
        'Figma'
    ];

    return (
        <section id="about" className="about">
            <div className="container">
                <div className="about-content">
                    <div className="about-text">
                        <h2 className="section-title">
                            <span className="section-number neon-text-green">01.</span>
                            Sobre Mí
                        </h2>
                        <div className="about-description">
                            <p>
                                Hola! Mi nombre es David Cervantes Malfavon y disfruto crear cosas que viven en internet.
                                Mi interés en el desarrollo web comenzó en 2019 cuando decidí crear mi primer
                                sitio web — ¡resultó ser más divertido de lo que imaginaba!
                            </p>
                            <p>
                                Rápidamente, lo que comenzó como un simple interés se convirtió en una pasión
                                por crear experiencias digitales únicas y funcionales. Hoy en día, tengo el
                                privilegio de estudiar mi carrera como desarrollador de Software.
                            </p>
                            <p>
                                Mi enfoque principal es el desarrollo frontend con React, pero también disfruto
                                trabajar en el backend y explorar nuevas tecnologías que me permitan crear
                                mejores productos.
                            </p>
                        </div>
                        <div className="skills-section">
                            <h3 className="skills-title neon-text-purple">Tecnologías que uso:</h3>
                            <div className="skills-grid">
                                {skills.map((skill, index) => (
                                    <div key={index} className="skill-item">
                                        <span className="skill-bullet neon-text-green">▹</span>
                                        {skill}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="about-image">
                        <div className="image-wrapper neon-border">
                            <img
                                src={myPhoto}
                                alt="David Cervantes Malfavon"
                                className='profile-image'
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;