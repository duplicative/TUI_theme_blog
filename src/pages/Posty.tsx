import { useState, useEffect, useRef } from 'react';
import TerminalHeader from '../components/TerminalHeader';
import { Code, ExternalLink, MessageSquare, ShieldAlert } from 'lucide-react';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';

export default function Posty() {
  const [activeTab, setActiveTab] = useState<'basics'|'iframe'|'popup'|'security'>('basics');
  const [iframeMessage, setIframeMessage] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState<string>('');
  const iframeRef = useRef<HTMLIFrameElement>(null);
  
  // Handle messages from the iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // In production, you should validate the origin
      setIframeMessage(event.data);
    };
    
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);
  
  // Send a message to the iframe
  const sendMessageToIframe = () => {
    if (iframeRef.current && iframeRef.current.contentWindow && sentMessage) {
      iframeRef.current.contentWindow.postMessage(sentMessage, '*');
    }
  };
  
  // Create a popup window and send message
  const createPopup = () => {
    const popup = window.open('', 'PostyPopup', 'width=400,height=300');
    if (popup) {
      popup.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Posty Popup</title>
          <style>
            body { 
              font-family: monospace; 
              background-color: #121212; 
              color: #4ade80; 
              padding: 20px;
            }
            #message { margin-top: 20px; }
          </style>
        </head>
        <body>
          <h3>Posty Popup Window</h3>
          <div>Ready to receive messages from parent</div>
          <div id="message"></div>
          <script>
            window.addEventListener('message', (event) => {
              // In production, validate event.origin
              document.getElementById('message').innerHTML = 
                'Message received: ' + event.data;
              
              // Send response back to parent
              event.source.postMessage('Reply from popup: Message received!', event.origin);
            });
          </script>
        </body>
        </html>
      `);
      
      // Send message to popup
      setTimeout(() => {
        popup.postMessage(sentMessage || 'Hello from parent window!', '*');
      }, 1000);
    }
  };
  
  // Get syntax-highlighted code for demonstration
  const getBasicExample = () => {
    return `
// Sending a message from a parent window to an iframe
const iframe = document.getElementById('myIframe');
iframe.contentWindow.postMessage('Hello iframe!', 'https://iframe-domain.com');

// Receiving a message in the iframe
window.addEventListener('message', (event) => {
  // IMPORTANT: Always verify the sender's origin for security
  if (event.origin !== 'https://parent-domain.com') return;
  
  console.log('Message received:', event.data);
  
  // Optionally reply back to the sender
  event.source.postMessage('Message received!', event.origin);
});
`;
  };
  
  const getIframeExample = () => {
    return `
// Parent page code (where the iframe is embedded)
const iframe = document.getElementById('myIframe');
const message = { type: 'getData', id: 123 };

// Send structured data as JSON
iframe.contentWindow.postMessage(JSON.stringify(message), 'https://iframe-domain.com');

// Iframe code
window.addEventListener('message', (event) => {
  if (event.origin !== 'https://parent-domain.com') return;
  
  try {
    const data = JSON.parse(event.data);
    
    if (data.type === 'getData') {
      // Process the request
      const response = { type: 'dataResponse', id: data.id, results: [...] };
      
      // Send response back to parent
      event.source.postMessage(JSON.stringify(response), event.origin);
    }
  } catch (e) {
    console.error('Invalid JSON in message');
  }
});
`;
  };
  
  const getPopupExample = () => {
    return `
// Opening a popup window
const popup = window.open('https://other-domain.com/page.html', 'MyPopup', 
  'width=600,height=400');

// Send a message to the popup
popup.postMessage('Hello popup!', 'https://other-domain.com');

// In the popup:
window.addEventListener('message', (event) => {
  if (event.origin !== 'https://parent-domain.com') return;
  
  console.log('Popup received:', event.data);
  
  // Send a message back to the opener
  window.opener.postMessage('Hello back from popup!', event.origin);
});

// Back in the parent window, listen for replies
window.addEventListener('message', (event) => {
  if (event.origin !== 'https://other-domain.com') return;
  console.log('Parent received:', event.data);
});
`;
  };
  
  const getSecurityExample = () => {
    return `
// WRONG - This is insecure!
window.addEventListener('message', (event) => {
  // No origin check!
  document.getElementById('content').innerHTML = event.data;
});

// CORRECT - Secure implementation
window.addEventListener('message', (event) => {
  // Always verify the sender's origin
  if (event.origin !== 'https://trusted-domain.com') {
    console.error('Message from untrusted domain rejected');
    return;
  }
  
  // Sanitize data before using it
  const sanitizedData = DOMPurify.sanitize(event.data);
  document.getElementById('content').innerHTML = sanitizedData;
});

// Use MessageChannel for more secure bidirectional communication
const channel = new MessageChannel();
iframe.contentWindow.postMessage('Connect', 'https://trusted-domain.com', [channel.port2]);

channel.port1.onmessage = (event) => {
  console.log('Secure message received:', event.data);
};
`;
  };
  
  return (
    <div>
      <TerminalHeader title="POSTY" subtitle="Understanding cross-origin communication with postMessage API" />
      
      <div className="mb-6">
        <p className="text-green-400 mb-4">
          <span className="text-[#A700FF]">┌─[root@cyberblog:]─[~]</span><br/>
          <span className="text-[#A700FF]">└──╼</span> man postMessage
        </p>
        
        <div className="bg-black/30 border border-green-900/30 rounded p-4 mb-6 text-[#BDC3C7]">
          <p className="mb-4">
            The <code className="text-green-400">window.postMessage()</code> API enables secure cross-origin 
            communication between Window objects, such as between a page and an iframe or a popup window it spawned.
          </p>
          <p>
            This method provides a controlled way to bypass the same-origin policy that would otherwise prevent
            communication between different origins (domains, protocols, or ports).
          </p>
        </div>
        
        {/* Navigation tabs */}
        <div className="flex border-b border-green-900/30 mb-4">
          <button 
            className={`px-4 py-2 flex items-center gap-1 ${activeTab === 'basics' ? 'text-green-400 border-b-2 border-green-400' : 'text-green-500/70 hover:text-green-400'}`}
            onClick={() => setActiveTab('basics')}
          >
            <Code size={16} /> Basics
          </button>
          <button 
            className={`px-4 py-2 flex items-center gap-1 ${activeTab === 'iframe' ? 'text-green-400 border-b-2 border-green-400' : 'text-green-500/70 hover:text-green-400'}`}
            onClick={() => setActiveTab('iframe')}
          >
            <ExternalLink size={16} /> iFrames
          </button>
          <button 
            className={`px-4 py-2 flex items-center gap-1 ${activeTab === 'popup' ? 'text-green-400 border-b-2 border-green-400' : 'text-green-500/70 hover:text-green-400'}`}
            onClick={() => setActiveTab('popup')}
          >
            <MessageSquare size={16} /> Popups
          </button>
          <button 
            className={`px-4 py-2 flex items-center gap-1 ${activeTab === 'security' ? 'text-green-400 border-b-2 border-green-400' : 'text-green-500/70 hover:text-green-400'}`}
            onClick={() => setActiveTab('security')}
          >
            <ShieldAlert size={16} /> Security
          </button>
        </div>
        
        {/* Content sections */}
        <div className="mt-4">
          {activeTab === 'basics' && (
            <div>
              <h3 className="text-green-400 text-lg mb-3">Basic Usage</h3>
              <p className="mb-4 text-[#BDC3C7]">
                The postMessage API has two main components: sending messages and receiving messages.
                Here's the basic syntax:
              </p>
              
              <SyntaxHighlighter language="javascript" style={atomOneDark} className="rounded mb-4">
                {getBasicExample()}
              </SyntaxHighlighter>
              
              <div className="bg-green-950/30 p-3 rounded border border-green-900/40 mb-4">
                <h4 className="text-green-400 mb-2">Key Parameters:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-[#BDC3C7]">
                  <li><code className="text-green-400">message</code>: The data to send (strings, objects via JSON)</li>
                  <li><code className="text-green-400">targetOrigin</code>: Specifies what the origin of the target must be</li>
                  <li><code className="text-green-400">transfer</code>: (Optional) Transferable objects to be transferred</li>
                </ul>
              </div>
              
              <p className="text-[#BDC3C7]">
                The <code className="text-green-400">targetOrigin</code> parameter is crucial for security. Use a specific origin 
                or '*' (though this is less secure). The receiving end should always verify the sender's origin.
              </p>
            </div>
          )}
          
          {activeTab === 'iframe' && (
            <div>
              <h3 className="text-green-400 text-lg mb-3">Working with iFrames</h3>
              <p className="mb-4 text-[#BDC3C7]">
                iFrames are common use cases for postMessage, allowing communication between a parent page and its embedded content.
              </p>
              
              <SyntaxHighlighter language="javascript" style={atomOneDark} className="rounded mb-4">
                {getIframeExample()}
              </SyntaxHighlighter>
              
              <div className="border border-green-900/40 rounded p-4 mb-4">
                <h4 className="text-green-400 mb-3">Live Demo:</h4>
                <div className="flex gap-4 items-start">
                  <div className="flex-1 space-y-3">
                    <div className="mb-1 text-[#BDC3C7]">Type a message to send to the iframe:</div>
                    <input 
                      type="text" 
                      value={sentMessage}
                      onChange={(e) => setSentMessage(e.target.value)}
                      className="w-full bg-black/30 border border-green-900/40 px-3 py-2 rounded text-green-300 outline-none focus:border-green-500"
                      placeholder="Enter message..."
                    />
                    <button 
                      onClick={sendMessageToIframe}
                      className="px-3 py-1 bg-green-900/50 hover:bg-green-800/60 text-green-300 rounded"
                    >
                      Send to iFrame
                    </button>
                    {iframeMessage && (
                      <div className="mt-2 p-2 bg-green-950/40 rounded text-sm">
                        <span className="text-green-500">Response:</span> {iframeMessage}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <iframe 
                      ref={iframeRef}
                      srcDoc={`
                        <!DOCTYPE html>
                        <html>
                        <head>
                          <style>
                            body { 
                              font-family: monospace; 
                              background-color: #121212; 
                              color: #4ade80; 
                              padding: 10px;
                              min-height: 140px;
                            }
                            #received { margin-top: 10px; }
                          </style>
                        </head>
                        <body>
                          <div>iFrame Content</div>
                          <div id="received">Waiting for messages...</div>
                          <script>
                            window.addEventListener('message', (event) => {
                              // In production, you should validate event.origin
                              document.getElementById('received').textContent = 
                                'Received: ' + event.data;
                              
                              // Send response back to parent
                              event.source.postMessage('iFrame says: Message received!', '*');
                            });
                          </script>
                        </body>
                        </html>
                      `}
                      className="border border-green-900/50 rounded w-full"
                      style={{height: '150px'}}
                      title="Demo iFrame"
                      sandbox="allow-scripts"
                    />
                  </div>
                </div>
              </div>
              
              <p className="text-[#BDC3C7]">
                When working with iframes, remember that both the parent and iframe must set up their own
                message event listeners to enable two-way communication.
              </p>
            </div>
          )}
          
          {activeTab === 'popup' && (
            <div>
              <h3 className="text-green-400 text-lg mb-3">Working with Popups</h3>
              <p className="mb-4 text-[#BDC3C7]">
                The postMessage API also enables communication with popup windows opened from your page.
                This is useful for OAuth flows, payment gateways, and other scenarios that require new windows.
              </p>
              
              <SyntaxHighlighter language="javascript" style={atomOneDark} className="rounded mb-4">
                {getPopupExample()}
              </SyntaxHighlighter>
              
              <div className="border border-green-900/40 rounded p-4 mb-4">
                <h4 className="text-green-400 mb-3">Popup Demo:</h4>
                <div className="space-y-3">
                  <div className="mb-1 text-[#BDC3C7]">Type a message to send to the popup window:</div>
                  <input 
                    type="text" 
                    value={sentMessage}
                    onChange={(e) => setSentMessage(e.target.value)}
                    className="w-full bg-black/30 border border-green-900/40 px-3 py-2 rounded text-green-300 outline-none focus:border-green-500"
                    placeholder="Enter message for popup..."
                  />
                  <button 
                    onClick={createPopup}
                    className="px-3 py-1 bg-green-900/50 hover:bg-green-800/60 text-green-300 rounded"
                  >
                    Open Popup & Send Message
                  </button>
                  <p className="text-sm text-green-300/70 mt-1">
                    Note: You might need to allow popups in your browser for this demo.
                  </p>
                </div>
              </div>
              
              <div className="bg-green-950/30 p-3 rounded border border-green-900/40">
                <h4 className="text-green-400 mb-2">Key Differences from iFrames:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-[#BDC3C7]">
                  <li>Use <code className="text-green-400">window.opener</code> in the popup to reference the parent</li>
                  <li>The popup has its own separate window context</li>
                  <li>Browser popup blockers may interfere with this functionality</li>
                  <li>Popups can be resized/moved by the user, unlike iframes</li>
                </ul>
              </div>
            </div>
          )}
          
          {activeTab === 'security' && (
            <div>
              <h3 className="text-green-400 text-lg mb-3">Security Considerations</h3>
              <p className="mb-4 text-[#BDC3C7]">
                The postMessage API is designed to be secure, but it requires careful implementation
                to avoid common security pitfalls.
              </p>
              
              <SyntaxHighlighter language="javascript" style={atomOneDark} className="rounded mb-4">
                {getSecurityExample()}
              </SyntaxHighlighter>
              
              <div className="bg-green-950/30 p-3 rounded border border-green-900/40 mb-4">
                <h4 className="text-green-400 mb-2">Security Best Practices:</h4>
                <ul className="list-disc list-inside space-y-2 text-sm text-[#BDC3C7]">
                  <li className="font-bold">Always validate the origin of incoming messages</li>
                  <li>Never use wildcard '*' as targetOrigin in production</li>
                  <li>Don't directly insert received data into the DOM without sanitization</li>
                  <li>Consider using structured data formats with validation</li>
                  <li>Use MessageChannel for more secure bidirectional communication</li>
                  <li>Limit the types of messages your application will process</li>
                </ul>
              </div>
              
              <div className="border border-red-900/40 rounded p-3 bg-red-950/20">
                <h4 className="text-red-400 flex items-center gap-1 mb-2">
                  <ShieldAlert size={16} /> Common Vulnerabilities
                </h4>
                <p className="text-[#BDC3C7] mb-2">
                  Missing origin checks can lead to XSS attacks where malicious sites send script content
                  that gets executed in your application's context.
                </p>
                <p className="text-[#BDC3C7]">
                  For highly sensitive applications, consider using alternative approaches like authenticated
                  API endpoints for data exchange between domains.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-8 border border-green-900/40 p-3 rounded bg-black/30 text-sm">
        <p className="text-green-400 font-bold">Terminal Tips:</p>
        <ul className="list-disc list-inside mt-1 text-[#BDC3C7] space-y-1">
          <li>Click on the tabs to navigate between sections</li>
          <li>Try the interactive demos to see postMessage in action</li>
          <li>Always remember to check origin in production applications</li>
        </ul>
      </div>
    </div>
  );
}
