import React from 'react';
import './Studies.css';

const Studies = () => {
    const studies = [
        {
            institution: "Universidad Autonoma de Campeche",
            degree: "Ingeniería en Software",
            period: "2023",
            description: "Especialización en desarrollo web y arquitectura de software. Proyecto de grado: Sistema de gestión empresarial con React y Node.js.",
            courses: ["Algoritmos", "Bases de Datos", "Arquitectura Software", "Seguridad Informática"],
            status: "En progreso"
        },
        {
            institution: "Platzi",
            degree: "Desarrollo Frontend con React",
            period: "2022",
            description: "Curso intensivo de React, hooks, estado global y mejores prácticas. Proyectos: E-commerce, Dashboard admin, App de tareas.",
            courses: ["React Hooks", "Context API", "Redux", "Testing", "Performance"],
            status: "Certificado"
        },
        {
            institution: "FreeCodeCamp",
            degree: "JavaScript Algorithms & Data Structures",
            period: "2021",
            description: "Certificación en algoritmos y estructuras de datos. Resolución de problemas complejos y optimización de código.",
            courses: ["ES6+", "Algoritmos", "Estructuras Datos", "Programación Funcional"],
            status: "Certificado"
        },
        {
            institution: "Coursera",
            degree: "Google UX Design Professional Certificate",
            period: "2023",
            description: "Fundamentos de diseño UX/UI, investigación de usuarios, prototipado y testing. Diseño centrado en el usuario.",
            courses: ["Figma", "Design Thinking", "User Research", "Prototyping"],
            status: "Completado"
        }
    ];

    return (
        <section id="studies" className="studies">
            <div className="container">
                <h2 className="section-title">
                    <span className="section-number neon-text-green">02.</span>
                    Estudios & Certificaciones
                </h2>

                <div className="studies-timeline">
                    {studies.map((study, index) => (
                        <div key={index} className="study-item">
                            <div className="study-header">
                                <h3 className="study-degree neon-text-purple">
                                    {study.degree}
                                </h3>
                                <span className="study-institution neon-text-green">
                                    {study.institution}
                                </span>
                                <span className="study-period">{study.period}</span>
                                <span className={`study-status ${study.status.toLowerCase().replace(' ', '-')}`}>
                                    {study.status}
                                </span>
                            </div>

                            <p className="study-description">
                                {study.description}
                            </p>

                            <div className="study-courses">
                                <h4 className="courses-title">Cursos destacados:</h4>
                                <div className="courses-list">
                                    {study.courses.map((course, courseIndex) => (
                                        <span key={courseIndex} className="course-tag">
                                            {course}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Studies;