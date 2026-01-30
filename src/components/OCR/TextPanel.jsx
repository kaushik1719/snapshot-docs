import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineDocumentDownload, HiOutlineRefresh, HiOutlineClipboardCopy } from 'react-icons/hi';
import Loader from '../UI/Loader';
import './TextPanel.css';

const TextPanel = ({ text, setText, loading, progress, onExport, onReset }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="text-panel glass">
      <div className="panel-header">
        <h3>Extracted Content</h3>
        <div className="status-indicator">
          <div className={`dot ${loading ? 'pulse' : 'active'}`} />
          {loading ? `Processing ${progress}%` : 'Ready'}
        </div>
      </div>

      <div className="content-area">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              key="loader"
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="loader-wrapper"
            >
              <Loader progress={progress} />
            </motion.div>
          ) : (
            <motion.textarea
              key="text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Captured text will appear here for editing..."
              className="text-editor"
            />
          )}
        </AnimatePresence>
      </div>

      <div className="panel-actions">
        <button className="action-btn secondary" onClick={onReset} title="New Scan">
          <HiOutlineRefresh size={20} />
          <span>Reset</span>
        </button>
        <button className="action-btn secondary" onClick={copyToClipboard} title="Copy Text">
          <HiOutlineClipboardCopy size={20} />
        </button>
        <button className="action-btn primary" onClick={onExport} disabled={!text}>
          <HiOutlineDocumentDownload size={20} />
          <span>Export PDF</span>
        </button>
      </div>
    </div>
  );
};

export default TextPanel;