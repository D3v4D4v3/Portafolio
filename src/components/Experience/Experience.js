import React, { useState } from 'react';
import './Experience.css';

const Experience = () => {
    const [activeTab, setActiveTab] = useState(0);

    const experiences = [
        {
            company: "Empresa Tecnológica",
            position: "Desarrollador Frontend Senior",
            period: "2022 - Presente",
            description: [
                "Lideré el desarrollo de aplicaciones web usando React y TypeScript",
                "Implementé arquitecturas escalables que mejoraron el rendimiento en un 40%",
                "Mentoré a desarrolladores junior y establecí mejores prácticas de código",
                "Colaboré con equipos de diseño para crear interfaces de usuario excepcionales"
            ]
        },
        {
            company: "Startup Innovadora",
            position: "Desarrollador Full Stack",
            period: "2020 - 2022",
            description: [
                "Desarrollé features end-to-end usando React, Node.js y MongoDB",
                "Optimicé el tiempo de carga de la aplicación reduciéndolo en un 60%",
                "Implementé sistemas de autenticación y autorización seguros",
                "Participé en decisiones técnicas y arquitectónicas del producto"
            ]
        },
        {
            company: "Agencia Digital",
            position: "Desarrollador Web Junior",
            period: "2019 - 2020",
            description: [
                "Creé sitios web responsivos usando HTML, CSS y JavaScript",
                "Implementé diseños de Figma con alta precisión y atención al detalle",
                "Trabajé con CMS como WordPress y Shopify",
                "Aprendí mejores prácticas de desarrollo y trabajo en equipo"
            ]
        }
    ];

    return (
        <section id="experience" className="experience">
            <div className="container">
                <h2 className="section-title">
                    <span className="section-number neon-text-green">02.</span>
                    Experiencia (Ficticia)
                </h2>

                <div className="experience-content">
                    <div className="tabs">
                        {experiences.map((exp, index) => (
                            <button
                                key={index}
                                className={`tab ${activeTab === index ? 'active' : ''}`}
                                onClick={() => setActiveTab(index)}
                            >
                                {exp.company}
                            </button>
                        ))}
                    </div>

                    <div className="experience-details">
                        <div className="experience-header">
                            <h3 className="position neon-text-purple">
                                {experiences[activeTab].position}
                            </h3>
                            <span className="company neon-text-green">
                                @ {experiences[activeTab].company}
                            </span>
                            <span className="period">{experiences[activeTab].period}</span>
                        </div>

                        <ul className="experience-description">
                            {experiences[activeTab].description.map((item, index) => (
                                <li key={index} className="description-item">
                                    <span className="bullet neon-text-green">▹</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;