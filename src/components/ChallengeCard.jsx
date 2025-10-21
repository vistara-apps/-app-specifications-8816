import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, DollarSign, Calendar, Trophy } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const ChallengeCard = ({ 
  challenge, 
  onJoin, 
  userParticipation = null 
}) => {
  const [isJoining, setIsJoining] = useState(false);
  const { createSession, isConnected } = usePaymentContext();

  const handleJoin = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setIsJoining(true);
    try {
      await createSession(challenge.entryFee);
      await onJoin(challenge.id);
    } catch (error) {
      console.error('Failed to join challenge:', error);
      alert('Failed to join challenge. Please try again.');
    } finally {
      setIsJoining(false);
    }
  };

  const daysLeft = Math.max(0, Math.ceil((new Date(challenge.endDate) - new Date()) / (1000 * 60 * 60 * 24)));
  const isActive = challenge.isActive && daysLeft > 0;
  const hasJoined = !!userParticipation;

  return (
    <motion.div
      className="bg-surface rounded-lg p-6 border border-border hover:border-accent transition-colors shadow-card"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      {/* Challenge header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-text mb-2">{challenge.name}</h3>
          <p className="text-text-muted">{challenge.description}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
          isActive ? 'bg-success/20 text-success' : 'bg-text-muted/20 text-text-muted'
        }`}>
          {isActive ? 'Active' : 'Completed'}
        </div>
      </div>
      
      {/* Challenge stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Calendar className="w-4 h-4 text-primary" />
          </div>
          <div className="text-lg font-semibold text-text">{challenge.duration}</div>
          <div className="text-xs text-text-muted">Days</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Users className="w-4 h-4 text-accent" />
          </div>
          <div className="text-lg font-semibold text-text">{challenge.participantCount || 0}</div>
          <div className="text-xs text-text-muted">Participants</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <DollarSign className="w-4 h-4 text-warning" />
          </div>
          <div className="text-lg font-semibold text-text">${challenge.potTotal}</div>
          <div className="text-xs text-text-muted">Prize Pool</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Trophy className="w-4 h-4 text-success" />
          </div>
          <div className="text-lg font-semibold text-text">{daysLeft}</div>
          <div className="text-xs text-text-muted">Days Left</div>
        </div>
      </div>
      
      {/* User participation status */}
      {hasJoined && (
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-text">Your Progress</div>
              <div className="text-sm text-text-muted">
                Completion Rate: {Math.round(userParticipation.completionRate * 100)}%
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-semibold text-primary">
                {userParticipation.isWinner ? '🏆 Winner!' : 'In Progress'}
              </div>
              {userParticipation.payoutAmount > 0 && (
                <div className="text-sm text-success">
                  Won: ${userParticipation.payoutAmount}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Action button */}
      <div className="flex gap-3">
        {!hasJoined && isActive && (
          <button
            onClick={handleJoin}
            disabled={isJoining}
            className="flex-1 bg-primary hover:bg-primary/80 text-white py-3 px-4 rounded-md font-medium transition-colors disabled:opacity-50 shadow-button"
          >
            {isJoining ? 'Joining...' : `Join - ${challenge.entryFee}`}
          </button>
        )}
        
        <button
          className="flex-1 bg-surface-hover hover:bg-border text-text py-3 px-4 rounded-md font-medium transition-colors border border-border"
        >
          View Leaderboard
        </button>
      </div>
    </motion.div>
  );
};

export default ChallengeCard;