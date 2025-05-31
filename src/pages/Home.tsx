import { useState, useEffect } from 'react';
import TerminalHeader from '../components/TerminalHeader';

export default function Home() {
  const [showAscii, setShowAscii] = useState(false);
  const [showIntro, setShowIntro] = useState(false);
  
  useEffect(() => {
    setTimeout(() => setShowAscii(true), 300);
    setTimeout(() => setShowIntro(true), 1500);
  }, []);

  return (
    <div>
      <TerminalHeader title="WELCOME TO CYBERBLOG" subtitle="A Systems Engineer's Digital Garden" />
      
      {showAscii && (
        <>
          <pre className="text-green-400 text-sm leading-tight mb-4 max-w-2xl mx-auto overflow-x-auto">
{`
   ______      __           ____  __           
  / ____/_  __/ /_  ___  __/ __ )/ /___  ____ 
 / /   / / / / __ \\/ _ \\/ / __  / / __ \\/ __ \\
/ /___/ /_/ / /_/ /  __/ / /_/ / / /_/ / /_/ /
\\____/\\__, /_.___/\\___/_/_____/_/\\____/\\__, / 
     /____/                           /____/  
                                                 
`}
          </pre>
          <div className="border-b border-green-900/30 mb-4 max-w-2xl mx-auto"></div>
        </>
      )}
      
      {showIntro && (
        <div className="space-y-4 text-green-300/90 leading-relaxed">
          <p>
            <span className="text-[#A700FF]">┌─[root@cyberblog:]─[~]</span><br/>
            <span className="text-[#A700FF]">└──╼</span> cat welcome.txt
          </p>
          <div className="pl-4 border-l-2 border-green-900/50 text-[#BDC3C7]">
            Welcome to my terminal-inspired blog. I'm a systems engineer passionate about Linux, containers, 
            networking, and security. This blog is my digital garden where I share my thoughts, 
            discoveries, and solutions to problems I encounter in my daily work.
          </div>
          
          <p className="mt-6">
            <span className="text-[#A700FF]">┌─[root@cyberblog:]─[~]</span><br/>
            <span className="text-[#A700FF]">└──╼</span> ls -la sections/
          </p>
          <div className="pl-4 font-mono text-sm text-[#BDC3C7]">
            <div className="grid grid-cols-[auto_1fr_2fr] gap-x-4">
              <span>drwxr-xr-x</span>
              <span>blog/</span>
              <span>Chronological posts about systems engineering</span>
            </div>
            <div className="grid grid-cols-[auto_1fr_2fr] gap-x-4">
              <span>drwxr-xr-x</span>
              <span>articles/</span>
              <span>Categorized technical articles and tutorials</span>
            </div>
            <div className="grid grid-cols-[auto_1fr_2fr] gap-x-4">
              <span>drwxr-xr-x</span>
              <span>feedz/</span>
              <span>RSS reader for tech news and updates</span>
            </div>
            <div className="grid grid-cols-[auto_1fr_2fr] gap-x-4">
              <span>drwxr-xr-x</span>
              <span>posty/</span>
              <span>postMessage API tutorial for cross-origin communication</span>
            </div>
          </div>
          
          <p className="mt-6">
            <span className="text-[#A700FF]">┌─[root@cyberblog:]─[~]</span><br/>
            <span className="text-[#A700FF]">└──╼</span> echo "Start exploring by typing a section name in the terminal below"
          </p>
          <div className="pl-4 text-[#BDC3C7]">
            Start exploring by typing a section name in the terminal below
          </div>
          
          <div className="mt-8 border border-green-900/40 p-4 rounded bg-black/30">
            <p className="text-green-400 font-bold">Quick Navigation:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Type <span className="bg-green-950 px-1 rounded">blog</span> to see latest posts</li>
              <li>Type <span className="bg-green-950 px-1 rounded">articles</span> to browse by category</li>
              <li>Type <span className="bg-green-950 px-1 rounded">feedz</span> to check RSS feeds</li>
              <li>Type <span className="bg-green-950 px-1 rounded">posty</span> to learn about postMessage API</li>
              <li>Type <span className="bg-green-950 px-1 rounded">help</span> for more commands</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
