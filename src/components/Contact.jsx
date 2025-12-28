
import React, { useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';

const Contact = () => {
    // NOTE TO USER:
    // 1. Go to https://formspree.io/
    // 2. Create a "New Form"
    // 3. Get your "Form ID" (it looks like 'xgnqraky' or similar)
    // 4. Paste it below inside useForm("YOUR_FORM_ID")
    const [state, handleSubmit] = useForm("xeejyrqb");

    if (state.succeeded) {
        return (
            <section id="contact" style={styles.section}>
                <div className="nes-container" style={styles.formContainer}>
                    <h2 style={{ ...styles.title, color: '#03AC13' }}>MISSION COMPLETE!</h2>
                    <p style={{ textAlign: 'center', fontFamily: '"VT323", monospace', fontSize: '1.2rem' }}>
                        Thanks for reaching out! <br />
                        Your message has been teleported to my inbox.
                    </p>
                    <button onClick={() => window.location.reload()} className="nes-btn" style={{ ...styles.button, margin: '20px auto', display: 'block' }}>
                        SEND ANOTHER
                    </button>
                </div>
            </section>
        );
    }

    return (
        <section id="contact" style={styles.section}>
            <div style={styles.castleBg}>
                {/* Simple Castle Silhouette */}
                <div style={styles.battlement}></div>
                <div style={{ ...styles.battlement, left: 'auto', right: '20px' }}></div>
            </div>

            <div className="nes-container" style={styles.formContainer}>
                <h2 style={styles.title}>BOSS BATTLE: CONTACT</h2>

                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.field}>
                        <label style={styles.label}>PLAYER NAME</label>
                        <input
                            id="name"
                            type="text"
                            name="name"
                            style={styles.input}
                            required
                        />
                        <ValidationError prefix="Name" field="name" errors={state.errors} />
                    </div>

                    <div style={styles.field}>
                        <label style={styles.label}>EMAIL ADDR</label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            style={styles.input}
                            required
                        />
                        <ValidationError prefix="Email" field="email" errors={state.errors} />
                    </div>

                    <div style={styles.field}>
                        <label style={styles.label}>MISSION DETAILS</label>
                        <textarea
                            id="message"
                            name="message"
                            style={styles.textarea}
                            rows="4"
                            required
                        ></textarea>
                        <ValidationError prefix="Message" field="message" errors={state.errors} />
                    </div>

                    <button type="submit" className="nes-btn" style={styles.button} disabled={state.submitting}>
                        {state.submitting ? 'SENDING...' : 'PRESS TO SEND'}
                    </button>
                </form>

                <div style={styles.footer}>
                    <p>THANKS MARIO!</p>
                    <div style={styles.socials}>
                        {/* Social Links */}
                        <a href="https://www.linkedin.com/in/wirandy-sitinjak-373379399/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                            <span style={styles.brickLink}>LINKEDIN</span>
                        </a>
                        <a href="https://github.com/Wirandy" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                            <span style={styles.brickLink}>GITHUB</span>
                        </a>
                        <a href="https://instagram.com/wirandys_" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                            <span style={styles.brickLink}>INSTA</span>
                        </a>
                        <a href="mailto:sitinjakwirandy@gmail.com" style={{ textDecoration: 'none' }}>
                            <span style={styles.brickLink}>EMAIL</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

const styles = {
    section: {
        backgroundColor: '#000',
        padding: '60px 20px',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
    },
    castleBg: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: '200px',
        background: 'linear-gradient(to top, #333 0%, #333 50%, transparent 50%)',
        zIndex: 0,
        backgroundSize: '40px 40px',
        opacity: 0.5,
    },
    battlement: {
        position: 'absolute',
        bottom: '100px',
        left: '20px',
        width: '100px',
        height: '100px',
        background: '#333',
    },
    formContainer: {
        position: 'relative',
        zIndex: 10,
        maxWidth: '500px',
        width: '100%',
        backgroundColor: '#fff',
    },
    title: {
        textAlign: 'center',
        marginBottom: '30px',
        color: '#E70012',
        fontSize: '20px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    field: {
        display: 'flex',
        flexDirection: 'column',
    },
    label: {
        fontFamily: '"Press Start 2P", cursive',
        fontSize: '0.7rem',
        marginBottom: '8px',
        color: '#000',
    },
    input: {
        border: '4px solid #000',
        padding: '10px',
        fontFamily: '"VT323", monospace',
        fontSize: '1.2rem',
        outline: 'none',
    },
    textarea: {
        border: '4px solid #000',
        padding: '10px',
        fontFamily: '"VT323", monospace',
        fontSize: '1.2rem',
        outline: 'none',
        resize: 'vertical',
    },
    button: {
        alignSelf: 'center',
        marginTop: '10px',
    },
    footer: {
        marginTop: '40px',
        textAlign: 'center',
        fontFamily: '"Press Start 2P", cursive',
        fontSize: '0.7rem',
    },
    socials: {
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        marginTop: '20px',
    },
    brickLink: {
        display: 'block',
        padding: '10px',
        background: '#C84C0C',
        color: '#fff',
        border: '2px solid #000',
        cursor: 'pointer',
        boxShadow: 'inset 2px 2px rgba(255,255,255,0.3)',
    }
};

export default Contact;
