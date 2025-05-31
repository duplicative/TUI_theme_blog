import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Coffee, Maximize2, Minimize2, Terminal, X } from 'lucide-react';

interface TerminalLayoutProps {
  children: React.ReactNode;
}

export default function TerminalLayout({ children }: TerminalLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [command, setCommand] = useState('');
  const [minimized, setMinimized] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [loadingText, setLoadingText] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);

  // Blink the cursor
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Handle current path
  useEffect(() => {
    const path = location.pathname.replace('/', '');
    if (path) {
      setLoadingText(`Loading ${path}...`);
      setTimeout(() => {
        setLoadingText('');
      }, 500);
    }
  }, [location.pathname]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;
    
    setHistory(prev => [...prev, command]);
    setHistoryIndex(-1);
    
    const cmd = command.toLowerCase().trim();
    setCommand('');
    
    // Process commands
    if (['home', 'blog', 'articles', 'feedz', 'posty'].includes(cmd)) {
      navigate(`/${cmd}`);
    } else if (cmd === 'clear') {
      // Just clear the command, done by resetting
    } else if (cmd === 'help') {
      alert('Available commands: home, blog, articles, feedz, clear, help');
    } else {
      alert(`Command not found: ${cmd}. Type "help" for available commands.`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setCommand(history[history.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setCommand(history[history.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setCommand('');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-green-500 font-mono p-0 flex justify-center items-center">
      <div className={`bg-[#1A1A1A] border border-green-700/40 rounded-md shadow-xl transition-all max-w-4xl w-full mx-auto overflow-hidden ${minimized ? 'h-12' : 'h-[80vh]'}`}>
        {/* Terminal header */}
        <div className="bg-[#0D0D0D] border-b border-green-900/40 px-4 py-2 flex justify-between items-center">
          <div className="flex items-center">
            <Terminal size={18} className="mr-2" />
            <span className="text-sm font-semibold">terminal@cyberblog ~ {location.pathname}</span>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={() => setMinimized(!minimized)} 
              className="p-1 hover:bg-green-900/30 rounded"
            >
              {minimized ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
            </button>
            <button 
              onClick={() => alert('Close not implemented in demo')} 
              className="p-1 hover:bg-red-900/30 rounded text-red-500"
            >
              <X size={14} />
            </button>
          </div>
        </div>
        
        {/* Terminal content */}
        <div className={`p-4 overflow-auto h-[calc(100%-80px)] ${minimized ? 'hidden' : 'block'}`}>
          {loadingText ? (
            <div className="text-green-400 opacity-80 mb-4">{loadingText}</div>
          ) : (
            <div className="mb-4">{children}</div>
          )}
        </div>
        
        {/* Terminal input */}
        <div className={`bg-[#0D0D0D] border-t border-green-900/40 p-2 ${minimized ? 'hidden' : 'block'}`}>
          <form onSubmit={handleCommand} className="flex items-center">
            <span className="text-[#A700FF] mr-2">└──╼</span>
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onKeyDown={handleKeyDown}
              className="bg-transparent flex-1 outline-none border-none text-green-300"
              autoFocus
            />
            <span className={`w-2 h-5 bg-green-500 ml-1 ${cursorVisible ? 'opacity-100' : 'opacity-0'}`}></span>
          </form>
        </div>
        
        {/* Terminal footer */}
        <div className={`bg-[#0D0D0D] border-t border-green-900/40 px-4 py-1 text-xs flex justify-between items-center ${minimized ? 'hidden' : 'block'}`}>
          <div className="flex items-center">
            <Coffee size={12} className="mr-1" />
            <span>CyberBlog Terminal v1.0.0</span>
          </div>
          <div>Type 'help' for available commands</div>
        </div>
      </div>
    </div>
  );
}
