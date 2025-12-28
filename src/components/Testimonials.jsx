import React from 'react';

const Testimonials = () => {
    const reviews = [
        {
            id: 1,
            name: 'Client A',
            text: 'The best developer in the Mushroom Kingdom! Delivered on time.',
            avatar: '👻'
        },
        {
            id: 2,
            name: 'Manager B',
            text: 'Highly recommended. A true 1-Up for our team.',
            avatar: '🐢'
        }
    ];

    return (
        <section id="testimonials" style={styles.section}>
            <h2 style={styles.title}>NPC CHATTER</h2>

            <div style={styles.grid}>
                {reviews.map((review) => (
                    <div key={review.id} style={styles.card}>
                        <div style={styles.avatarContainer}>
                            <div style={styles.avatar}>{review.avatar}</div>
                            <span style={styles.name}>{review.name}</span>
                        </div>

                        <div style={styles.bubble}>
                            <p>"{review.text}"</p>
                            <div style={styles.bubbleTail}></div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

const styles = {
    section: {
        backgroundColor: '#000',
        padding: '60px 20px',
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        color: '#fff',
        marginBottom: '40px',
        fontFamily: '"Press Start 2P", cursive',
    },
    grid: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '40px',
        justifyContent: 'center',
        maxWidth: '1000px',
    },
    card: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '300px',
    },
    avatarContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '20px',
    },
    avatar: {
        width: '60px',
        height: '60px',
        background: '#fff',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '30px',
        border: '4px solid #fff',
        marginBottom: '10px',
    },
    name: {
        color: '#FFD800',
        fontFamily: '"Press Start 2P", cursive',
        fontSize: '0.8rem',
    },
    bubble: {
        background: '#fff',
        border: '4px solid #fff',
        borderRadius: '8px',
        padding: '20px',
        position: 'relative',
        fontFamily: '"VT323", monospace',
        fontSize: '1.2rem',
        width: '100%',
        textAlign: 'center',
    },
    bubbleTail: {
        position: 'absolute',
        top: '-20px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '0',
        height: '0',
        borderLeft: '10px solid transparent',
        borderRight: '10px solid transparent',
        borderBottom: '20px solid #fff',
    }
};

export default Testimonials;
