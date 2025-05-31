import { useState } from 'react';
import TerminalHeader from '../components/TerminalHeader';
import { posts } from '../data/posts';

export default function Articles() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedPost, setExpandedPost] = useState<number | null>(null);
  
  // Get unique categories
  const categories = Array.from(new Set(posts.map(post => post.category))).sort();
  
  // Group posts by category
  const postsByCategory = categories.reduce((acc, category) => {
    // Sort posts alphabetically within each category
    const categoryPosts = posts
      .filter(post => post.category === category)
      .sort((a, b) => a.title.localeCompare(b.title));
    
    return { ...acc, [category]: categoryPosts };
  }, {} as Record<string, typeof posts>);
  
  const toggleCategory = (category: string) => {
    setSelectedCategory(prev => prev === category ? null : category);
    setExpandedPost(null);
  };
  
  const togglePost = (id: number) => {
    setExpandedPost(prev => prev === id ? null : id);
  };
  
  return (
    <div>
      <TerminalHeader title="ARTICLES" subtitle="Technical content organized by category" />
      
      <div className="mb-6">
        <p className="text-green-400 mb-4">
          <span className="text-[#A700FF]">┌─[root@cyberblog:]─[~]</span><br/>
          <span className="text-[#A700FF]">└──╼</span> find articles/ -type d | sort
        </p>
        
        <div className="space-y-2 pl-4">
          {categories.map(category => (
            <div key={category} className="text-green-300">
              <div 
                className="cursor-pointer hover:text-green-400 flex items-center"
                onClick={() => toggleCategory(category)}
              >
                <span className="mr-2">{selectedCategory === category ? '▼' : '▶'}</span>
                <span className="font-mono">articles/{category}/</span>
              </div>
              
              {selectedCategory === category && (
                <div className="ml-6 mt-2 space-y-1">
                  <p className="text-green-400 text-sm mb-2">
                    <span className="text-[#A700FF]">└──╼</span> ls -la articles/{category}/
                  </p>
                  
                  {postsByCategory[category].map(post => (
                    <div key={post.id} className="border-l border-green-900/30 pl-3">
                      <div 
                        className="cursor-pointer hover:text-green-400 flex justify-between text-[#BDC3C7]"
                        onClick={() => togglePost(post.id)}
                      >
                        <span className="font-mono text-sm">{post.title}.md</span>
                        <span className="text-green-600 text-xs">{post.date}</span>
                      </div>
                      
                      {expandedPost === post.id && (
                        <div className="mt-3 bg-black/20 p-3 rounded border border-green-900/30 text-sm text-green-300/90">
                          <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed overflow-x-auto">
                            {post.content}
                          </pre>
                          <div className="mt-2 text-xs flex flex-wrap gap-1">
                            {post.tags.map(tag => (
                              <span key={tag} className="px-1.5 py-0.5 bg-green-950/50 text-green-400 rounded">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-8 border border-green-900/40 p-3 rounded bg-black/30 text-sm">
        <p className="text-green-400 font-bold">Terminal Tips:</p>
        <ul className="list-disc list-inside mt-1 text-green-300/90 space-y-1">
          <li>Click on a category folder to expand/collapse</li>
          <li>Click on a file to view its contents</li>
          <li>Articles are sorted alphabetically within each category</li>
        </ul>
      </div>
    </div>
  );
}
