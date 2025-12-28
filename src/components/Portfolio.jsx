import React, { useState } from 'react';

const Portfolio = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    const projects = [
        {
            id: 1,
            title: 'Web Dev',
            description: 'Full-stack e-commerce solution using MERN stack.',
            stack: ['React', 'Node', 'MongoDB'],
            color: '#00AA00', // Pipe Green
        },
        {
            id: 2,
            title: 'Design',
            description: 'UI/UX case study for a fintech startup.',
            stack: ['Figma', 'Adobe XD'],
            color: '#00AA00',
        },
        {
            id: 3,
            title: 'AI Healthcare',
            description: 'Machine Learning model for disease prediction.',
            stack: ['Python', 'TensorFlow', 'Jupyter'],
            color: '#00AA00',
        },
        {
            id: 4,
            title: 'Mobile App',
            description: 'Cross-platform fitness tracking app.',
            stack: ['Flutter', 'Firebase'],
            color: '#00AA00',
        },
    ];

    return (
        <section id="portfolio" style={styles.portfolioSection}>
            <h2 style={styles.header}>WARP ZONES (PROJECTS)</h2>

            <div style={styles.groundLine}></div>

            <div style={styles.pipeContainer}>
                {projects.map((project) => (
                    <div key={project.id} style={styles.pipeWrapper}>
                        <div
                            style={styles.pipeLabel}
                            onClick={() => setSelectedProject(project)}
                        >
                            {project.title}
                        </div>

                        {/* Pipe Top */}
                        <div
                            style={styles.pipeTop}
                            onClick={() => setSelectedProject(project)}
                        ></div>

                        {/* Pipe Body */}
                        <div
                            style={{
                                ...styles.pipeBody,
                                height: [100, 150, 120][project.id - 1] // Varied heights
                            }}
                            onClick={() => setSelectedProject(project)}
                        ></div>
                    </div>
                ))}
            </div>

            {/* Project Modal */}
            {selectedProject && (
                <div style={styles.modalOverlay}>
                    <div style={styles.modalContent}>
                        <div style={styles.modalHeader}>
                            <span>WORLD {selectedProject.id}-1</span>
                            <button
                                onClick={() => setSelectedProject(null)}
                                style={styles.closeBtn}
                            >
                                ×
                            </button>
                        </div>

                        <div style={styles.modalBody}>
                            <div style={styles.thumbnailPlaceholder}>
                                SCREENSHOT
                            </div>

                            <h3 style={{ color: '#FFD800', marginTop: '20px' }}>{selectedProject.title}</h3>
                            <p style={{ fontFamily: '"VT323", monospace', fontSize: '1.4rem' }}>{selectedProject.description}</p>

                            <div style={styles.weaponBox}>
                                <p style={{ fontSize: '0.8rem', color: '#E70012' }}>WEAPONS USED:</p>
                                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                    {selectedProject.stack.map(tech => (
                                        <span key={tech} style={styles.techBadge}>{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

const styles = {
    portfolioSection: {
        backgroundColor: '#9290FF', // Underground-ish blue or lighter sky? "Core Portfolio" -> User asked for Warp Zone
        // Actually user said "Concept: Warp Pipes". Usually outdoor or underground. I'll stick to a distinct color.
        backgroundColor: '#000', // Underground style based on "Underground Level" mention for modals, but Warp Zone usually black or blue.
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: '0', // Pipes sit on bottom
        position: 'relative',
        paddingTop: '60px',
    },
    header: {
        color: '#fff',
        marginBottom: 'auto',
        marginTop: '40px',
        textShadow: '4px 4px #000',
        textAlign: 'center',
    },
    pipeContainer: {
        display: 'flex',
        gap: '40px',
        alignItems: 'flex-end',
        marginBottom: '64px', // Height of ground
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    pipeWrapper: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        cursor: 'pointer',
        transition: 'transform 0.1s',
    },
    pipeLabel: {
        marginBottom: '10px',
        color: '#fff',
        backgroundColor: '#000',
        padding: '5px 10px',
        fontSize: '0.8rem',
        borderRadius: '4px',
        border: '2px solid #fff',
    },
    pipeTop: {
        width: '100px',
        height: '40px',
        background: 'linear-gradient(90deg, #00aa00 10%, #00cc00 40%, #008800 80%)',
        border: '4px solid #000',
        position: 'relative',
        zIndex: 2,
        boxShadow: 'inset 4px 4px rgba(255,255,255,0.3)',
    },
    pipeBody: {
        width: '90px',
        background: 'linear-gradient(90deg, #00aa00 10%, #00cc00 40%, #008800 80%)',
        borderLeft: '4px solid #000',
        borderRight: '4px solid #000',
        // borderBottom handled by ground usually
        position: 'relative',
        zIndex: 1,
    },
    groundLine: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: '64px',
        background: '#C84C0C',
        backgroundImage: `
      linear-gradient(335deg, #C84C0C 23px, transparent 23px),
      linear-gradient(155deg, #C84C0C 23px, transparent 23px),
      linear-gradient(335deg, #C84C0C 23px, transparent 23px),
      linear-gradient(155deg, #C84C0C 23px, transparent 23px)
    `,
        borderTop: '4px solid #000',
        zIndex: 10,
    },
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0,0,0,0.8)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2000,
    },
    modalContent: {
        width: '90%',
        maxWidth: '600px',
        background: '#0000AA', // Underground blue
        border: '4px solid #fff',
        color: '#fff',
        fontFamily: '"Press Start 2P", cursive',
        position: 'relative',
        boxShadow: '0 0 0 4000px rgba(0,0,0,0.5)', // Dim background
    },
    modalHeader: {
        background: '#000',
        padding: '10px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '4px solid #fff',
    },
    closeBtn: {
        background: 'none',
        border: 'none',
        color: '#fff',
        fontSize: '2rem',
        cursor: 'pointer',
    },
    modalBody: {
        padding: '20px',
    },
    thumbnailPlaceholder: {
        width: '100%',
        height: '200px',
        background: '#000',
        border: '4px solid #444',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#444',
    },
    weaponBox: {
        marginTop: '20px',
        border: '2px solid #fff',
        padding: '10px',
    },
    techBadge: {
        background: '#E70012',
        padding: '5px 8px',
        fontSize: '0.6rem',
        marginTop: '5px',
        display: 'inline-block',
    }
};

export default Portfolio;
