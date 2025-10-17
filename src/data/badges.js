/**
 * Système de badges et achievements
 * Chaque badge contient :
 * - id : identifiant unique
 * - title : nom du badge
 * - description : description de l'accomplissement
 * - icon : emoji représentant le badge
 * - condition : fonction qui vérifie si le badge est débloqué
 */

export const badges = [
  {
    id: 'first-success',
    title: 'Premier Succès',
    description: 'Réussis ton premier challenge',
    icon: '🎯',
    condition: (stats) => {
      return Object.keys(stats).length >= 1;
    }
  },
  {
    id: 'speed-demon',
    title: 'Démon de la vitesse',
    description: 'Termine un challenge en moins de 30 secondes',
    icon: '⚡',
    condition: (stats) => {
      return Object.values(stats).some(attempts =>
        attempts.some(attempt => attempt.time < 30)
      );
    }
  },
  {
    id: 'perfectionist',
    title: 'Perfectionniste',
    description: 'Obtiens 3 étoiles sur un challenge',
    icon: '🌟',
    condition: (stats) => {
      return Object.values(stats).some(attempts =>
        attempts.some(attempt => attempt.stars === 3)
      );
    }
  },
  {
    id: 'first-try',
    title: 'Du premier coup',
    description: 'Réussis un challenge du premier coup',
    icon: '🎪',
    condition: (stats) => {
      return Object.values(stats).some(attempts =>
        attempts.some(attempt => attempt.attempts === 1)
      );
    }
  },
  {
    id: 'five-challenges',
    title: 'Apprenti',
    description: 'Complète 5 challenges',
    icon: '📚',
    condition: (stats) => {
      return Object.keys(stats).length >= 5;
    }
  },
  {
    id: 'ten-challenges',
    title: 'Expert',
    description: 'Complète 10 challenges',
    icon: '🎓',
    condition: (stats) => {
      return Object.keys(stats).length >= 10;
    }
  },
  {
    id: 'all-challenges',
    title: 'Maître Tailwind',
    description: 'Complète tous les challenges',
    icon: '👑',
    condition: (stats) => {
      return Object.keys(stats).length >= 15;
    }
  },
  {
    id: 'three-stars-five',
    title: 'Excellence',
    description: 'Obtiens 3 étoiles sur 5 challenges',
    icon: '✨',
    condition: (stats) => {
      let threeStarsCount = 0;
      Object.values(stats).forEach(attempts => {
        if (attempts.some(attempt => attempt.stars === 3)) {
          threeStarsCount++;
        }
      });
      return threeStarsCount >= 5;
    }
  },
  {
    id: 'patient',
    title: 'Patient',
    description: 'Passe plus de 5 minutes sur un challenge',
    icon: '🧘',
    condition: (stats) => {
      return Object.values(stats).some(attempts =>
        attempts.some(attempt => attempt.time > 300)
      );
    }
  },
  {
    id: 'night-owl',
    title: 'Oiseau de nuit',
    description: 'Complète un challenge après minuit',
    icon: '🦉',
    condition: (stats) => {
      return Object.values(stats).some(attempts =>
        attempts.some(attempt => {
          const hour = new Date(attempt.date).getHours();
          return hour >= 0 && hour < 6;
        })
      );
    }
  }
];

/**
 * Récupère tous les badges débloqués pour les stats données
 * @param {object} stats - Les statistiques du joueur
 * @returns {array} - Les badges débloqués
 */
export function getUnlockedBadges(stats) {
  return badges.filter(badge => badge.condition(stats));
}

/**
 * Vérifie si un nouveau badge a été débloqué
 * @param {object} oldStats - Anciennes statistiques
 * @param {object} newStats - Nouvelles statistiques
 * @returns {array} - Badges nouvellement débloqués
 */
export function getNewlyUnlockedBadges(oldStats, newStats) {
  const oldBadges = getUnlockedBadges(oldStats);
  const newBadges = getUnlockedBadges(newStats);

  return newBadges.filter(
    badge => !oldBadges.some(oldBadge => oldBadge.id === badge.id)
  );
}
