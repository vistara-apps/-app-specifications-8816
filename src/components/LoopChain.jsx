import React from 'react';
import { motion } from 'framer-motion';

const LoopChain = ({ 
  theme = 'default', 
  isComplete = false, 
  streak = 0, 
  size = 80,
  isBroken = false 
}) => {
  const getLoopColors = (theme) => {
    switch (theme) {
      case 'neon':
        return {
          stroke: 'url(#neonGradient)',
          glow: 'drop-shadow(0 0 8px #ff006e)',
        };
      case 'cosmic':
        return {
          stroke: 'url(#cosmicGradient)',
          glow: 'drop-shadow(0 0 8px #7209b7)',
        };
      case 'minimal':
        return {
          stroke: '#e5e5e5',
          glow: 'none',
        };
      default:
        return {
          stroke: 'url(#defaultGradient)',
          glow: 'drop-shadow(0 0 8px #3a86ff)',
        };
    }
  };

  const colors = getLoopColors(theme);
  const circumference = 2 * Math.PI * 30; // radius = 30

  return (
    <div className="relative flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          <linearGradient id="defaultGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3a86ff" />
            <stop offset="50%" stopColor="#06ffa5" />
            <stop offset="100%" stopColor="#3a86ff" />
          </linearGradient>
          <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff006e" />
            <stop offset="50%" stopColor="#8338ec" />
            <stop offset="100%" stopColor="#3a86ff" />
          </linearGradient>
          <linearGradient id="cosmicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7209b7" />
            <stop offset="50%" stopColor="#480ca8" />
            <stop offset="100%" stopColor="#560bad" />
          </linearGradient>
        </defs>
        
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r="30"
          fill="none"
          stroke="hsl(217, 33%, 25%)"
          strokeWidth="3"
          opacity="0.3"
        />
        
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r="30"
          fill="none"
          stroke={isBroken ? '#ef4444' : colors.stroke}
          strokeWidth="4"
          strokeLinecap="round"
          style={{
            filter: colors.glow,
            strokeDasharray: circumference,
            strokeDashoffset: isComplete ? 0 : circumference,
          }}
          initial={{ strokeDashoffset: circumference }}
          animate={{ 
            strokeDashoffset: isComplete ? 0 : circumference,
            stroke: isBroken ? '#ef4444' : colors.stroke,
          }}
          transition={{ 
            duration: 0.4, 
            ease: [0.22, 1, 0.36, 1],
          }}
        />
        
        {/* Crack effect for broken loops */}
        {isBroken && (
          <motion.path
            d={`M ${size/2 - 20} ${size/2 - 15} L ${size/2 + 15} ${size/2 + 20} M ${size/2 - 15} ${size/2 + 15} L ${size/2 + 20} ${size/2 - 10}`}
            stroke="#ef4444"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, delay: 0.1 }}
          />
        )}
      </svg>
      
      {/* Streak counter */}
      {streak > 0 && !isBroken && (
        <motion.div 
          className="absolute inset-0 flex items-center justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-lg font-bold text-text">
            {streak}
          </span>
        </motion.div>
      )}
      
      {/* Completion effect */}
      {isComplete && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 1] }}
          transition={{ duration: 0.4 }}
        >
          <span className="text-2xl">✨</span>
        </motion.div>
      )}
    </div>
  );
};

export default LoopChain;