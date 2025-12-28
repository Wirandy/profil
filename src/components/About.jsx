import React from 'react';

const About = () => {
    // Categorized skills for better organization
    const skillCategories = {
        "FRONTEND": ['HTML5', 'CSS3', 'JavaScript', 'React JS', 'Next.js', 'Vite'],
        "BACKEND": ['Node.js', 'PHP', 'Laravel', 'MySQL', 'n8n'],
        "MOBILE": ['Flutter', 'Java XML'],
        "LANGUAGES": ['Python', 'C++', 'Jupyter', 'Colab'],
        "TOOLS": ['Git', 'Figma', 'Canva', 'Eclipse']
    };

    return (
        <section id="about" style={styles.section}>
            <div className="nes-container is-dark" style={styles.container}>
                <h2 style={styles.title}>CHARACTER STATS</h2>

                <div style={styles.profileData}>
                    <div style={styles.avatarBox}>
                        <div style={styles.avatarFrame}>
                            <div style={styles.avatarPlaceholder}>👾</div>
                        </div>
                        <p style={styles.lvlText}>LVL. 25</p>
                        <div style={styles.classBadge}>CLASS: DEVELOPER</div>
                    </div>

                    <div style={styles.bioBox}>
                        <div style={styles.dialogBox}>
                            <p style={styles.bioText}>
                                "AI Healthcare Student skilled in Web & Mobile Development.
                                Currently on a quest to build amazing digital experiences."
                            </p>
                        </div>

                        <div style={styles.inventoryContainer}>
                            <h3 style={styles.inventoryTitle}>SKILL INVENTORY</h3>

                            {Object.entries(skillCategories).map(([category, items]) => (
                                <div key={category} style={styles.categoryGroup}>
                                    <h4 style={styles.categoryTitle}>[{category}]</h4>
                                    <div style={styles.skillsGrid}>
                                        {items.map((skill, index) => (
                                            <div key={index} style={styles.skillBadge}>
                                                <span style={styles.bullet}>{'>'}</span> {skill}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const styles = {
    section: {
        backgroundColor: '#202020',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px 20px',
    },
    container: {
        maxWidth: '900px',
        width: '100%',
        backgroundColor: '#000',
        color: '#fff',
        border: '4px solid #fff',
        padding: '30px',
        boxShadow: '10px 10px 0 rgba(0,0,0,0.5)',
        fontFamily: '"Press Start 2P", cursive',
        position: 'relative',
    },
    title: {
        textAlign: 'center',
        color: '#FFD800',
        marginBottom: '40px',
        fontSize: '1.8rem',
        textShadow: '4px 4px #E70012',
        borderBottom: '4px solid #fff',
        paddingBottom: '20px',
    },
    profileData: {
        display: 'flex',
        gap: '50px',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
    },
    avatarBox: {
        textAlign: 'center',
        flex: '0 0 200px',
    },
    avatarFrame: {
        border: '4px solid #fff',
        padding: '10px',
        background: '#222',
        boxShadow: '4px 4px 0 #000',
        marginBottom: '15px',
    },
    avatarPlaceholder: {
        width: '100%',
        height: '150px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '80px',
        background: '#5C94FC',
    },
    lvlText: {
        fontSize: '1.2rem',
        marginTop: '10px',
        color: '#FFD800',
    },
    classBadge: {
        background: '#E70012',
        color: '#fff',
        padding: '5px 10px',
        fontSize: '0.7rem',
        marginTop: '10px',
        border: '2px solid #fff',
    },
    bioBox: {
        flex: 1,
        minWidth: '300px',
    },
    dialogBox: {
        border: '2px solid #fff',
        padding: '20px',
        background: '#333',
        marginBottom: '30px',
        boxShadow: '4px 4px 0 #000',
        position: 'relative',
    },
    bioText: {
        lineHeight: '1.6',
        fontFamily: '"VT323", monospace',
        fontSize: '1.4rem',
        margin: 0,
    },
    inventoryContainer: {
        background: '#1a1a1a',
        border: '2px solid #555',
        padding: '20px',
    },
    inventoryTitle: {
        fontSize: '1rem',
        color: '#00ff00',
        marginBottom: '20px',
        textTransform: 'uppercase',
        borderBottom: '2px dashed #00ff00',
        paddingBottom: '10px',
        display: 'inline-block',
    },
    categoryGroup: {
        marginBottom: '20px',
    },
    categoryTitle: {
        fontSize: '0.8rem',
        color: '#5C94FC',
        marginBottom: '10px',
    },
    skillsGrid: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
    },
    skillBadge: {
        backgroundColor: '#000',
        color: '#fff',
        padding: '6px 10px',
        border: '1px solid #fff',
        fontSize: '0.7rem',
        fontFamily: '"Press Start 2P", cursive',
        boxShadow: '2px 2px 0 #444',
        display: 'flex',
        alignItems: 'center',
        transition: 'transform 0.1s',
    },
    bullet: {
        color: '#FFD800',
        marginRight: '5px',
        animation: 'blink 1s infinite',
    }
};

export default About;
