import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Flame, Target } from 'lucide-react';
import LoopChain from './LoopChain';

const HabitCard = ({ 
  habit, 
  onComplete, 
  onShare, 
  compact = false 
}) => {
  const [isCompleting, setIsCompleting] = useState(false);

  const handleComplete = async () => {
    setIsCompleting(true);
    try {
      await onComplete(habit.id);
    } finally {
      setIsCompleting(false);
    }
  };

  const isCompletedToday = habit.completions?.some(
    completion => new Date(completion.completedAt).toDateString() === new Date().toDateString()
  );

  return (
    <motion.div
      className={`bg-surface rounded-lg p-4 border border-border hover:border-accent transition-colors ${
        compact ? 'flex items-center gap-4' : 'space-y-4'
      }`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className={compact ? 'flex-shrink-0' : ''}>
        <LoopChain
          theme={habit.loopTheme}
          isComplete={isCompletedToday}
          streak={habit.currentStreak}
          size={compact ? 60 : 80}
        />
      </div>
      
      <div className={compact ? 'flex-1 min-w-0' : ''}>
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-text truncate">{habit.name}</h3>
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Flame className="w-4 h-4" />
            <span>{habit.currentStreak}</span>
          </div>
        </div>
        
        {!compact && (
          <p className="text-sm text-text-muted mb-4">{habit.description}</p>
        )}
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-text-muted">
            <div className="flex items-center gap-1">
              <Target className="w-4 h-4" />
              <span>Best: {habit.longestStreak}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>Daily</span>
            </div>
          </div>
          
          <div className="flex gap-2">
            {!isCompletedToday && (
              <button
                onClick={handleComplete}
                disabled={isCompleting}
                className="bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 shadow-button"
              >
                {isCompleting ? 'Completing...' : 'Complete'}
              </button>
            )}
            
            {habit.currentStreak > 0 && (
              <button
                onClick={() => onShare(habit)}
                className="bg-surface-hover hover:bg-border text-text px-4 py-2 rounded-md text-sm font-medium transition-colors border border-border"
              >
                Share
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HabitCard;