import React, { useEffect, useState } from 'react';

/**
 * Notification pour l'obtention d'un nouveau badge
 * S'affiche temporairement quand un badge est débloqué
 */
const BadgeNotification = ({ badge, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Animation d'entrée
    setTimeout(() => setIsVisible(true), 100);

    // Auto-fermeture après 4 secondes
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`fixed top-20 right-4 z-50 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-2xl shadow-2xl p-6 max-w-sm transform transition-all duration-300 ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="text-5xl animate-bounce">{badge.icon}</div>
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-1">🎉 Nouveau Badge!</h3>
          <p className="font-semibold text-lg">{badge.title}</p>
          <p className="text-sm text-white/90 mt-1">{badge.description}</p>
        </div>
        <button
          onClick={() => {
            setIsVisible(false);
            setTimeout(onClose, 300);
          }}
          className="text-white/80 hover:text-white text-2xl leading-none"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default BadgeNotification;
