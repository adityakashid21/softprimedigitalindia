import React from 'react';
import { motion } from 'framer-motion';
import './Button.css';

const Button = ({ children, variant = 'primary', onClick, className = '', ...props }) => {
  // Map variant prop to CSS class
  const variantClass = `btn-${variant}`;

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={`btn ${variantClass} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
