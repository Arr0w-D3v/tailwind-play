import React from 'react';
import { badges, getUnlockedBadges } from '../data/badges';
import { challenges } from '../data/challenges';

/**
 * Modal affichant les statistiques et badges du joueur
 */
const StatsModal = ({ onClose }) => {
  const stats = JSON.parse(localStorage.getItem('tailwindPlayStats') || '{}');
  const unlockedBadges = getUnlockedBadges(stats);
  const lockedBadges = badges.filter(
    badge => !unlockedBadges.some(ub => ub.id === badge.id)
  );

  // Calcul des statistiques globales
  const totalChallenges = Object.keys(stats).length;
  const totalAttempts = Object.values(stats).reduce((sum, attempts) => sum + attempts.length, 0);

  let totalTime = 0;
  let threeStarsCount = 0;
  let bestTime = Infinity;

  Object.values(stats).forEach(attempts => {
    attempts.forEach(attempt => {
      totalTime += attempt.time;
      if (attempt.time < bestTime) bestTime = attempt.time;
      if (attempt.stars === 3) threeStarsCount++;
    });
  });

  const avgTime = totalAttempts > 0 ? Math.round(totalTime / totalAttempts) : 0;
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 rounded-t-3xl sticky top-0 z-10">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold">📊 Statistiques & Badges</h2>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 rounded-full w-10 h-10 flex items-center justify-center text-2xl transition-all"
            >
              ×
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Stats globales */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-purple-100 dark:bg-purple-900/30 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                {totalChallenges}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Challenges complétés
              </div>
            </div>
            <div className="bg-blue-100 dark:bg-blue-900/30 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {totalAttempts}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Tentatives totales
              </div>
            </div>
            <div className="bg-green-100 dark:bg-green-900/30 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                {threeStarsCount}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                3 étoiles
              </div>
            </div>
            <div className="bg-orange-100 dark:bg-orange-900/30 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                {bestTime !== Infinity ? formatTime(bestTime) : '--:--'}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Meilleur temps
              </div>
            </div>
          </div>

          {/* Badges débloqués */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              🏆 Badges débloqués ({unlockedBadges.length}/{badges.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {unlockedBadges.map(badge => (
                <div
                  key={badge.id}
                  className="bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/20 dark:to-orange-900/20 border-2 border-yellow-400 rounded-xl p-4 flex items-center gap-4"
                >
                  <div className="text-4xl">{badge.icon}</div>
                  <div>
                    <h4 className="font-bold text-gray-800 dark:text-white">
                      {badge.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {badge.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Badges verrouillés */}
          {lockedBadges.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                🔒 Badges à débloquer
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lockedBadges.map(badge => (
                  <div
                    key={badge.id}
                    className="bg-gray-100 dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 rounded-xl p-4 flex items-center gap-4 opacity-60"
                  >
                    <div className="text-4xl grayscale">{badge.icon}</div>
                    <div>
                      <h4 className="font-bold text-gray-800 dark:text-white">
                        {badge.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {badge.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Historique par challenge */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              📈 Historique des challenges
            </h3>
            <div className="space-y-3">
              {Object.entries(stats).map(([challengeId, attempts]) => {
                const challenge = challenges.find(c => c.id === parseInt(challengeId));
                if (!challenge) return null;

                const bestAttempt = attempts.reduce((best, current) =>
                  current.stars > best.stars ? current : best
                , attempts[0]);

                return (
                  <div
                    key={challengeId}
                    className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-gray-800 dark:text-white">
                        {challenge.title}
                      </h4>
                      <div className="flex gap-1">
                        {[1, 2, 3].map(star => (
                          <span
                            key={star}
                            className={star <= bestAttempt.stars ? 'text-yellow-500' : 'text-gray-300'}
                          >
                            ⭐
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>⏱️ {formatTime(bestAttempt.time)}</span>
                      <span>🎯 {bestAttempt.attempts} tentative(s)</span>
                      <span>📅 {new Date(bestAttempt.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bouton de fermeture */}
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 rounded-xl transition-all"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatsModal;
