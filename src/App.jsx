import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { MessageSquarePlus, Terminal } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import ErrorBoundary from './components/ErrorBoundary';
import PixelGridBackdrop from './components/PixelGridBackdrop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import DeveloperTerminal from './components/DeveloperTerminal';
import MessageModal from './components/MessageModal';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ResumePage from './pages/ResumePage';
import NotFoundPage from './pages/NotFoundPage';
import { captureUtmParams } from './utils/analytics';

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [messageOpen, setMessageOpen] = useState(false);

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
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-zinc-950"
          >
            Skip to main content
          </a>
          <div className="relative flex min-h-screen flex-col bg-canvas text-ink">
            <PixelGridBackdrop />
            <Navbar onOpenCommand={() => setCommandOpen(true)} />
            <ErrorBoundary>
              <div className="relative z-10 flex-1">
                <Routes>
                  <Route
                    path="/"
                    element={
                      <HomePage
                        onOpenMessageModal={() => setMessageOpen(true)}
                        onOpenTerminal={() => setTerminalOpen(true)}
                      />
                    }
                  />
                  <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                  <Route path="/resume" element={<ResumePage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </div>
            </ErrorBoundary>
            <Footer onOpenTerminal={() => setTerminalOpen(true)} />

            {/* Floating Quick Developer Dock */}
            <div className="fixed bottom-4 right-4 z-30 hidden items-center gap-2 rounded-2xl border border-strong bg-surface/90 p-1.5 shadow-2xl backdrop-blur-xl sm:flex print:hidden">
              <button
                type="button"
                onClick={() => setTerminalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-xs text-accent transition hover:bg-elevated"
              >
                <Terminal className="h-3.5 w-3.5" />
                <span>Terminal</span>
              </button>
              <button
                type="button"
                onClick={() => setMessageOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-cyan-400"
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
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}
