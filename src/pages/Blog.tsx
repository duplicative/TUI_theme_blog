import { useState, useEffect } from 'react';
import { formatDistance } from 'date-fns';
import TerminalHeader from '../components/TerminalHeader';
import { posts } from '../data/posts';

export default function Blog() {
  const [expandedPost, setExpandedPost] = useState<number | null>(null);
  const [loadingPost, setLoadingPost] = useState(false);
  
  // Sort posts by date (newest first)
  const sortedPosts = [...posts].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  
  const togglePost = (id: number) => {
    if (expandedPost === id) {
      setExpandedPost(null);
      return;
    }
    
    setLoadingPost(true);
    setExpandedPost(null);
    
    // Simulate loading the post content
    setTimeout(() => {
      setExpandedPost(id);
      setLoadingPost(false);
    }, 500);
  };
  
  return (
    <div>
      <TerminalHeader title="BLOG" subtitle="Latest posts in chronological order" />
      
      <div className="space-y-6">
        <p className="text-green-400">
          <span className="text-[#A700FF]">┌─[root@cyberblog:]─[~]</span><br/>
          <span className="text-[#A700FF]">└──╼</span> ls -t blog/
        </p>
        
        {sortedPosts.map((post) => (
          <div key={post.id} className="border-l-2 border-green-900/50 pl-4 pb-2">
            <div className="flex justify-between items-start">
              <h2 
                className="text-lg font-bold text-green-400 cursor-pointer hover:underline"
                onClick={() => togglePost(post.id)}
              >
                {post.title}
              </h2>
              <span className="text-green-600 text-xs">
                {formatDistance(new Date(post.date), new Date(), { addSuffix: true })}
              </span>
            </div>
            
            <div className="text-[#BDC3C7] text-sm mt-1">{post.excerpt}</div>
            
            <div className="mt-2 flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <span key={tag} className="text-xs px-2 py-1 bg-green-950/50 text-green-400 rounded">
                  #{tag}
                </span>
              ))}
            </div>
            
            {expandedPost === post.id && (
              <div className="mt-4 bg-black/20 p-4 rounded border border-green-900/30 text-green-300/90">
                <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed overflow-x-auto">
                  {post.content}
                </pre>
                <button 
                  onClick={() => setExpandedPost(null)}
                  className="mt-4 px-3 py-1 bg-green-900/30 hover:bg-green-800/40 text-green-400 rounded text-sm"
                >
                  [Close]
                </button>
              </div>
            )}
            
            {loadingPost && expandedPost === null && (
              <div className="mt-2 text-green-400 animate-pulse">Loading post...</div>
            )}
            
            {expandedPost !== post.id && !loadingPost && (
              <button 
                onClick={() => togglePost(post.id)}
                className="mt-2 text-green-500 hover:text-green-400 text-sm"
              >
                $ cat blog/{post.id}.md
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
