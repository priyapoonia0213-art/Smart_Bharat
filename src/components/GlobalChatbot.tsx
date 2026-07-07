'use client';

import React, { useState, useRef, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { 
  MessageCircle, 
  X, 
  Send, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import { FormattedMarkdown } from '@/utils/markdown';
import styles from './GlobalChatbot.module.css';

interface Message {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export default function GlobalChatbot() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      parts: [{ text: 'Namaste! I am your quick Civic Companion. Ask me anything about citizen services, schemes, or public complaint reporting!' }]
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSpeakingEnabled, setIsSpeakingEnabled] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(true);
  const [unread, setUnread] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  // Check if API key is in local storage
  useEffect(() => {
    const checkKey = () => {
      const key = localStorage.getItem('gemini_api_key');
      setHasApiKey(!!key);
    };
    checkKey();
    const interval = setInterval(checkKey, 3000);
    return () => clearInterval(interval);
  }, []);

  // Auto-scroll on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // Alert user of floating bot on load
  useEffect(() => {
    // Alert citizen after 5s by triggering a small unread flag
    const timer = setTimeout(() => {
      if (!isOpen) setUnread(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    setUnread(false);
  };

  const speakText = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    if (!textToSend) setInput('');

    const newMessages: Message[] = [...messages, { role: 'user', parts: [{ text: query }] }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const storedKey = localStorage.getItem('gemini_api_key') || '';
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-gemini-key': storedKey
        },
        body: JSON.stringify({
          messages: newMessages,
          language: 'English'
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Server error');
      }

      const data = await response.json();
      const aiReply = data.reply;

      setMessages((prev) => [...prev, { role: 'model', parts: [{ text: aiReply }] }]);

      if (isSpeakingEnabled) {
        speakText(aiReply);
      }
    } catch (error: any) {
      console.error('Global Chat error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          parts: [{ text: `⚠️ Connection Error: ${error.message || 'Check your Gemini key configuration.'}` }]
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleTagClick = (tag: string) => {
    if (tag === 'Report Issue') {
      router.push('/report');
      setIsOpen(false);
    } else if (tag === 'Check Schemes') {
      router.push('/schemes');
      setIsOpen(false);
    } else if (tag === 'Document List') {
      router.push('/documents');
      setIsOpen(false);
    } else {
      handleSend(tag);
    }
  };

  const resetChat = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setMessages([
      {
        role: 'model',
        parts: [{ text: 'Chat reset. How can I help you navigate or retrieve public service advice?' }]
      }
    ]);
  };

  const quickTags = [
    'Report Issue',
    'Check Schemes',
    'Document List',
    'How do I get voter ID?',
    'What is Ayushman Bharat?'
  ];

  // Don't show global chatbot on the main companion chat page to avoid redundancy
  if (pathname === '/companion') return null;

  return (
    <div className={styles.floatingContainer}>
      {/* Launcher Button */}
      <button 
        className={`${styles.launcher} ${isOpen ? styles.launcherActive : ''}`}
        onClick={toggleChat}
        aria-label="Open AI Companion Assistant"
        title="Open AI Companion Assistant"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={26} />}
        {unread && !isOpen && <span className={styles.ping} />}
      </button>

      {/* Expanded Chat Box */}
      {isOpen && (
        <div className={`${styles.chatBox} glass-card`}>
          {/* Header */}
          <div className={styles.header}>
            <div className={styles.headerTitle}>
              <div className={styles.dot} />
              <Sparkles size={16} style={{ color: 'var(--saffron)' }} />
              <h4>Smart Bharat Assistant</h4>
            </div>
            
            <div className={styles.headerActions}>
              <button 
                className={styles.iconBtn} 
                onClick={() => {
                  setIsSpeakingEnabled(!isSpeakingEnabled);
                  if (isSpeakingEnabled && typeof window !== 'undefined') {
                    window.speechSynthesis.cancel();
                  }
                }}
                title={isSpeakingEnabled ? 'Mute Speech' : 'Unmute Speech'}
              >
                {isSpeakingEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </button>
              
              <button 
                className={styles.iconBtn} 
                onClick={resetChat}
                title="Reset Chat"
              >
                <RotateCcw size={14} />
              </button>

              <button 
                className={styles.iconBtn} 
                onClick={toggleChat}
                title="Close Window"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* API Key Warning */}
          {!hasApiKey && (
            <div className={styles.apiWarning}>
              <AlertTriangle size={12} />
              <span>AI requires a developer key. Click key in navbar.</span>
            </div>
          )}

          {/* Messages container */}
          <div className={styles.messages} ref={scrollRef}>
            {messages.map((msg, idx) => (
              <div key={idx} className={`${styles.messageRow} ${msg.role === 'user' ? styles.userRow : styles.aiRow}`}>
                <div className={`${styles.message} ${msg.role === 'user' ? styles.userMsg : styles.aiMsg}`}>
                  {msg.role === 'user' ? (
                    <span>{msg.parts[0].text}</span>
                  ) : (
                    <FormattedMarkdown text={msg.parts[0].text} />
                  )}
                  {msg.role === 'model' && (
                    <button 
                      className={styles.speakBtn} 
                      onClick={() => speakText(msg.parts[0].text)}
                      title="Read aloud"
                    >
                      <Volume2 size={10} />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className={`${styles.messageRow} styles.aiRow`}>
                <div className={`${styles.message} styles.aiMsg`}>
                  <div className={styles.typingIndicator}>
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Input & Quick Tags */}
          <div style={{ display: 'flex', flexDirection: 'column', background: 'var(--bg-glass)', borderTop: '1px solid var(--border-glass)' }}>
            {/* Quick tags display */}
            <div style={{ padding: '8px 12px 0 12px', overflowX: 'auto', whiteSpace: 'nowrap' }}>
              <div className={styles.quickTags}>
                {quickTags.map((tag, idx) => (
                  <button 
                    key={idx} 
                    className={styles.tagBtn}
                    onClick={() => handleTagClick(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Input area */}
            <div className={styles.footer}>
              <input 
                type="text" 
                className={styles.inputField}
                placeholder="Ask about passport, Aadhaar, pension..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSend();
                }}
                disabled={loading}
              />
              <button 
                className={styles.sendBtn}
                onClick={() => handleSend()}
                disabled={loading || !input.trim()}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
