import React, { useState, useEffect } from 'react';

const Hero = () => {
    const [showPressStart, setShowPressStart] = useState(true);

    // Blinking effect for "PRESS START"
    useEffect(() => {
        const interval = setInterval(() => {
            setShowPressStart((prev) => !prev);
        }, 800);
        return () => clearInterval(interval);
    }, []);

    const handleStart = () => {
        // Scroll to next section
        const aboutSection = document.getElementById('about');
        if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" style={styles.heroContainer}>
            <div style={styles.sky}>
                {/* Clouds */}
                <div style={{ ...styles.cloud, top: '20%', left: '10%' }}></div>
                <div style={{ ...styles.cloud, top: '15%', left: '60%' }}></div>
                <div style={{ ...styles.cloud, top: '35%', left: '80%' }}></div>
            </div>

            <div style={styles.content}>
                <h1 style={styles.title}>IT'S ME, WIRANDY!</h1>

                <div style={styles.avatarPlaceholder}>
                    {/* Simple CSS Pixel Avatar Placeholder */}
                    <div style={styles.pixelHead}></div>
                    <div style={styles.pixelBody}></div>
                </div>

                <button
                    onClick={handleStart}
                    style={{
                        ...styles.startButton,
                        opacity: showPressStart ? 1 : 0
                    }}
                >
                    PRESS START TO HIRE
                </button>
            </div>

            <div style={styles.ground}>
                {/* Ground Bricks Pattern */}
                {Array.from({ length: 40 }).map((_, i) => (
                    <div key={i} style={styles.brick}></div>
                ))}
            </div>
        </section>
    );
};

const styles = {
    heroContainer: {
        width: '100vw',
        height: '100vh',
        backgroundColor: '#5C94FC', // Sky Blue
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    sky: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
    },
    cloud: {
        position: 'absolute',
        width: '60px',
        height: '24px',
        background: '#fff',
        borderRadius: '12px',
        boxShadow: '4px 4px 0 rgba(0,0,0,0.1)',
    },
    content: {
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        position: 'relative',
    },
    title: {
        fontSize: '3rem',
        color: '#fff',
        textShadow: '4px 4px #000',
        marginBottom: '2rem',
        fontFamily: '"Press Start 2P", cursive',
    },
    avatarPlaceholder: {
        width: '100px',
        height: '100px',
        position: 'relative',
        marginBottom: '2rem',
    },
    pixelHead: {
        width: '60px',
        height: '60px',
        background: '#ffcc99',
        margin: '0 auto',
        boxShadow: '4px 0 0 #000, -4px 0 0 #000, 0 -4px 0 #000, 0 4px 0 #000',
    },
    pixelBody: {
        width: '50px',
        height: '40px',
        background: '#E70012', // Red shirt
        margin: '0 auto',
        marginTop: '-5px',
        boxShadow: '4px 0 0 #000, -4px 0 0 #000, 0 4px 0 #000, 0 4px 0 #000',
    },
    startButton: {
        background: 'none',
        border: 'none',
        color: '#fff',
        fontSize: '1.5rem',
        fontFamily: '"Press Start 2P", cursive',
        cursor: 'pointer',
        textShadow: '2px 2px #000',
        marginTop: '20px',
    },
    ground: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '64px',
        backgroundImage: `
      linear-gradient(335deg, #C84C0C 23px, transparent 23px),
      linear-gradient(155deg, #C84C0C 23px, transparent 23px),
      linear-gradient(335deg, #C84C0C 23px, transparent 23px),
      linear-gradient(155deg, #C84C0C 23px, transparent 23px)
    `,
        backgroundColor: '#C84C0C',
        display: 'flex',
        flexWrap: 'wrap',
        borderTop: '4px solid #000',
    },
    brick: {
        width: '32px',
        height: '32px',
        border: '2px solid #000',
        boxSizing: 'border-box',
        background: '#C84C0C',
        boxShadow: 'inset 2px 2px 0 rgba(255,255,255,0.2), inset -2px -2px 0 rgba(0,0,0,0.2)',
    }
};

export default Hero;
