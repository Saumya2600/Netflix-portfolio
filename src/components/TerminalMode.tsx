import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTerminal, FaTimes } from 'react-icons/fa';
import { trackClick } from '../utils/analytics';
import './TerminalMode.css';

interface Line {
  type: 'in' | 'out' | 'error';
  text: string;
}

const pageCommands: Record<string, { to: string; message: string; label: string }> = {
  home: { to: '/', message: 'Opening home.', label: 'home' },
  projects: { to: '/projects', message: 'Opening projects and case studies.', label: 'projects and case studies' },
  skills: { to: '/skills', message: 'Opening skills.', label: 'skills' },
  experience: { to: '/work-experience', message: 'Opening work experience.', label: 'work experience' },
  certifications: { to: '/certifications', message: 'Opening certifications.', label: 'certifications' },
  contact: { to: '/contact-me', message: 'Opening contact.', label: 'contact' },
  blogs: { to: '/blogs', message: 'Opening blogs.', label: 'blogs' },
  music: { to: '/music', message: 'Opening music.', label: 'music' },
  reading: { to: '/reading', message: 'Opening reading.', label: 'reading' }
};

const helpText = [
  'Commands:',
  '  home            go to the home page',
  '  projects        projects and case studies',
  '  skills          skills',
  '  experience      work experience and education',
  '  certifications  certifications',
  '  contact         contact details',
  '  blogs           blogs and my post',
  '  music           music',
  '  reading         reading',
  '  resume          open the resume PDF in a new tab',
  '  clear           clear the screen',
  '  exit            close the terminal',
  'Tip: press Ctrl+K (or Cmd+K) to open or close the terminal.'
].join('\n');

const WELCOME: Line[] = [
  { type: 'out', text: 'Saumya Shah portfolio terminal.' },
  { type: 'out', text: 'Type help to see the list of commands.' }
];

const TerminalMode: React.FC = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<Line[]>(WELCOME);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  const close = () => setOpen(false);

  // Open and close from the keyboard. Esc closes.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((value) => !value);
      } else if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Focus the input on open, stop page scroll while open, and give focus back on close.
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      window.setTimeout(() => inputRef.current?.focus(), 0);
    } else {
      document.body.style.overflow = '';
      if (wasOpen.current) triggerRef.current?.focus();
    }
    wasOpen.current = open;
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Keep the newest line in view.
  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines, open]);

  const print = (text: string, type: Line['type'] = 'out') => {
    setLines((current) => [...current, ...text.split('\n').map((part) => ({ type, text: part }))]);
  };

  const run = (raw: string) => {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    setLines((current) => [...current, { type: 'in', text: raw.trim() }]);
    setHistory((current) => [...current, raw.trim()]);
    setHistoryIndex(-1);

    if (command === 'clear') {
      setLines(WELCOME);
      return;
    }
    if (command === 'help') {
      print(helpText);
      return;
    }
    if (command === 'exit' || command === 'close' || command === 'quit') {
      close();
      return;
    }
    if (command === 'resume' || command === 'resume pdf' || command === 'cv') {
      trackClick('terminal_resume');
      window.open('/resume.pdf', '_blank', 'noopener');
      print('Opening resume.pdf in a new tab.');
      return;
    }
    const page = pageCommands[command];
    if (page) {
      trackClick('terminal_command', { command });
      print(page.message);
      navigate(page.to);
      close();
      return;
    }
    print(`Command not found: ${raw.trim()}. Type help for the list.`, 'error');
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    run(input);
    setInput('');
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    if (history.length === 0) return;
    event.preventDefault();
    let next: number;
    if (event.key === 'ArrowUp') {
      next = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
    } else {
      next = historyIndex < 0 ? -1 : Math.min(history.length - 1, historyIndex + 1);
    }
    setHistoryIndex(next);
    setInput(next < 0 ? '' : history[next]);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="terminal-fab"
        onClick={() => setOpen(true)}
        aria-label="Open terminal mode. Shortcut: Control or Command plus K"
        title="Terminal mode (Ctrl+K)"
      >
        <FaTerminal aria-hidden="true" />
      </button>

      {open && (
        <div className="terminal-backdrop" onClick={close}>
          <div
            className="terminal"
            role="dialog"
            aria-modal="true"
            aria-label="Terminal mode"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="terminal-head">
              <span className="terminal-title">saumya@portfolio: ~</span>
              <button
                type="button"
                className="terminal-close"
                onClick={close}
                aria-label="Close terminal"
              >
                <FaTimes aria-hidden="true" />
              </button>
            </div>
            <div className="terminal-body" ref={bodyRef} aria-live="polite">
              {lines.map((line, index) => (
                <p key={index} className={`terminal-line terminal-${line.type}`}>
                  {line.type === 'in' ? `$ ${line.text}` : line.text}
                </p>
              ))}
            </div>
            <form className="terminal-form" onSubmit={submit}>
              <label className="terminal-prompt" htmlFor="terminal-input">
                $
              </label>
              <input
                id="terminal-input"
                ref={inputRef}
                className="terminal-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onInputKeyDown}
                autoComplete="off"
                spellCheck={false}
                aria-label="Terminal command. Type help for the list."
              />
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default TerminalMode;
