import { useEffect, useRef, useState } from 'react';
import { Terminal, X } from 'lucide-react';
import portfolio from '../data/portfolio.json';

const HELP_TEXT = [
  'Available commands:',
  '  whoami      — Identity, college & availability',
  '  experience  — Beckkon Systems internship & PORs',
  '  projects    — Featured projects (ShopForge, ChatVista, SchedViz)',
  '  cp          — Competitive programming ratings & Flipkart GRID 8.0',
  '  skills      — Technical stack summary',
  '  contact     — Email, GitHub & LinkedIn',
  '  clear       — Clear terminal output',
];

function runCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];

  if (cmd === 'help') return HELP_TEXT;
  if (cmd === 'whoami') {
    return [
      `${portfolio.identity.name} — ${portfolio.identity.roleLine}`,
      `Education: ${portfolio.education[0].institute} (${portfolio.education[0].score}, ${portfolio.education[0].period})`,
      `Status: ${portfolio.identity.availability.statusText}`,
    ];
  }
  if (cmd === 'experience') {
    const exp = portfolio.experience[0];
    return [
      `${exp.company} | ${exp.role} (${exp.period}) — ${exp.project}`,
      ...exp.bullets.slice(0, 3).map((b) => `  • ${b}`),
    ];
  }
  if (cmd === 'projects') {
    return portfolio.projects.map(
      (p) => `  • ${p.name} (${p.year}) — ${p.subtitle} [${p.tech.slice(0, 4).join(', ')}]`
    );
  }
  if (cmd === 'cp') {
    return portfolio.achievements.map((a) => `  • ${a.title}: ${a.detail}`);
  }
  if (cmd === 'skills') {
    return portfolio.skills.map((s) => `  ${s.group}: ${s.items.join(', ')}`);
  }
  if (cmd === 'contact') {
    return [
      `Email:    ${portfolio.identity.email}`,
      `GitHub:   ${portfolio.identity.links.github}`,
      `LinkedIn: ${portfolio.identity.links.linkedin}`,
    ];
  }

  return [`Command not found: "${cmd}". Type "help" for available commands.`];
}

export default function DeveloperTerminal({ open, onClose }) {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState([
    'nitish@iitbhu:~$ Welcome to NitishOS interactive terminal.',
    'Type "help" to inspect resume, projects, or CP ratings.',
  ]);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines, open]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    const output = runCommand(trimmed);
    setLines((prev) => [...prev, `nitish@iitbhu:~$ ${trimmed}`, ...output]);
    setInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive developer terminal"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-cyan-500/35 bg-zinc-950 text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900 px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
            <Terminal className="h-4 w-4" />
            <span>nitish@iitbhu: ~/portfolio</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="rounded-md p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="h-72 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
          {lines.map((line, i) => (
            <div
              key={i}
              className={
                line.startsWith('nitish@iitbhu:~$')
                  ? 'mt-1.5 font-semibold text-cyan-300'
                  : 'text-zinc-300'
              }
            >
              {line}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-white/10 bg-zinc-900/70 px-4 py-3 font-mono text-xs"
        >
          <span className="font-semibold text-emerald-400">$</span>
          <input
            autoFocus
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Try: whoami, cp, projects, experience, help..."
            className="w-full bg-transparent text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
