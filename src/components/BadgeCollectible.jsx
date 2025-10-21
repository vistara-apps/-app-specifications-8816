import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Award, Zap, Crown } from 'lucide-react';

const BadgeCollectible = ({ 
  badge, 
  isLocked = false, 
  onUnlock, 
  onMint 
}) => {
  const getBadgeIcon = (type) => {
    switch (type) {
      case '7day':
        return <Zap className="w-6 h-6" />;
      case '30day':
        return <Award className="w-6 h-6" />;
      case '100day':
        return <Crown className="w-6 h-6" />;
      case 'challenge_winner':
        return <Award className="w-6 h-6" />;
      default:
        return <Award className="w-6 h-6" />;
    }
  };

  const getBadgeTitle = (type) => {
    switch (type) {
      case '7day':
        return '7-Day Warrior';
      case '30day':
        return '30-Day Champion';
      case '100day':
        return 'Century Master';
      case 'challenge_winner':
        return 'Challenge Winner';
      default:
        return 'Achievement';
    }
  };

  const getBadgeGradient = (type) => {
    switch (type) {
      case '7day':
        return 'from-yellow-400 to-orange-500';
      case '30day':
        return 'from-blue-400 to-purple-500';
      case '100day':
        return 'from-purple-400 to-pink-500';
      case 'challenge_winner':
        return 'from-green-400 to-emerald-500';
      default:
        return 'from-gray-400 to-gray-500';
    }
  };

  return (
    <motion.div
      className={`relative bg-surface rounded-lg p-4 border transition-all ${
        isLocked 
          ? 'border-border opacity-60' 
          : 'border-accent shadow-card hover:shadow-loop-glow'
      }`}
      whileHover={!isLocked ? { scale: 1.05 } : {}}
      transition={{ duration: 0.2 }}
    >
      {/* Badge icon */}
      <div className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center bg-gradient-to-br ${
        isLocked ? 'from-gray-600 to-gray-700' : getBadgeGradient(badge?.badgeType)
      }`}>
        {isLocked ? (
          <Lock className="w-6 h-6 text-gray-400" />
        ) : (
          <div className="text-white">
            {getBadgeIcon(badge?.badgeType)}
          </div>
        )}
      </div>
      
      {/* Badge title */}
      <h3 className="text-center font-semibold text-text mb-2">
        {isLocked ? 'Locked Badge' : getBadgeTitle(badge?.badgeType)}
      </h3>
      
      {/* Badge description */}
      <p className="text-xs text-text-muted text-center mb-4">
        {isLocked 
          ? 'Complete the requirement to unlock'
          : `Earned ${new Date(badge?.unlockedAt).toLocaleDateString()}`
        }
      </p>
      
      {/* Action buttons */}
      <div className="space-y-2">
        {isLocked && onUnlock && (
          <button
            onClick={onUnlock}
            className="w-full bg-primary hover:bg-primary/80 text-white py-2 px-3 rounded-md text-sm font-medium transition-colors"
          >
            Unlock - $0.99
          </button>
        )}
        
        {!isLocked && !badge?.nftTokenId && onMint && (
          <button
            onClick={() => onMint(badge)}
            className="w-full bg-accent hover:bg-accent/80 text-white py-2 px-3 rounded-md text-sm font-medium transition-colors"
          >
            Mint NFT - $0.50
          </button>
        )}
        
        {badge?.nftTokenId && (
          <div className="text-center">
            <span className="text-xs text-success">✓ Minted as NFT</span>
          </div>
        )}
      </div>
      
      {/* Shimmer effect for unlocked badges */}
      {!isLocked && (
        <div className="absolute inset-0 shimmer rounded-lg opacity-20 pointer-events-none" />
      )}
    </motion.div>
  );
};

export default BadgeCollectible;