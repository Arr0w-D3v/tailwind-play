# 🎮 Tailwind Play Game

Une application pédagogique interactive pour apprendre **TailwindCSS** en résolvant des challenges amusants !

![Tailwind Play Game](https://img.shields.io/badge/TailwindCSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## 🎯 Objectif

Apprends les bases de TailwindCSS de manière interactive en résolvant **10 challenges progressifs** qui couvrent :

- ✏️ **Centrage et alignement de texte**
- 🎨 **Couleurs et typographie**
- 📦 **Padding et margin**
- 🧭 **Flexbox**
- 🌈 **Bordures et arrondis**
- 📐 **Grid layout**
- 🖱️ **Effets hover**
- 📱 **Responsive design**
- 🎭 **Ombres et transitions**
- 🏆 **Challenge final : carte complète**

## ✨ Fonctionnalités

- 🔥 **Éditeur de code interactif** avec CodeMirror et coloration syntaxique HTML
- 👁️ **Aperçu en temps réel** dans un iframe avec Tailwind CDN
- ✅ **Vérification automatique** des classes Tailwind
- 💡 **Système d'indices** pour chaque challenge
- 🏆 **Système de score** et progression
- 💾 **Sauvegarde automatique** dans localStorage
- 🌓 **Mode sombre** avec switch interactif
- 🎉 **Animations et effets sonores** lors des réussites
- 📊 **Barre de progression** visuelle
- 🎨 **Interface moderne** et responsive

## 🚀 Installation

### Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn

### Étapes

1. **Clone le repository** (ou télécharge le projet)

```bash
git clone <votre-repo>
cd tailwind-play-react
```

2. **Installe les dépendances**

```bash
npm install
```

3. **Lance le serveur de développement**

```bash
npm run dev
```

4. **Ouvre ton navigateur** à l'adresse indiquée (généralement `http://localhost:5173`)

## 📁 Structure du projet

```
tailwind-play-react/
├── src/
│   ├── components/
│   │   ├── CodeEditor.jsx      # Éditeur de code avec CodeMirror
│   │   ├── Preview.jsx          # Aperçu iframe avec Tailwind CDN
│   │   └── ChallengeCard.jsx    # Carte de challenge avec vérification
│   ├── data/
│   │   └── challenges.js        # 10 challenges Tailwind progressifs
│   ├── App.jsx                  # Logique principale du jeu
│   ├── main.jsx                 # Point d'entrée React
│   └── index.css                # Styles Tailwind et animations
├── index.html                   # HTML principal
├── package.json                 # Dépendances
├── postcss.config.js            # Configuration PostCSS pour Tailwind v4
└── vite.config.ts               # Configuration Vite
```

## 🎮 Comment jouer ?

1. **Écran d'accueil** : Clique sur "Commencer l'aventure"
2. **Challenge** : Lis la consigne et modifie le code HTML dans l'éditeur
3. **Aperçu** : Vois le résultat en temps réel à droite
4. **Indices** : Si tu bloques, clique sur le bouton "💡 Indices"
5. **Vérification** : Clique sur "✓ Vérifier" pour valider ta solution
6. **Progression** : Passe aux challenges suivants jusqu'à compléter tous les niveaux !

## 🛠️ Technologies utilisées

- **React 19** - Framework JavaScript
- **Vite 7** - Build tool ultra-rapide
- **TailwindCSS v4** - Framework CSS utility-first
- **@uiw/react-codemirror** - Éditeur de code React
- **@codemirror/lang-html** - Support HTML pour CodeMirror
- **PostCSS** - Traitement CSS

## 📚 Concepts Tailwind couverts

Les challenges couvrent les concepts essentiels de TailwindCSS :

| Challenge | Concepts |
|-----------|----------|
| 1 | `text-center` - Centrage de texte |
| 2 | `text-{color}`, `font-bold` - Couleurs et poids |
| 3 | `p-*`, `m-*` - Padding et margin |
| 4 | `flex`, `items-center`, `justify-center` - Flexbox |
| 5 | `border-*`, `rounded-*` - Bordures et arrondis |
| 6 | `grid`, `grid-cols-*`, `gap-*` - Grid layout |
| 7 | `hover:*` - États hover |
| 8 | `text-sm`, `md:*`, `lg:*` - Responsive design |
| 9 | `shadow-*`, `transition`, `hover:scale-*` - Ombres et transitions |
| 10 | Combinaison de tous les concepts - Challenge final |

## 🎨 Personnalisation

Tu peux facilement ajouter tes propres challenges en modifiant le fichier `src/data/challenges.js` :

```javascript
{
  id: 11,
  title: "Mon nouveau challenge",
  description: "Description du challenge",
  initialCode: `<div>Code de départ</div>`,
  requiredClasses: ["classe-1", "classe-2"],
  hints: ["Indice 1", "Indice 2"]
}
```

## 🌓 Mode sombre

Le mode sombre est intégré et se sauvegarde automatiquement. Clique sur le bouton 🌙/🌞 en haut à droite pour basculer.

## 💾 Sauvegarde de progression

Ta progression (niveau actuel et score) est automatiquement sauvegardée dans le `localStorage` de ton navigateur. Tu peux quitter et revenir plus tard sans perdre ta progression !

## 🐛 Dépannage

### Le serveur ne démarre pas

```bash
# Supprime node_modules et réinstalle
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Erreur PostCSS / Tailwind

Assure-toi d'avoir la version correcte de Tailwind v4 :

```bash
npm install tailwindcss@latest @tailwindcss/postcss@latest
```

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésite pas à :

- 🐛 Signaler des bugs
- 💡 Proposer de nouveaux challenges
- 🎨 Améliorer l'interface
- 📚 Améliorer la documentation

## 📝 Licence

MIT License - Utilise ce projet librement pour apprendre et enseigner !

## 🙏 Remerciements

- [TailwindCSS](https://tailwindcss.com/) pour ce framework CSS incroyable
- [CodeMirror](https://codemirror.net/) pour l'éditeur de code
- [Vite](https://vitejs.dev/) pour la rapidité de développement

---

**Bon apprentissage ! 🚀 N'oublie pas : la pratique rend parfait !**

Si tu as des questions, n'hésite pas à ouvrir une issue. Happy coding! 👨‍💻👩‍💻
