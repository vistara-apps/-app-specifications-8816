import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Palette } from 'lucide-react';
import LoopChain from './LoopChain';

const CreateHabitModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    loopTheme: 'default'
  });

  const themes = [
    { id: 'default', name: 'Default', premium: false },
    { id: 'neon', name: 'Neon', premium: true },
    { id: 'cosmic', name: 'Cosmic', premium: true },
    { id: 'minimal', name: 'Minimal', premium: false }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    
    onSubmit(formData);
    setFormData({ name: '', description: '', loopTheme: 'default' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            className="relative bg-surface rounded-lg border border-border p-6 w-full max-w-md shadow-card"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text">Create New Habit</h2>
              <button
                onClick={onClose}
                className="text-text-muted hover:text-text transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Habit name */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Habit Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Meditate 10 minutes"
                  className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text placeholder-text-muted focus:outline-none focus:border-accent"
                  required
                />
              </div>
              
              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Description (optional)
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Why is this habit important to you?"
                  className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text placeholder-text-muted focus:outline-none focus:border-accent resize-none"
                  rows="3"
                />
              </div>
              
              {/* Loop theme */}
              <div>
                <label className="block text-sm font-medium text-text mb-3">
                  <Palette className="w-4 h-4 inline mr-2" />
                  Loop Theme
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {themes.map(theme => (
                    <label
                      key={theme.id}
                      className={`relative cursor-pointer border-2 rounded-lg p-3 transition-colors ${
                        formData.loopTheme === theme.id
                          ? 'border-accent bg-accent/10'
                          : 'border-border hover:border-accent/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="loopTheme"
                        value={theme.id}
                        checked={formData.loopTheme === theme.id}
                        onChange={(e) => setFormData(prev => ({ ...prev, loopTheme: e.target.value }))}
                        className="sr-only"
                      />
                      
                      <div className="flex flex-col items-center gap-2">
                        <LoopChain theme={theme.id} size={40} isComplete={true} />
                        <div className="text-center">
                          <div className="text-sm font-medium text-text">{theme.name}</div>
                          {theme.premium && (
                            <div className="text-xs text-warning">Premium</div>
                          )}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 bg-surface-hover hover:bg-border text-text py-3 px-4 rounded-md font-medium transition-colors border border-border"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary/80 text-white py-3 px-4 rounded-md font-medium transition-colors shadow-button"
                >
                  Create Habit
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CreateHabitModal;