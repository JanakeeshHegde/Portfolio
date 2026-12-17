import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, Terminal as TerminalIcon } from 'lucide-react';
import { terminalPresets } from '../../data/portfolio';

export const Terminal = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([
    'Janakeesh Hegde — Interactive Developer Shell',
    'Type "help" to inspect verified profile commands.',
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (rawCommand: string) => {
    const cmd = rawCommand.toLowerCase().trim();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const next = [...history, `> ${rawCommand.trim()}`];
    if (cmd in terminalPresets) {
      next.push(terminalPresets[cmd]);
    } else {
      next.push(`Unknown command "${cmd}". Type "help" for available commands.`);
    }
    setHistory(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const quickCommands = ['whoami', 'experience', 'clients', 'skills'];

  return (
    <div className="w-full luxury-surface rounded-2xl overflow-hidden">
      <div className="bg-navy px-4 py-3 flex items-center justify-between border-b border-hairline">
        <div className="flex items-center gap-2.5">
          <TerminalIcon size={15} className="text-electric" aria-hidden="true" />
          <span className="text-xs font-mono text-silver">
            janakeesh@portfolio:~
          </span>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-muted/45" />
          <span className="w-2.5 h-2.5 rounded-full bg-silver/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-ice/60" />
        </div>
      </div>

      <div
        ref={scrollRef}
        className="p-5 h-56 overflow-y-auto font-mono text-xs sm:text-sm space-y-2 text-platinum bg-obsidian/70"
        aria-live="polite"
      >
        {history.map((line, i) => (
          <div
            key={i}
            className={
              line.startsWith('>')
                ? 'text-ice'
                : 'text-silver leading-relaxed'
            }
          >
            {line}
          </div>
        ))}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <ChevronRight size={14} className="text-electric shrink-0" aria-hidden="true" />
          <label htmlFor="portfolio-terminal-input" className="sr-only">
            Terminal command input
          </label>
          <input
            id="portfolio-terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type help, skills, clients..."
            className="flex-1 bg-transparent border-none outline-none text-platinum placeholder:text-muted"
            spellCheck={false}
            autoComplete="off"
          />
        </form>
      </div>

      <div className="px-4 py-2.5 bg-navy border-t border-hairline flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-mono text-muted mr-1">Quick:</span>
        {quickCommands.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-surface border border-hairline text-silver hover:border-electric/50 hover:text-platinum transition-colors cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
};
