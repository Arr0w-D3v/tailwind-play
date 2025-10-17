# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Tailwind Play Game** - An interactive educational application for learning TailwindCSS through progressive challenges. Built with React 19, Vite 7, and TailwindCSS v4. The application features a code editor with live preview and automatic validation system.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (typically runs on http://localhost:5173)
npm run dev

# Build for production
npm run build

# Lint the codebase
npm run lint

# Preview production build
npm run preview
```

## Architecture & Key Concepts

### Application State Management

The app is structured around three main game states managed in [App.jsx](src/App.jsx):
- `home`: Welcome screen with game instructions
- `playing`: Active challenge gameplay
- `completed`: End screen showing final score

**Persistence**: Progress (challenge index, score) and dark mode preference are automatically saved to `localStorage` and restored on app load.

### Challenge System

Challenges are defined in [src/data/challenges.js](src/data/challenges.js). Each challenge object contains:
- `id`: Unique identifier
- `title`: Challenge name
- `description`: Instructions for the user
- `initialCode`: Starting HTML code
- `requiredClasses`: Array of Tailwind classes that must be present in the code
- `hints`: Array of hint strings to help users

**Validation Logic**: The solution checker in [ChallengeCard.jsx](src/components/ChallengeCard.jsx:22-44) performs simple string matching to verify all `requiredClasses` are present in the user's code.

### Component Architecture

**ChallengeCard** ([src/components/ChallengeCard.jsx](src/components/ChallengeCard.jsx))
- Main container for each challenge
- Manages code state and validation results
- Coordinates between CodeEditor and Preview components
- Handles success/failure feedback and audio effects

**CodeEditor** ([src/components/CodeEditor.jsx](src/components/CodeEditor.jsx))
- Wrapper around `@uiw/react-codemirror`
- Configured with HTML language support via `@codemirror/lang-html`
- Uses dark theme with full editor features (line numbers, bracket matching, autocompletion)

**Preview** ([src/components/Preview.jsx](src/components/Preview.jsx))
- Renders user's HTML code in a sandboxed iframe
- Dynamically injects TailwindCSS via CDN (`https://cdn.tailwindcss.com`)
- Updates in real-time as code changes

### TailwindCSS v4 Setup

- PostCSS configuration: [postcss.config.js](postcss.config.js) uses `@tailwindcss/postcss` plugin
- Styles imported in [src/index.css](src/index.css)
- Preview iframe loads Tailwind independently via CDN to ensure consistent rendering

### File Extensions

The codebase mixes `.jsx` (components) and `.tsx` (entry point) files. Main components use `.jsx` without TypeScript.

## Adding New Challenges

To add a challenge, append a new object to the `challenges` array in [src/data/challenges.js](src/data/challenges.js):

```javascript
{
  id: 11,
  title: "Challenge Title",
  description: "What the user needs to do",
  initialCode: `<div>Starting HTML</div>`,
  requiredClasses: ["class-1", "class-2"],
  hints: ["Hint 1", "Hint 2"]
}
```

The validation system checks for exact string matches of class names in the code.

## Important Implementation Details

- **Success Sound**: [ChallengeCard.jsx](src/components/ChallengeCard.jsx:49-64) uses Web Audio API to generate a success sound effect
- **Dark Mode**: Controlled via Tailwind's `dark:` variant and the `dark` class on `document.documentElement`
- **Responsive Design**: Uses Tailwind's responsive utilities (`md:`, `lg:`) for mobile-first layout
- **Animations**: Custom CSS animations defined in [src/index.css](src/index.css) for transitions and effects
