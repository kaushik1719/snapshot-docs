import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCamera, HiOutlineDocumentText, HiOutlineShieldCheck } from 'react-icons/hi';
import './ActionDocs.css';

const ActionDocs = ({ onCapture, isProcessing }) => {
  return (
    <div className="actions-container glass">
      <div className="action-info">
        <HiOutlineShieldCheck className="secure-icon" />
        <div>
          <p className="action-title">Local Scan Mode</p>
          <p className="action-subtitle">Auto-edge detection active</p>
        </div>
      </div>

      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="main-capture-btn"
        onClick={onCapture}
        disabled={isProcessing}
      >
        {isProcessing ? (
          <div className="btn-loader" />
        ) : (
          <>
            <HiOutlineCamera size={24} />
            <span>Capture Document</span>
          </>
        )}
      </motion.button>

      <div className="feature-tags">
        <span className="tag">OCR</span>
        <span className="tag">PDF</span>
        <span className="tag">No-Cloud</span>
      </div>
    </div>
  );
};

export default ActionDocs;