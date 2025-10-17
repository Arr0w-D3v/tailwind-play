import { useState, useEffect } from 'react';
import ChallengeCard from './components/ChallengeCard';
import BadgeNotification from './components/BadgeNotification';
import StatsModal from './components/StatsModal';
import { challenges } from './data/challenges';
import { getNewlyUnlockedBadges } from './data/badges';

/**
 * Application principale Tailwind Play Game
 * Gère la progression, le score et les différents écrans (accueil, jeu, fin)
 */
function App() {
  // État du jeu
  const [gameState, setGameState] = useState('home'); // 'home', 'playing', 'completed'
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [newBadge, setNewBadge] = useState(null);

  // Charger la progression depuis localStorage au démarrage
  useEffect(() => {
    const savedProgress = localStorage.getItem('tailwindPlayProgress');
    const savedDarkMode = localStorage.getItem('tailwindPlayDarkMode');

    if (savedProgress) {
      const { challengeIndex, score: savedScore } = JSON.parse(savedProgress);
      setCurrentChallengeIndex(challengeIndex);
      setScore(savedScore);
    }

    if (savedDarkMode) {
      setDarkMode(savedDarkMode === 'true');
    }
  }, []);

  // Appliquer le mode sombre
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('tailwindPlayDarkMode', darkMode);
  }, [darkMode]);

  // Sauvegarder la progression
  useEffect(() => {
    if (gameState === 'playing') {
      localStorage.setItem(
        'tailwindPlayProgress',
        JSON.stringify({
          challengeIndex: currentChallengeIndex,
          score,
        })
      );
    }
  }, [currentChallengeIndex, score, gameState]);

  /**
   * Démarre le jeu
   */
  const startGame = () => {
    setGameState('playing');
    setCurrentChallengeIndex(0);
    setScore(0);
  };

  /**
   * Passe au challenge suivant ou termine le jeu
   */
  const handleChallengeSuccess = (stats) => {
    // Bonus points based on stars
    let pointsEarned = 100;
    if (stats && stats.stars) {
      pointsEarned = stats.stars === 3 ? 150 : stats.stars === 2 ? 120 : 100;
    }

    const newScore = score + pointsEarned;
    setScore(newScore);

    // Check for new badges
    const oldStats = JSON.parse(localStorage.getItem('tailwindPlayStats') || '{}');
    // Wait a bit for stats to be saved
    setTimeout(() => {
      const updatedStats = JSON.parse(localStorage.getItem('tailwindPlayStats') || '{}');
      const newBadges = getNewlyUnlockedBadges(oldStats, updatedStats);
      if (newBadges.length > 0) {
        setNewBadge(newBadges[0]); // Show first new badge
      }
    }, 100);

    if (currentChallengeIndex < challenges.length - 1) {
      setCurrentChallengeIndex(currentChallengeIndex + 1);
    } else {
      setGameState('completed');
    }
  };

  /**
   * Skip the current challenge with a penalty
   */
  const handleSkipChallenge = () => {
    const newScore = Math.max(0, score - 50);
    setScore(newScore);

    if (currentChallengeIndex < challenges.length - 1) {
      setCurrentChallengeIndex(currentChallengeIndex + 1);
    } else {
      setGameState('completed');
    }
  };

  /**
   * Réinitialise le jeu
   */
  const resetGame = () => {
    setGameState('home');
    setCurrentChallengeIndex(0);
    setScore(0);
    localStorage.removeItem('tailwindPlayProgress');
  };

  /**
   * Affiche le pourcentage de progression
   */
  const progressPercentage = ((currentChallengeIndex + 1) / challenges.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900 transition-colors duration-300">
      {/* Badge notification */}
      {newBadge && (
        <BadgeNotification
          badge={newBadge}
          onClose={() => setNewBadge(null)}
        />
      )}

      {/* Stats Modal */}
      {showStatsModal && (
        <StatsModal onClose={() => setShowStatsModal(false)} />
      )}

      {/* Bouton Dark Mode */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-4 right-4 z-50 bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110"
        aria-label="Toggle dark mode"
      >
        {darkMode ? '🌞' : '🌙'}
      </button>

      {/* Bouton Stats */}
      <button
        onClick={() => setShowStatsModal(true)}
        className="fixed top-4 right-20 z-50 bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110"
        aria-label="Voir les statistiques"
      >
        📊
      </button>

      {/* Écran d'accueil */}
      {gameState === 'home' && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-12 text-center animate-bounce-in">
            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              🎮 Tailwind Play Game
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 mb-8">
              Apprends TailwindCSS en résolvant des challenges interactifs !
            </p>
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-xl p-6 mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
                📚 Comment jouer ?
              </h2>
              <ul className="text-left space-y-3 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✏️</span>
                  <span>Modifie le code HTML dans l'éditeur</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">👁️</span>
                  <span>Vois le résultat en temps réel dans l'aperçu</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <span>Clique sur "Vérifier" pour valider ta solution</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">🎯</span>
                  <span>Complète tous les {challenges.length} challenges !</span>
                </li>
              </ul>
            </div>
            <button
              onClick={startGame}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-2xl font-bold px-12 py-4 rounded-full shadow-lg hover:shadow-2xl transition-all transform hover:scale-110 active:scale-95"
            >
              🚀 Commencer l'aventure
            </button>
          </div>
        </div>
      )}

      {/* Écran de jeu */}
      {gameState === 'playing' && (
        <div className="min-h-screen py-8 px-4">
          {/* Header avec progression et score */}
          <div className="max-w-6xl mx-auto mb-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                  🎮 Tailwind Play Game
                </h1>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Score</p>
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                      {score} pts
                    </p>
                  </div>
                  <button
                    onClick={resetGame}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-all"
                  >
                    🏠 Accueil
                  </button>
                </div>
              </div>

              {/* Barre de progression */}
              <div className="relative">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-500 ease-out"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
                <p className="text-center mt-2 text-sm text-gray-600 dark:text-gray-400">
                  Challenge {currentChallengeIndex + 1} / {challenges.length}
                </p>
              </div>
            </div>
          </div>

          {/* Challenge actuel */}
          <ChallengeCard
            key={challenges[currentChallengeIndex].id}
            challenge={challenges[currentChallengeIndex]}
            onSuccess={handleChallengeSuccess}
            onSkip={handleSkipChallenge}
            challengeNumber={currentChallengeIndex + 1}
            totalChallenges={challenges.length}
          />
        </div>
      )}

      {/* Écran de fin */}
      {gameState === 'completed' && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-12 text-center animate-bounce-in">
            <div className="text-8xl mb-6 animate-pulse">🏆</div>
            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Bravo !
            </h1>
            <p className="text-2xl text-gray-700 dark:text-gray-300 mb-6">
              Tu as terminé tous les challenges !
            </p>
            <div className="bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 rounded-xl p-8 mb-8">
              <p className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                Score Final
              </p>
              <p className="text-6xl font-black bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                {score} points
              </p>
            </div>
            <div className="space-y-4 mb-8">
              <p className="text-xl text-gray-700 dark:text-gray-300">
                🎓 Tu maîtrises maintenant les bases de TailwindCSS !
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Continue à pratiquer pour devenir un expert ! 🚀
              </p>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={startGame}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-xl font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-2xl transition-all transform hover:scale-110 active:scale-95"
              >
                🔄 Rejouer
              </button>
              <button
                onClick={resetGame}
                className="bg-gray-500 hover:bg-gray-600 text-white text-xl font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-2xl transition-all transform hover:scale-110 active:scale-95"
              >
                🏠 Accueil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
