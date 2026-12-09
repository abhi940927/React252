import { RotateCcw, Terminal as TerminalIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

const TERMINAL_LINES = [
  { type: 'cmd', text: '$ npx lpu-react252 --summary' },
  { type: 'meta', label: 'University ', value: 'Lovely Professional University (LPU)' },
  { type: 'meta', label: 'Subject    ', value: 'React252' },
  { type: 'meta', label: 'Faculty    ', value: 'Ms. Anzah Basir ❤️' },
  { type: 'meta', label: 'Semester   ', value: 'August 2026 – December 09, 2026' },
  { type: 'meta', label: 'Status     ', value: 'Completed · Memories Saved Forever' },
  { type: 'cmd', text: '$ cat gratitude_message.txt' },
  {
    type: 'msg',
    text: 'Dear Ma’am Anzah Basir, thank you for five unforgettable months of learning, debugging, and inspiring us to become confident React developers.',
  },
  {
    type: 'highlight',
    text: '>> Output: "The semester ends here, but our journey as developers continues." ❤️',
  },
];

export default function FarewellTerminal() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      setVisibleCount(current);
      if (current >= TERMINAL_LINES.length) {
        clearInterval(interval);
      }
    }, 340);

    return () => clearInterval(interval);
  }, [runKey]);

  const handleReplay = () => {
    setVisibleCount(0);
    setRunKey((k) => k + 1);
  };

  return (
    <div className="farewell-terminal-wrap">
      <div className="farewell-terminal">
        {/* Terminal Window Bar */}
        <div className="terminal-topbar">
          <div className="terminal-dots" aria-hidden="true">
            <span className="t-dot t-red" />
            <span className="t-dot t-yellow" />
            <span className="t-dot t-green" />
          </div>

          <div className="terminal-title font-mono">
            <TerminalIcon size={13} />
            <span>react252@lpu — farewell.sh</span>
          </div>

          <button
            type="button"
            onClick={handleReplay}
            className="terminal-replay-btn font-mono"
            title="Replay terminal output"
          >
            <RotateCcw size={12} />
            <span>Replay</span>
          </button>
        </div>

        {/* Terminal Body */}
        <div className="terminal-body font-mono">
          {TERMINAL_LINES.slice(0, visibleCount).map((line, i) => {
            if (line.type === 'cmd') {
              return (
                <div key={i} className="t-line t-cmd">
                  {line.text}
                </div>
              );
            }
            if (line.type === 'meta') {
              return (
                <div key={i} className="t-line t-meta">
                  <span className="t-key">{line.label}:</span>{' '}
                  <span className="t-val">{line.value}</span>
                </div>
              );
            }
            if (line.type === 'highlight') {
              return (
                <div key={i} className="t-line t-highlight">
                  {line.text}
                </div>
              );
            }
            return (
              <div key={i} className="t-line t-msg">
                {line.text}
              </div>
            );
          })}

          <div className="t-cursor-line">
            <span className="t-prompt">$</span>
            <span className="t-cursor" />
          </div>
        </div>
      </div>
    </div>
  );
}
