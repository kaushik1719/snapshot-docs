import React from 'react';
import { motion } from 'framer-motion';

const Loader = ({ progress }) => {
  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '20px'
    }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        style={{
          width: '50px',
          height: '50px',
          border: '4px solid var(--glass)',
          borderTop: '4px solid var(--primary)',
          borderRadius: '50%'
        }}
      />
      <div style={{ textAlign: 'center' }}>
        <p style={{ margin: 0, fontWeight: 'bold' }}>AI is Reading...</p>
        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-dim)' }}>
          Local processing: {progress}%
        </p>
      </div>
    </div>
  );
};

export default Loader;