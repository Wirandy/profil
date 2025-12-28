import React from 'react';

const Experience = () => {
    const experiences = [
        {
            id: 7,
            role: 'Design',
            company: 'Adapro Indonesia',
            year: 'Sep 2025',
            description: 'Developing property website (adaproindonesia.com).',
            type: 'work'
        },
        {
            id: 6,
            role: 'Vice Project Manager',
            company: 'Net Aware',
            year: 'Jun 2025 - Jul 2025',
            description: 'Coordinated with PM on socialization decisions.',
            type: 'work'
        },
        {
            id: 5,
            role: 'Developer',
            company: 'Sales & Purchasing System',
            year: 'Mar 2025 - May 2025',
            description: 'Java-based web system for sales, inventory, and transaction management.',
            type: 'project'
        },
        {
            id: 4,
            role: 'Fullstack Developer',
            company: 'Dynamic Web App',
            year: 'Feb 2025 - Mar 2025',
            description: 'Community note platform & web ticketing system using PHP, JS, CSS.',
            type: 'project'
        },
        {
            id: 2,
            role: 'Frontend',
            company: 'President University',
            year: '2025 - Dec 2025',
            description: 'Major in IT. Project: Atares (AI Skin Detect).',
            type: 'education'
        },
        {
            id: 3,
            role: 'Fullstack Developer',
            company: 'Movie Streaming Project',
            year: 'Nov 2024 - Dec 2024',
            description: 'Built mock-up movie streaming site with HTML/CSS. Focused on UI/UX.',
            type: 'project'
        },
        {
            id: 1,
            role: 'Robotics Team Lead',
            company: 'Firefighter Project',
            year: 'Jan 2024 - Present',
            description: 'Created Firefighter robot & component assembler.',
            type: 'project'
        }
    ];

    return (
        <section id="experience" style={styles.section}>
            <h2 style={styles.title}>QUEST BOARD: EXPERIENCE</h2>

            <div style={styles.timelineContainer}>
                <div style={styles.pathLine}></div>

                <div style={styles.timelineInner}>
                    {experiences.map((exp, index) => (
                        <div key={exp.id} style={styles.checkpoint}>
                            <div style={styles.nodeContainer}>
                                <div style={styles.nodeIcon}>
                                    {getIcon(exp.type)}
                                </div>
                            </div>

                            <div style={styles.infoBox}>
                                <div style={styles.arrow}></div>
                                <span style={styles.dateTag}>{exp.year}</span>
                                <h3 style={styles.role}>{exp.role}</h3>
                                <span style={styles.company}>@{exp.company}</span>
                                <p style={styles.desc}>{exp.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const styles = {
    section: {
        backgroundColor: '#1a1a2e', // Dark retro blue background
        padding: '80px 20px',
        minHeight: '100vh',
        fontFamily: '"VT323", monospace',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    title: {
        color: '#e94560', // Neon Red/Pink
        textShadow: '4px 4px #0f3460',
        marginBottom: '60px',
        textAlign: 'center',
        fontFamily: '"Press Start 2P", cursive',
        fontSize: '2rem',
        borderBottom: '4px dashed #e94560',
        paddingBottom: '20px',
    },
    timelineContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        maxWidth: '900px',
        width: '100%',
        padding: '20px 0',
    },
    // The main vertical line
    pathLine: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: '29px',
        width: '6px',
        background: '#16213e',
        borderLeft: '2px solid #0f3460',
        borderRight: '2px solid #0f3460',
        zIndex: 0,
    },
    timelineInner: {
        display: 'flex',
        flexDirection: 'column',
        gap: '40px',
        width: '100%',
    },
    checkpoint: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start', // Align smoothly
        position: 'relative',
        zIndex: 1,
        width: '100%',
    },
    nodeContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginRight: '30px',
        minWidth: '60px',
    },
    nodeIcon: {
        width: '50px',
        height: '50px',
        backgroundColor: '#0f3460',
        border: '4px solid #e94560',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontSize: '24px',
        zIndex: 2,
        boxShadow: '0 0 15px rgba(233, 69, 96, 0.6)',
    },
    infoBox: {
        background: '#16213e',
        border: '4px solid #0f3460',
        padding: '30px',
        flex: 1,
        color: '#fff',
        position: 'relative',
        borderRadius: '8px',
        boxShadow: '8px 8px 0 rgba(0,0,0,0.5)',
        transition: 'transform 0.2s',
        cursor: 'default',
        ':hover': {
            transform: 'translate(-2px, -2px)',
        }
    },
    dateTag: {
        display: 'inline-block',
        backgroundColor: '#e94560',
        color: '#fff',
        padding: '5px 10px',
        fontFamily: '"Press Start 2P", cursive',
        fontSize: '0.6rem',
        borderRadius: '4px',
        marginBottom: '15px',
        boxShadow: '3px 3px 0 #000',
    },
    role: {
        fontSize: '1.8rem',
        marginBottom: '10px',
        color: '#fff',
        textShadow: '2px 2px #000',
    },
    company: {
        color: '#4db5ff', // Light Blue
        marginBottom: '15px',
        fontSize: '1.2rem',
        fontWeight: 'bold',
        display: 'block',
    },
    desc: {
        fontSize: '1.3rem',
        lineHeight: '1.6',
        color: '#ccc',
    },
    arrow: {
        position: 'absolute',
        left: '-14px',
        top: '20px',
        width: '0',
        height: '0',
        borderTop: '10px solid transparent',
        borderBottom: '10px solid transparent',
        borderRight: '14px solid #0f3460',
    }
};

const getIcon = (type) => {
    switch (type) {
        case 'work': return '💼';
        case 'education': return '💻';
        case 'project': return '💻';
        default: return '🚩';
    }
};

export default Experience;
