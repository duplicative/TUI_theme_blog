import { useState, useEffect } from 'react';

interface TerminalHeaderProps {
  title: string;
  subtitle?: string;
}

export default function TerminalHeader({ title, subtitle }: TerminalHeaderProps) {
  const [displayedTitle, setDisplayedTitle] = useState('');
  const [cursorIndex, setCursorIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    // Typing effect for the title
    if (cursorIndex < title.length) {
      const timeout = setTimeout(() => {
        setDisplayedTitle(prev => prev + title[cursorIndex]);
        setCursorIndex(cursorIndex + 1);
      }, 80);
      return () => clearTimeout(timeout);
    }
  }, [title, cursorIndex]);

  useEffect(() => {
    // Cursor blinking effect
    const interval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="border-b border-green-900/30 pb-4 mb-6">
      <div className="flex items-center">
        <h1 className="text-2xl font-bold text-green-400">
          {displayedTitle}
          <span className={`inline-block w-2 h-5 bg-green-500 ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'}`}></span>
          <span className="invisible">{title.substring(cursorIndex)}</span>
        </h1>
      </div>
      {subtitle && (
        <p className="text-green-300/70 mt-2">{subtitle}</p>
      )}
    </div>
  );
}
