import { useState } from 'react';
import TerminalHeader from '../components/TerminalHeader';
import { formatDistance } from 'date-fns';
import { feeds, feedItems } from '../data/feeds';

export default function Feedz() {
  const [selectedFeed, setSelectedFeed] = useState<number | null>(null);
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [readItems, setReadItems] = useState<Set<number>>(
    new Set(feedItems.filter(item => item.read).map(item => item.id))
  );
  
  const handleSelectFeed = (id: number) => {
    setSelectedFeed(id);
    setSelectedItem(null);
  };
  
  const handleSelectItem = (id: number) => {
    setSelectedItem(id);
    
    // Mark as read
    if (!readItems.has(id)) {
      const newReadItems = new Set(readItems);
      newReadItems.add(id);
      setReadItems(newReadItems);
    }
  };
  
  // Get items for selected feed
  const filteredItems = selectedFeed 
    ? feedItems.filter(item => item.feedId === selectedFeed)
    : feedItems;
  
  // Sort by date (newest first)
  const sortedItems = [...filteredItems].sort((a, b) => 
    new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
  );
  
  return (
    <div>
      <TerminalHeader title="FEEDZ" subtitle="RSS feed reader for tech news" />
      
      <div className="grid grid-cols-[250px_1fr] gap-4 h-[calc(100vh-300px)]">
        {/* Feed list sidebar */}
        <div className="border-r border-green-900/30 pr-3 overflow-y-auto">
          <p className="text-green-400 mb-2 text-sm">
            <span className="text-[#A700FF]">└──╼</span> cat /etc/feedz/sources.list
          </p>
          
          <div 
            className={`mb-3 p-2 rounded cursor-pointer ${selectedFeed === null ? 'bg-green-900/20 text-green-300' : 'hover:bg-green-900/10 text-green-400/70'}`}
            onClick={() => setSelectedFeed(null)}
          >
            <div className="font-bold">All Feeds</div>
            <div className="text-xs mt-1">
              {feedItems.length} items ({feedItems.filter(item => !readItems.has(item.id)).length} unread)
            </div>
          </div>
          
          <div className="space-y-2">
            {feeds.map(feed => {
              const feedUnread = feedItems.filter(
                item => item.feedId === feed.id && !readItems.has(item.id)
              ).length;
              
              return (
                <div 
                  key={feed.id}
                  className={`p-2 rounded cursor-pointer flex items-start gap-2 ${selectedFeed === feed.id ? 'bg-green-900/20 text-green-300' : 'hover:bg-green-900/10 text-green-400/70'}`}
                  onClick={() => handleSelectFeed(feed.id)}
                >
                  <div className="w-3 h-3 mt-1 bg-green-500 rounded-full flex-shrink-0"></div>
                  <div>
                    <div className="font-mono">{feed.title}</div>
                    <div className="text-xs mt-1 flex justify-between">
                      <span>{feedItems.filter(item => item.feedId === feed.id).length} items</span>
                      {feedUnread > 0 && (
                        <span className="font-bold text-green-400">{feedUnread} unread</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Feed items and content */}
        <div className="overflow-hidden flex flex-col">
          <p className="text-green-400 mb-2 text-sm">
            <span className="text-[#A700FF]">└──╼</span> grep -r ".*" {selectedFeed ? `/var/feedz/${feeds.find(f => f.id === selectedFeed)?.title}` : '/var/feedz/*'}
          </p>
          
          {selectedItem === null ? (
            <div className="overflow-y-auto space-y-1">
              {sortedItems.map(item => {
                const isRead = readItems.has(item.id);
                const sourceFeed = feeds.find(f => f.id === item.feedId);
                
                return (
                  <div 
                    key={item.id}
                    className={`p-2 border-l-2 ${isRead ? 'border-green-900/20 text-[#BDC3C7]' : 'border-green-500 text-green-300'} cursor-pointer hover:bg-green-950/30`}
                    onClick={() => handleSelectItem(item.id)}
                  >
                    <div className="flex justify-between items-start">
                      <h3 className={`${isRead ? 'font-normal' : 'font-bold'}`}>{item.title}</h3>
                      <span className="text-xs text-green-600 whitespace-nowrap ml-2">
                        {formatDistance(new Date(item.pubDate), new Date(), { addSuffix: true })}
                      </span>
                    </div>
                    {!selectedFeed && (
                      <div className="text-xs mt-1 text-green-500">
                        from: {sourceFeed?.title}
                      </div>
                    )}
                    <p className="text-sm mt-1 line-clamp-2">{item.description}</p>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="overflow-y-auto">
              {(() => {
                const item = feedItems.find(i => i.id === selectedItem);
                if (!item) return null;
                
                const sourceFeed = feeds.find(f => f.id === item.feedId);
                
                return (
                  <div className="p-3 bg-black/20 rounded border border-green-900/30">
                    <div className="flex justify-between items-start mb-3">
                      <h2 className="text-lg font-bold text-green-400">{item.title}</h2>
                      <button 
                        onClick={() => setSelectedItem(null)}
                        className="px-2 py-1 bg-green-900/30 hover:bg-green-800/40 text-green-400 rounded text-xs"
                      >
                        [Back]
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-green-500 mb-4">
                      <span>{sourceFeed?.title}</span>
                      <span>•</span>
                      <span>{new Date(item.pubDate).toLocaleString()}</span>
                    </div>
                    
                    <div className="text-green-300/90 space-y-3 pb-2">
                      <p>{item.description}</p>
                      
                      <div className="pt-4 border-t border-green-900/30">
                        <a 
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-green-400 hover:underline"
                        >
                          └──╼ xdg-open {item.link}
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
