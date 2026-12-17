import { HashRouter, Route, Routes } from 'react-router-dom';
import { SpoilerProvider } from './lib/spoiler';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { RegionsPage } from './pages/RegionsPage';
import { PantheonPage } from './pages/PantheonPage';
import { CharactersPage } from './pages/CharactersPage';
import { TimelinePage } from './pages/TimelinePage';
import { SessionsPage } from './pages/SessionsPage';
import { HomebrewPage } from './pages/HomebrewPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { CookbookPage } from './pages/CookbookPage';
import { CalendarPage } from './pages/CalendarPage';

// HashRouter garante 100% de compatibilidade estática no GitHub Pages e Cloudflare Pages
// sem precisar de regras de rewrite no servidor.
export function App() {
  return (
    <SpoilerProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/regioes" element={<RegionsPage />} />
            <Route path="/panteao" element={<PantheonPage />} />
            <Route path="/personagens" element={<CharactersPage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/sessoes" element={<SessionsPage />} />
            <Route path="/homebrew" element={<HomebrewPage />} />
            <Route path="/documentos" element={<DocumentsPage />} />
            <Route path="/cookbook" element={<CookbookPage />} />
            <Route path="/calendario" element={<CalendarPage />} />
          </Routes>
        </Layout>
      </HashRouter>
    </SpoilerProvider>
  );
}

export default App;
