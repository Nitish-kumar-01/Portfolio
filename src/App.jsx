import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { MessageSquarePlus, Terminal } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import ErrorBoundary from './components/ErrorBoundary';
import PixelGridBackdrop from './components/PixelGridBackdrop';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import DeveloperTerminal from './components/DeveloperTerminal';
import MessageModal from './components/MessageModal';
import SignatureIntro from './components/SignatureIntro';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ResumePage from './pages/ResumePage';
import NotFoundPage from './pages/NotFoundPage';
import { captureUtmParams } from './utils/analytics';

function AppShell() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [messageOpen, setMessageOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    captureUtmParams();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-canvas text-ink">
      <SignatureIntro />
      <PixelGridBackdrop />
      {!isHome && <Navbar onOpenCommand={() => setCommandOpen(true)} />}

      <ErrorBoundary>
        <div className="relative z-10 flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onOpenMessageModal={() => setMessageOpen(true)}
                  onOpenTerminal={() => setTerminalOpen(true)}
                  onOpenCommand={() => setCommandOpen(true)}
                />
              }
            />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </ErrorBoundary>

      {/* Floating Neo-Brutalist Quick Dock */}
      <div className="nb-card fixed bottom-4 right-4 z-30 hidden items-center gap-1.5 p-1.5 sm:flex print:hidden">
        <button
          type="button"
          onClick={() => setTerminalOpen(true)}
          className="inline-flex items-center gap-1.5 border border-line bg-elevated px-2.5 py-1.5 font-mono text-xs font-bold transition hover:border-[var(--tn-purple)]"
          style={{ color: 'var(--tn-purple)' }}
        >
          <Terminal className="h-3.5 w-3.5" />
          <span>Terminal</span>
        </button>
        <button
          type="button"
          onClick={() => setMessageOpen(true)}
          className="inline-flex items-center gap-1.5 border-2 px-3 py-1.5 font-mono text-xs font-bold uppercase text-black transition hover:opacity-90"
          style={{ borderColor: 'var(--tn-blue)', backgroundColor: 'var(--tn-blue)' }}
        >
          <MessageSquarePlus className="h-3.5 w-3.5" />
          <span>DM me</span>
        </button>
      </div>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      <DeveloperTerminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
      <MessageModal open={messageOpen} onClose={() => setMessageOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-zinc-950"
          >
            Skip to main content
          </a>
          <AppShell />
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}
