import React, { useEffect, useRef } from 'react';

/**
 * Composant Preview
 * Affiche le rendu HTML en temps réel dans un iframe avec TailwindCSS chargé via CDN
 *
 * @param {string} code - Le code HTML à afficher
 */
const Preview = ({ code }) => {
  const iframeRef = useRef(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    // Construire le document HTML complet avec Tailwind CDN
    const fullHTML = `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body {
      margin: 0;
      padding: 16px;
      font-family: system-ui, -apple-system, sans-serif;
    }
  </style>
</head>
<body>
  ${code}
</body>
</html>
    `;

    // Écrire le contenu dans l'iframe
    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write(fullHTML);
    iframeDoc.close();
  }, [code]);

  return (
    <div className="border-2 border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden bg-white">
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 text-sm font-semibold">
        👁️ Aperçu en direct
      </div>
      <div className="bg-gray-50 dark:bg-gray-900">
        <iframe
          ref={iframeRef}
          title="preview"
          className="w-full h-[300px] border-0 bg-white"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </div>
  );
};

export default Preview;
