import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

const Header = ({ user }) => {
  return (
    <header className="bg-surface/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-gradient-to-br from-accent to-primary p-2 rounded-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text">LoopHabit</h1>
              <p className="text-xs text-text-muted">Turn goals into loops</p>
            </div>
          </motion.div>
          
          {/* User stats & wallet */}
          <div className="flex items-center gap-3">
            {user && (
              <motion.div 
                className="text-right"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <div className="text-sm font-medium text-text">{user.totalBadges} badges</div>
                <div className="text-xs text-text-muted">{user.longestStreak} day streak</div>
              </motion.div>
            )}
            
            <div className="scale-75">
              <ConnectButton 
                chainStatus="none" 
                accountStatus="address"
                showBalance={false}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;