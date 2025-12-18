// Nous essayons à nouveau les chemins relatifs standards, 
// mais en simplifiant l'importation du composant.

// 1. Importation du CSS global (app/globals.css)
import './globals.css' 

// 2. Importation du composant Navbar (app/components/Navbar.tsx)
// Nous omettons l'extension .tsx
import Navbar from '@/components/Navbar'; 

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        {/* Placez le composant Navbar au-dessus du contenu de la page ({children}) */}
        <Navbar />
        
        {/* children représente le contenu spécifique de chaque page (page.tsx) */}
        <main>
            {children}
        </main>
      </body>
    </html>
  );
}