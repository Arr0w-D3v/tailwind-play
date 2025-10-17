/**
 * Défis Tailwind CSS pour l'apprentissage progressif
 * Chaque défi contient :
 * - id : identifiant unique
 * - title : titre du challenge
 * - description : consigne détaillée
 * - initialCode : code HTML de départ
 * - requiredClasses : classes Tailwind à vérifier (array)
 * - hints : indices pour aider l'apprenant
 * - solution : code HTML de la solution optimale (optionnel)
 * - explanation : explication de la solution (optionnel)
 * - difficulty : niveau de difficulté ('facile', 'moyen', 'difficile')
 * - category : catégorie thématique
 */

export const challenges = [
  {
    id: 1,
    title: "🎯 Centrer du texte",
    description: "Centre le texte horizontalement en utilisant la classe appropriée de Tailwind.",
    difficulty: "facile",
    category: "Typography",
    initialCode: `<div class="h-32 bg-blue-100">
  <p>Bonjour TailwindCSS !</p>
</div>`,
    requiredClasses: ["text-center"],
    hints: [
      "Utilise la classe 'text-center' sur le div ou le paragraphe",
      "Pense à l'alignement du texte : left, center, right..."
    ],
    solution: `<div class="h-32 bg-blue-100 text-center">
  <p>Bonjour TailwindCSS !</p>
</div>`,
    explanation: "La classe 'text-center' applique 'text-align: center' pour centrer le texte horizontalement dans son conteneur."
  },
  {
    id: 2,
    title: "🎨 Changer la couleur du texte",
    description: "Mets le texte en bleu (text-blue-500) et rends-le gras.",
    difficulty: "facile",
    category: "Typography",
    initialCode: `<div class="p-4">
  <h1>Titre Important</h1>
</div>`,
    requiredClasses: ["text-blue-500", "font-bold"],
    hints: [
      "text-blue-500 pour la couleur bleue",
      "font-bold pour rendre le texte gras"
    ],
    solution: `<div class="p-4">
  <h1 class="text-blue-500 font-bold">Titre Important</h1>
</div>`,
    explanation: "La classe 'text-blue-500' applique une couleur bleue (niveau 500 de saturation), et 'font-bold' rend le texte en gras (font-weight: 700)."
  },
  {
    id: 3,
    title: "📦 Padding et Margin",
    description: "Ajoute un padding de 8 unités (p-8) et une marge extérieure de 4 unités (m-4) à la div.",
    difficulty: "facile",
    category: "Spacing",
    initialCode: `<div class="bg-green-200">
  <p>Espacement autour de moi !</p>
</div>`,
    requiredClasses: ["p-8", "m-4"],
    hints: [
      "p-8 ajoute du padding (espace intérieur)",
      "m-4 ajoute de la marge (espace extérieur)"
    ],
    solution: `<div class="bg-green-200 p-8 m-4">
  <p>Espacement autour de moi !</p>
</div>`,
    explanation: "Le padding (p-8) crée un espace intérieur de 2rem (32px), tandis que la marge (m-4) crée un espace extérieur de 1rem (16px)."
  },
  {
    id: 4,
    title: "🧭 Flexbox - Centrer verticalement et horizontalement",
    description: "Utilise Flexbox pour centrer le contenu à la fois horizontalement et verticalement.",
    difficulty: "moyen",
    category: "Layout",
    initialCode: `<div class="h-64 bg-purple-100">
  <p>Centre-moi complètement !</p>
</div>`,
    requiredClasses: ["flex", "items-center", "justify-center"],
    hints: [
      "flex active le mode flexbox",
      "items-center centre verticalement",
      "justify-center centre horizontalement"
    ],
    solution: `<div class="h-64 bg-purple-100 flex items-center justify-center">
  <p>Centre-moi complètement !</p>
</div>`,
    explanation: "Flexbox est un système de layout puissant. 'flex' active le mode flexbox, 'items-center' aligne les éléments sur l'axe transversal (vertical), et 'justify-center' les centre sur l'axe principal (horizontal)."
  },
  {
    id: 5,
    title: "🌈 Bordures et Arrondis",
    description: "Ajoute une bordure de 2px (border-2), une couleur de bordure rouge (border-red-500) et des coins arrondis (rounded-lg).",
    difficulty: "facile",
    category: "Borders",
    initialCode: `<div class="p-4 bg-yellow-100">
  <p>Mets-moi une belle bordure !</p>
</div>`,
    requiredClasses: ["border-2", "border-red-500", "rounded-lg"],
    hints: [
      "border-2 pour l'épaisseur",
      "border-red-500 pour la couleur",
      "rounded-lg pour les coins arrondis"
    ],
    solution: `<div class="p-4 bg-yellow-100 border-2 border-red-500 rounded-lg">
  <p>Mets-moi une belle bordure !</p>
</div>`,
    explanation: "'border-2' crée une bordure de 2px, 'border-red-500' lui donne une couleur rouge, et 'rounded-lg' arrondit les coins avec un rayon de 0.5rem (8px)."
  },
  {
    id: 6,
    title: "📐 Grid Layout",
    description: "Crée une grille avec 3 colonnes (grid-cols-3) et un espacement de 4 unités entre les éléments (gap-4).",
    difficulty: "moyen",
    category: "Layout",
    initialCode: `<div class="bg-gray-100 p-4">
  <div class="bg-blue-300 p-2">1</div>
  <div class="bg-blue-300 p-2">2</div>
  <div class="bg-blue-300 p-2">3</div>
  <div class="bg-blue-300 p-2">4</div>
  <div class="bg-blue-300 p-2">5</div>
  <div class="bg-blue-300 p-2">6</div>
</div>`,
    requiredClasses: ["grid", "grid-cols-3", "gap-4"],
    hints: [
      "grid active le mode grid",
      "grid-cols-3 crée 3 colonnes",
      "gap-4 ajoute l'espacement"
    ],
    solution: `<div class="bg-gray-100 p-4 grid grid-cols-3 gap-4">
  <div class="bg-blue-300 p-2">1</div>
  <div class="bg-blue-300 p-2">2</div>
  <div class="bg-blue-300 p-2">3</div>
  <div class="bg-blue-300 p-2">4</div>
  <div class="bg-blue-300 p-2">5</div>
  <div class="bg-blue-300 p-2">6</div>
</div>`,
    explanation: "CSS Grid est parfait pour les layouts en 2D. 'grid' active le mode grid, 'grid-cols-3' crée 3 colonnes égales, et 'gap-4' ajoute 1rem d'espacement entre les cellules."
  },
  {
    id: 7,
    title: "🖱️ Effet Hover",
    description: "Ajoute un effet au survol : le fond passe en rose (hover:bg-pink-500) et le texte en blanc (hover:text-white).",
    difficulty: "moyen",
    category: "Interactivity",
    initialCode: `<button class="bg-gray-200 text-gray-800 px-6 py-2 rounded">
  Survole-moi !
</button>`,
    requiredClasses: ["hover:bg-pink-500", "hover:text-white"],
    hints: [
      "hover:bg-pink-500 change la couleur de fond au survol",
      "hover:text-white change la couleur du texte au survol"
    ],
    solution: `<button class="bg-gray-200 text-gray-800 px-6 py-2 rounded hover:bg-pink-500 hover:text-white">
  Survole-moi !
</button>`,
    explanation: "Les variants 'hover:' permettent d'appliquer des styles au survol. Tailwind génère automatiquement les règles CSS :hover pour créer des interactions fluides."
  },
  {
    id: 8,
    title: "📱 Responsive Design",
    description: "Fais que le texte soit petit par défaut (text-sm), moyen sur tablettes (md:text-lg) et grand sur desktop (lg:text-2xl).",
    difficulty: "moyen",
    category: "Responsive",
    initialCode: `<div class="p-8 bg-indigo-100">
  <p>Je change de taille selon l'écran !</p>
</div>`,
    requiredClasses: ["text-sm", "md:text-lg", "lg:text-2xl"],
    hints: [
      "text-sm pour mobile",
      "md:text-lg pour tablette",
      "lg:text-2xl pour desktop"
    ],
    solution: `<div class="p-8 bg-indigo-100">
  <p class="text-sm md:text-lg lg:text-2xl">Je change de taille selon l'écran !</p>
</div>`,
    explanation: "Tailwind utilise une approche mobile-first. Les breakpoints 'md:' (768px) et 'lg:' (1024px) permettent d'adapter les styles selon la taille d'écran."
  },
  {
    id: 9,
    title: "🎭 Ombres et Transitions",
    description: "Ajoute une ombre (shadow-lg), une transition (transition) et un effet de transformation au survol (hover:scale-110).",
    difficulty: "difficile",
    category: "Effects",
    initialCode: `<div class="bg-teal-400 w-32 h-32 rounded-xl flex items-center justify-center text-white font-bold">
  Carte
</div>`,
    requiredClasses: ["shadow-lg", "transition", "hover:scale-110"],
    hints: [
      "shadow-lg pour une grande ombre",
      "transition pour animer les changements",
      "hover:scale-110 pour agrandir au survol"
    ],
    solution: `<div class="bg-teal-400 w-32 h-32 rounded-xl flex items-center justify-center text-white font-bold shadow-lg transition hover:scale-110">
  Carte
</div>`,
    explanation: "'shadow-lg' ajoute une ombre portée, 'transition' active les transitions CSS pour animer les changements, et 'hover:scale-110' agrandit l'élément de 110% au survol pour un effet élégant."
  },
  {
    id: 10,
    title: "🏆 Challenge Final : Carte Complète",
    description: "Crée une belle carte avec : padding (p-6), fond blanc (bg-white), coins arrondis (rounded-2xl), ombre (shadow-xl), bordure (border), et effet hover (hover:shadow-2xl transition).",
    difficulty: "difficile",
    category: "Advanced",
    initialCode: `<div>
  <h2>Produit Premium</h2>
  <p>Description du produit incroyable qui va changer votre vie !</p>
  <button>Acheter</button>
</div>`,
    requiredClasses: ["p-6", "bg-white", "rounded-2xl", "shadow-xl", "border", "hover:shadow-2xl", "transition"],
    hints: [
      "Combine toutes les techniques apprises",
      "N'oublie pas le hover effect !",
      "Assure-toi d'avoir tous les éléments visuels"
    ],
    solution: `<div class="p-6 bg-white rounded-2xl shadow-xl border hover:shadow-2xl transition">
  <h2>Produit Premium</h2>
  <p>Description du produit incroyable qui va changer votre vie !</p>
  <button>Acheter</button>
</div>`,
    explanation: "Ce challenge combine padding, background, bordures arrondies, ombres, bordure, et un effet hover avec transition. C'est un pattern très courant pour créer des cartes élégantes et interactives."
  },
  {
    id: 11,
    title: "🎨 Dégradé de couleurs",
    description: "Crée un fond avec un dégradé allant du bleu au violet (bg-gradient-to-r from-blue-500 to-purple-600).",
    difficulty: "moyen",
    category: "Colors",
    initialCode: `<div class="h-32 flex items-center justify-center">
  <p class="text-white font-bold">Dégradé magnifique</p>
</div>`,
    requiredClasses: ["bg-gradient-to-r", "from-blue-500", "to-purple-600"],
    hints: [
      "bg-gradient-to-r crée un dégradé de gauche à droite",
      "from-blue-500 définit la couleur de départ",
      "to-purple-600 définit la couleur d'arrivée"
    ],
    solution: `<div class="h-32 flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
  <p class="text-white font-bold">Dégradé magnifique</p>
</div>`,
    explanation: "Les dégradés Tailwind utilisent 'bg-gradient-to-{direction}' avec 'from-{color}' et 'to-{color}'. Directions possibles : r (right), l (left), t (top), b (bottom), br, bl, tr, tl."
  },
  {
    id: 12,
    title: "📏 Largeur et hauteur personnalisées",
    description: "Définis une largeur de 64 unités (w-64) et une hauteur de 48 unités (h-48) pour la div.",
    difficulty: "facile",
    category: "Sizing",
    initialCode: `<div class="bg-indigo-300 flex items-center justify-center">
  <span class="text-white font-bold">Boîte redimensionnée</span>
</div>`,
    requiredClasses: ["w-64", "h-48"],
    hints: [
      "w-64 définit la largeur (16rem / 256px)",
      "h-48 définit la hauteur (12rem / 192px)"
    ],
    solution: `<div class="bg-indigo-300 flex items-center justify-center w-64 h-48">
  <span class="text-white font-bold">Boîte redimensionnée</span>
</div>`,
    explanation: "Les classes de sizing suivent l'échelle de Tailwind : w-{size} pour width et h-{size} pour height. Les nombres représentent des multiples de 0.25rem (4px)."
  },
  {
    id: 13,
    title: "🔤 Transformation de texte",
    description: "Mets le texte en majuscules (uppercase), avec un espacement entre lettres (tracking-wide), et aligné à droite (text-right).",
    difficulty: "moyen",
    category: "Typography",
    initialCode: `<div class="bg-gray-100 p-8">
  <p>Texte stylisé</p>
</div>`,
    requiredClasses: ["uppercase", "tracking-wide", "text-right"],
    hints: [
      "uppercase transforme le texte en majuscules",
      "tracking-wide augmente l'espacement entre les lettres",
      "text-right aligne le texte à droite"
    ],
    solution: `<div class="bg-gray-100 p-8">
  <p class="uppercase tracking-wide text-right">Texte stylisé</p>
</div>`,
    explanation: "Les transformations de texte incluent : uppercase, lowercase, capitalize. Le tracking contrôle le letter-spacing (tighter, tight, normal, wide, wider, widest)."
  },
  {
    id: 14,
    title: "🌓 Mode sombre avec Dark Mode",
    description: "Fais que le fond soit blanc en mode clair (bg-white) et gris foncé en mode sombre (dark:bg-gray-800), avec du texte noir (text-gray-900) qui devient blanc en mode sombre (dark:text-white).",
    difficulty: "difficile",
    category: "Dark Mode",
    initialCode: `<div class="p-8">
  <h2>Contenu adaptable</h2>
  <p>Ce texte s'adapte au mode sombre !</p>
</div>`,
    requiredClasses: ["bg-white", "dark:bg-gray-800", "text-gray-900", "dark:text-white"],
    hints: [
      "Utilise dark: comme préfixe pour les styles en mode sombre",
      "bg-white pour le fond clair, dark:bg-gray-800 pour le fond sombre",
      "text-gray-900 pour texte clair, dark:text-white pour texte sombre"
    ],
    solution: `<div class="p-8 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
  <h2>Contenu adaptable</h2>
  <p>Ce texte s'adapte au mode sombre !</p>
</div>`,
    explanation: "Le variant 'dark:' permet de définir des styles spécifiques au mode sombre. Il faut que la classe 'dark' soit présente sur un parent (généralement <html>) pour l'activer."
  },
  {
    id: 15,
    title: "🎯 Position absolue et relative",
    description: "Crée un badge positionné en absolu (absolute) en haut à droite (top-2 right-2) dans un conteneur en position relative (relative).",
    difficulty: "difficile",
    category: "Positioning",
    initialCode: `<div class="w-64 h-32 bg-blue-200 rounded-lg p-4">
  <p>Carte avec badge</p>
  <span class="bg-red-500 text-white px-2 py-1 rounded-full text-xs">Nouveau</span>
</div>`,
    requiredClasses: ["relative", "absolute", "top-2", "right-2"],
    hints: [
      "Le conteneur parent doit avoir 'relative'",
      "Le badge doit avoir 'absolute'",
      "Utilise 'top-2' et 'right-2' pour positionner le badge"
    ],
    solution: `<div class="w-64 h-32 bg-blue-200 rounded-lg p-4 relative">
  <p>Carte avec badge</p>
  <span class="bg-red-500 text-white px-2 py-1 rounded-full text-xs absolute top-2 right-2">Nouveau</span>
</div>`,
    explanation: "La position 'relative' crée un contexte de positionnement. Les éléments en 'absolute' se positionnent par rapport au premier parent avec position relative/absolute/fixed."
  }
];
