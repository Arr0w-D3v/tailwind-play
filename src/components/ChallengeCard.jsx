import React, { useState, useEffect, useCallback } from 'react';
import CodeEditor from './CodeEditor';
import Preview from './Preview';

/**
 * Composant ChallengeCard
 * Affiche un challenge avec éditeur, aperçu et système de vérification
 *
 * @param {object} challenge - L'objet challenge contenant title, description, etc.
 * @param {function} onSuccess - Fonction appelée quand le challenge est réussi
 * @param {function} onSkip - Fonction appelée quand le challenge est sauté
 * @param {number} challengeNumber - Numéro du challenge actuel
 * @param {number} totalChallenges - Nombre total de challenges
 */
const ChallengeCard = ({ challenge, onSuccess, onSkip, challengeNumber, totalChallenges }) => {
  const [code, setCode] = useState(challenge.initialCode);
  const [result, setResult] = useState(null);
  const [showHints, setShowHints] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [stars, setStars] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  // Timer effect
  useEffect(() => {
    let interval;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // Keyboard shortcuts
  const handleKeyDown = useCallback((e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      checkSolution();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
      e.preventDefault();
      resetCode();
    }
  }, [code]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  /**
   * Calculate stars based on performance
   * 3 stars: < 60 seconds, 1 attempt
   * 2 stars: < 120 seconds, <= 2 attempts
   * 1 star: completed
   */
  const calculateStars = () => {
    if (timer < 60 && attempts === 0) return 3;
    if (timer < 120 && attempts <= 1) return 2;
    return 1;
  };

  /**
   * Format timer as MM:SS
   */
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  /**
   * Vérifie si toutes les classes requises sont présentes dans le code
   */
  const checkSolution = () => {
    const missingClasses = challenge.requiredClasses.filter(
      (className) => !code.includes(className)
    );

    setAttempts((prev) => prev + 1);

    if (missingClasses.length === 0) {
      setIsTimerRunning(false);
      const earnedStars = calculateStars();
      setStars(earnedStars);

      setResult({
        success: true,
        message: '✅ Parfait ! Tu as réussi ce challenge !',
      });

      // Sauvegarder les stats
      saveChallengeStats(earnedStars);

      // Jouer un son de succès
      playSuccessSound();

      // Appeler la fonction de succès après un court délai
      setTimeout(() => {
        onSuccess({ stars: earnedStars, time: timer, attempts });
      }, 2000);
    } else {
      setResult({
        success: false,
        message: `❌ Pas tout à fait... Il manque : ${missingClasses.join(', ')}`,
      });
    }
  };

  /**
   * Save challenge statistics to localStorage
   */
  const saveChallengeStats = (earnedStars) => {
    const stats = JSON.parse(localStorage.getItem('tailwindPlayStats') || '{}');
    if (!stats[challenge.id]) {
      stats[challenge.id] = [];
    }
    stats[challenge.id].push({
      stars: earnedStars,
      time: timer,
      attempts: attempts + 1,
      date: new Date().toISOString(),
    });
    localStorage.setItem('tailwindPlayStats', JSON.stringify(stats));
  };

  /**
   * Joue un son de succès (effet sonore simple)
   */
  const playSuccessSound = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  /**
   * Réinitialise le code au code initial
   */
  const resetCode = () => {
    setCode(challenge.initialCode);
    setResult(null);
    setShowSolution(false);
  };

  /**
   * Skip the challenge with a penalty
   */
  const handleSkip = () => {
    if (window.confirm('Voulez-vous vraiment sauter ce challenge ? Vous perdrez 50 points.')) {
      setIsTimerRunning(false);
      onSkip();
    }
  };

  /**
   * Export code to file
   */
  const exportCode = () => {
    const blob = new Blob([code], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tailwind-challenge-${challenge.id}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 animate-slide-up">
      {/* En-tête du challenge */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-800 dark:to-blue-800 text-white rounded-t-2xl p-6 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-3xl font-bold">{challenge.title}</h2>
          <div className="flex items-center gap-4">
            {challenge.difficulty && (
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                challenge.difficulty === 'facile' ? 'bg-green-500' :
                challenge.difficulty === 'moyen' ? 'bg-yellow-500 text-gray-900' :
                'bg-red-500'
              }`}>
                {challenge.difficulty}
              </span>
            )}
            {challenge.category && (
              <span className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                {challenge.category}
              </span>
            )}
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
              Challenge {challengeNumber}/{totalChallenges}
            </span>
          </div>
        </div>
        <p className="text-lg text-white/90 mb-4">{challenge.description}</p>

        {/* Stats bar */}
        <div className="flex gap-4 items-center justify-between bg-white/10 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⏱️</span>
            <div>
              <p className="text-xs text-white/70">Temps</p>
              <p className="font-mono font-bold">{formatTime(timer)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎯</span>
            <div>
              <p className="text-xs text-white/70">Tentatives</p>
              <p className="font-mono font-bold">{attempts}</p>
            </div>
          </div>
          {stars > 0 && (
            <div className="flex items-center gap-2">
              <div>
                <p className="text-xs text-white/70">Étoiles</p>
                <div className="flex gap-1">
                  {[1, 2, 3].map((star) => (
                    <span key={star} className={`text-xl ${star <= stars ? 'text-yellow-300' : 'text-white/20'}`}>
                      ⭐
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
          <div className="text-xs text-white/70">
            <p>💡 Raccourcis:</p>
            <p>Ctrl+Enter = Vérifier</p>
            <p>Ctrl+R = Réinitialiser</p>
          </div>
        </div>
      </div>

      {/* Corps de la carte */}
      <div className="bg-white dark:bg-gray-800 rounded-b-2xl shadow-xl p-6 space-y-6">
        {/* Grille Éditeur / Aperçu */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">
              ✏️ Éditeur de code
            </h3>
            <CodeEditor value={code} onChange={setCode} />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">
              👁️ Aperçu
            </h3>
            <Preview code={code} />
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-4">
            <button
              onClick={checkSolution}
              disabled={!isTimerRunning}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              ✓ Vérifier
            </button>
            <button
              onClick={resetCode}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all transform hover:scale-105 active:scale-95"
            >
              ↻ Réinitialiser
            </button>
            <button
              onClick={() => setShowHints(!showHints)}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all transform hover:scale-105 active:scale-95"
            >
              💡 {showHints ? 'Masquer' : 'Indices'}
            </button>
            {result && result.success && (
              <button
                onClick={() => setShowSolution(!showSolution)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all transform hover:scale-105 active:scale-95"
              >
                📖 {showSolution ? 'Masquer' : 'Voir'} Solution
              </button>
            )}
            <button
              onClick={exportCode}
              className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all transform hover:scale-105 active:scale-95"
            >
              💾 Exporter
            </button>
          </div>
          <button
            onClick={handleSkip}
            disabled={!isTimerRunning}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            ⏭️ Passer (-50 pts)
          </button>
        </div>

        {/* Indices */}
        {showHints && (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded animate-bounce-in">
            <h4 className="font-semibold text-yellow-800 dark:text-yellow-300 mb-2">
              💡 Indices :
            </h4>
            <ul className="list-disc list-inside space-y-1 text-yellow-700 dark:text-yellow-200">
              {challenge.hints.map((hint, index) => (
                <li key={index}>{hint}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Solution optimale */}
        {showSolution && challenge.solution && (
          <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded animate-bounce-in">
            <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
              📖 Solution optimale :
            </h4>
            <pre className="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto text-sm">
              <code>{challenge.solution}</code>
            </pre>
            {challenge.explanation && (
              <p className="mt-3 text-blue-700 dark:text-blue-200 text-sm">
                💡 <strong>Explication :</strong> {challenge.explanation}
              </p>
            )}
          </div>
        )}

        {/* Résultat de la vérification */}
        {result && (
          <div
            className={`p-4 rounded-lg font-semibold text-center animate-pulse-success ${
              result.success
                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border-2 border-green-500'
                : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border-2 border-red-500'
            }`}
          >
            {result.message}
            {result.success && stars > 0 && (
              <div className="mt-2 text-2xl">
                {[1, 2, 3].map((star) => (
                  <span key={star} className={star <= stars ? 'text-yellow-500' : 'text-gray-300'}>
                    ⭐
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChallengeCard;
