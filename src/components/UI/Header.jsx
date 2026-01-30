import React from 'react';
import { motion } from 'framer-motion';
import { HiShieldCheck } from 'react-icons/hi';
import './Header.css';

const Header = () => (
  <header className="main-header">
    <div className="logo-section">
      <div className="logo-icon">S</div>
      <h1>Snapshot<span>Docs</span></h1>
    </div>
    
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="privacy-pill"
    >
      <HiShieldCheck className="shield-icon" />
      <span>100% Offline & Private</span>
    </motion.div>
  </header>
);

export default Header;