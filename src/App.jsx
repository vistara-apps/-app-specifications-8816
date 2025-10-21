import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trophy, Target, Users } from 'lucide-react';
import Header from './components/Header';
import HabitCard from './components/HabitCard';
import BadgeCollectible from './components/BadgeCollectible';
import ChallengeCard from './components/ChallengeCard';
import CreateHabitModal from './components/CreateHabitModal';
import { usePaymentContext } from './hooks/usePaymentContext';

// Mock data for demonstration
const mockUser = {
  fid: 12345,
  username: 'habitbuilder',
  totalBadges: 3,
  longestStreak: 21,
  createdAt: new Date().toISOString()
};

const mockHabits = [
  {
    id: 1,
    name: 'Morning Meditation',
    description: 'Start each day with 10 minutes of mindfulness',
    loopTheme: 'cosmic',
    currentStreak: 7,
    longestStreak: 15,
    isActive: true,
    completions: []
  },
  {
    id: 2,
    name: 'Daily Exercise',
    description: '30 minutes of physical activity',
    loopTheme: 'neon',
    currentStreak: 3,
    longestStreak: 21,
    isActive: true,
    completions: [
      { completedAt: new Date().toISOString() }
    ]
  },
  {
    id: 3,
    name: 'Read for Learning',
    description: 'Read at least 20 pages of a book',
    loopTheme: 'default',
    currentStreak: 12,
    longestStreak: 12,
    isActive: true,
    completions: []
  }
];

const mockBadges = [
  {
    id: 1,
    badgeType: '7day',
    unlockedAt: new Date().toISOString(),
    nftTokenId: null
  },
  {
    id: 2,
    badgeType: '30day',
    unlockedAt: new Date().toISOString(),
    nftTokenId: 'token_123'
  }
];

const mockChallenges = [
  {
    id: 1,
    name: 'Meditation May',
    description: 'Meditate every day for 30 days',
    duration: 30,
    entryFee: '$2',
    potTotal: 50,
    participantCount: 25,
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    isActive: true
  },
  {
    id: 2,
    name: 'Fitness February',
    description: 'Exercise every day this week',
    duration: 7,
    entryFee: '$1',
    potTotal: 20,
    participantCount: 15,
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    isActive: true
  }
];

function App() {
  const [activeTab, setActiveTab] = useState('habits');
  const [habits, setHabits] = useState(mockHabits);
  const [badges, setBadges] = useState(mockBadges);
  const [challenges] = useState(mockChallenges);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const { createSession, isConnected } = usePaymentContext();

  // Simulate completing a habit
  const handleCompleteHabit = async (habitId) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === habitId) {
        const isAlreadyCompleted = habit.completions?.some(
          completion => new Date(completion.completedAt).toDateString() === new Date().toDateString()
        );
        
        if (!isAlreadyCompleted) {
          return {
            ...habit,
            currentStreak: habit.currentStreak + 1,
            longestStreak: Math.max(habit.longestStreak, habit.currentStreak + 1),
            completions: [
              ...(habit.completions || []),
              { completedAt: new Date().toISOString() }
            ]
          };
        }
      }
      return habit;
    }));
    
    // Check for badge unlocks
    const habit = habits.find(h => h.id === habitId);
    if (habit && (habit.currentStreak + 1) === 7) {
      // Unlock 7-day badge
      setBadges(prev => [...prev, {
        id: Date.now(),
        badgeType: '7day',
        unlockedAt: new Date().toISOString(),
        nftTokenId: null
      }]);
    }
  };

  const handleShareHabit = (habit) => {
    // Simulate sharing to Farcaster
    alert(`Shared "${habit.name}" streak (${habit.currentStreak} days) to Farcaster! 🔥`);
  };

  const handleCreateHabit = (habitData) => {
    const newHabit = {
      id: Date.now(),
      ...habitData,
      currentStreak: 0,
      longestStreak: 0,
      isActive: true,
      completions: []
    };
    setHabits(prev => [...prev, newHabit]);
  };

  const handleJoinChallenge = async (challengeId) => {
    alert(`Joined challenge ${challengeId}! Good luck! 🎯`);
  };

  const handleMintBadge = async (badge) => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }
    
    try {
      await createSession('$0.50');
      setBadges(prev => prev.map(b => 
        b.id === badge.id 
          ? { ...b, nftTokenId: `token_${Date.now()}` }
          : b
      ));
      alert('Badge minted as NFT! 🎨');
    } catch (error) {
      alert('Failed to mint badge. Please try again.');
    }
  };

  const tabs = [
    { id: 'habits', label: 'Habits', icon: Target },
    { id: 'badges', label: 'Badges', icon: Trophy },
    { id: 'challenges', label: 'Challenges', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-bg">
      <Header user={mockUser} />
      
      <main className="max-w-md mx-auto px-4 pb-20">
        {/* Tab Navigation */}
        <div className="flex border-b border-border mb-6">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 transition-colors ${
                  activeTab === tab.id
                    ? 'text-accent border-b-2 border-accent'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'habits' && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-text">Your Habits</h2>
                  <p className="text-text-muted">Close your loops daily</p>
                </div>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="bg-primary hover:bg-primary/80 text-white p-3 rounded-lg shadow-button transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {/* Habits List */}
              <div className="space-y-4">
                {habits.map(habit => (
                  <HabitCard
                    key={habit.id}
                    habit={habit}
                    onComplete={handleCompleteHabit}
                    onShare={handleShareHabit}
                  />
                ))}
              </div>

              {habits.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🎯</div>
                  <h3 className="text-xl font-semibold text-text mb-2">No habits yet</h3>
                  <p className="text-text-muted mb-6">Create your first habit to start building loops</p>
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-button"
                  >
                    Create Your First Habit
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'badges' && (
            <div className="space-y-6">
              {/* Header */}
              <div>
                <h2 className="text-2xl font-bold text-text">Badge Collection</h2>
                <p className="text-text-muted">Earn and mint your achievements</p>
              </div>

              {/* Badges Grid */}
              <div className="grid grid-cols-2 gap-4">
                {badges.map(badge => (
                  <BadgeCollectible
                    key={badge.id}
                    badge={badge}
                    onMint={handleMintBadge}
                  />
                ))}
                
                {/* Locked badges */}
                <BadgeCollectible isLocked />
                <BadgeCollectible isLocked />
              </div>
            </div>
          )}

          {activeTab === 'challenges' && (
            <div className="space-y-6">
              {/* Header */}
              <div>
                <h2 className="text-2xl font-bold text-text">Community Challenges</h2>
                <p className="text-text-muted">Compete and win together</p>
              </div>

              {/* Challenges List */}
              <div className="space-y-4">
                {challenges.map(challenge => (
                  <ChallengeCard
                    key={challenge.id}
                    challenge={challenge}
                    onJoin={handleJoinChallenge}
                  />
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </main>

      {/* Create Habit Modal */}
      <CreateHabitModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateHabit}
      />
    </div>
  );
}

export default App;