const config = {
  plugins: {
    // Utilisez la syntaxe complète pour éviter le conflit dans votre environnement Next.js/Turbopack
    "@tailwindcss/postcss": {}, 
    // Autoprefixer est toujours nécessaire pour garantir la compatibilité des navigateurs
    autoprefixer: {}, 
  },
};

export default config;