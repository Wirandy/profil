import React, { useState, useEffect } from 'react';

const HUD = ({ score = 15, coins = 5 }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour12: false });
  };

  return (
    <nav style={styles.hudContainer}>
      <div style={styles.brand}>
        WIRANDY SITINJAK
      </div>
 
      <div style={styles.stats}>
        <div style={styles.statItem}>
          <span style={styles.label}>SCORE</span>
          <span style={styles.value}>{score.toString().padStart(6, '0')}</span>
        </div>

        <div style={styles.statItem}>
          <span style={styles.label}>COINS</span>
          <span style={styles.value}>x {coins.toString().padStart(2, '0')}</span>
        </div>

        <div style={styles.statItem}>
          <span style={styles.label}>TIME</span>
          <span style={styles.value}>{formatTime(time)}</span>
        </div>

        <div style={styles.statItem}>
          <span style={styles.label}>WORLD</span>
          <span style={styles.value}>1-1</span>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  hudContainer: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '60px',
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    color: '#fff',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 20px',
    zIndex: 1000,
    fontFamily: '"Press Start 2P", cursive',
    fontSize: '12px',
    borderBottom: '4px solid #fff',
  },
  brand: {
    fontSize: '14px',
    color: '#FFD800', // Coin gold
    textShadow: '2px 2px #000',
  },
  stats: {
    display: 'flex',
    gap: '20px',
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  label: {
    color: '#E70012', // Mario Red
    fontSize: '10px',
    marginBottom: '4px',
  },
  value: {
    color: '#fff',
  }
};

export default HUD;
