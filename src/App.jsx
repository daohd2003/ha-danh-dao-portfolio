import { useEffect } from 'react';
import { AppProvider } from './contexts/AppContext';
import Navbar from './components/Navbar';
import TerminalHero from './components/TerminalHero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import GitHubHeatmap from './components/GitHubHeatmap';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const easterEgg = `
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   Hello Tech Lead,                                            ║
║                                                               ║
║   If you are reading this, my architecture caught your eye.  ║
║   Let's talk!                                                 ║
║                                                               ║
║   📧 Email: daoha20102003@gmail.com                           ║
║   📱 Phone: +84 347 350 184                                   ║
║   💻 GitHub: github.com/daohd2003                             ║
║   🌐 Portfolio: frecs.site                                    ║
║                                                               ║
║   Stack: C# | .NET 8 | ASP.NET Core | SQL Server | Docker    ║
║   Architecture: N-Layer | Repository Pattern | DI | SOLID    ║
║                                                               ║
║   Status: Ready for new challenges                           ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
    `;

    console.log('%c' + easterEgg, 'color: #39d353; font-family: monospace; font-size: 12px;');
    console.log('%c🚀 Built with React + Vite + Tailwind CSS + Framer Motion', 'color: #61dafb; font-weight: bold;');
    console.log('%c⚡ Optimized for performance and developer experience', 'color: #fbbf24; font-weight: bold;');
  }, []);

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-900">
        <Navbar />
        <main>
          <TerminalHero />
          <About />
          <Experience />
          <Projects />
          <GitHubHeatmap />
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
}

export default App;
