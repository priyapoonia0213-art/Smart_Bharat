'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Languages, 
  Sparkles, 
  Trash2
} from 'lucide-react';
import styles from './companion.module.css';
import { FormattedMarkdown } from '@/utils/markdown';

interface Message {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export default function CompanionPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      parts: [{ text: 'Namaste! I am your Smart Bharat Civic Companion. How can I assist you today? You can select your language or ask me about government procedures, schemes, or report formats.' }]
    }
  ]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('English');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeakingEnabled, setIsSpeakingEnabled] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Web Speech API - Speech Recognition Setup
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = false;
        rec.lang = getLanguageCode(language);

        rec.onstart = () => setIsListening(true);
        rec.onend = () => setIsListening(false);
        rec.onresult = (e: any) => {
          const transcript = e.results[0][0].transcript;
          setInput((prev) => (prev ? prev + ' ' + transcript : transcript));
        };
        rec.onerror = (e: any) => {
          console.error('Speech recognition error', e);
          setIsListening(false);
        };

        recognitionRef.current = rec;
      }
    }
  }, [language]);

  const getLanguageCode = (lang: string) => {
    switch (lang) {
      case 'Hindi': return 'hi-IN';
      case 'Tamil': return 'ta-IN';
      case 'Telugu': return 'te-IN';
      case 'Bengali': return 'bn-IN';
      case 'Marathi': return 'mr-IN';
      case 'Gujarati': return 'gu-IN';
      case 'Kannada': return 'kn-IN';
      case 'Malayalam': return 'ml-IN';
      default: return 'en-IN';
    }
  };

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Speech Recognition is not supported in this browser. Try Chrome or Edge.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.lang = getLanguageCode(language);
      recognitionRef.current.start();
    }
  };

  const speakText = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop current speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = getLanguageCode(language);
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
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: newMessages,
          language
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
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        { 
          role: 'model', 
          parts: [{ text: `⚠️ Error: ${error.message || 'Failed to communicate with AI. Please check your internet connection and API Key configuration.'}` }] 
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setMessages([
      {
        role: 'model',
        parts: [{ text: 'Namaste! I am your Smart Bharat Civic Companion. How can I assist you today? Feel free to ask queries in your selected language.' }]
      }
    ]);
  };

  const sampleQuestions = [
    'How to apply for an E-Shram card?',
    'What is the procedure for correction in Aadhaar?',
    'Draft a formal complaint letter for potholes on main road.',
    'Explain PM Mudra Yojana eligibility criteria.'
  ];

  return (
    <div className={`${styles.chatPage} container animate-fade-in-up`}>
      <div className={styles.sidebar}>
        <div className="glass-card styles.sidebarCard" style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className={styles.sidebarHeader}>
            <Sparkles className={styles.sparkleIcon} />
            <h3>GenAI Assistance</h3>
          </div>
          <p className={styles.sidebarDesc}>
            Your Civic Companion simplifies government procedures. It can translate, summarize, and draft requests on your behalf.
          </p>

          <div className={styles.langSelectorBox}>
            <label className={styles.label}>
              <Languages size={16} /> Choose Language:
            </label>
            <select
              className="form-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="English">English</option>
              <option value="Hindi">हिन्दी (Hindi)</option>
              <option value="Bengali">বাংলা (Bengali)</option>
              <option value="Telugu">తెలుగు (Telugu)</option>
              <option value="Tamil">தமிழ் (Tamil)</option>
              <option value="Marathi">मराठी (Marathi)</option>
              <option value="Gujarati">ગુજરાતી (Gujarati)</option>
              <option value="Kannada">ಕನ್ನಡ (Kannada)</option>
              <option value="Malayalam">മലയാളം (Malayalam)</option>
            </select>
          </div>

          <div className={styles.voiceSettings}>
            <button
              className={`btn-secondary ${isSpeakingEnabled ? styles.voiceActive : ''}`}
              onClick={() => {
                const nextVal = !isSpeakingEnabled;
                setIsSpeakingEnabled(nextVal);
                if (!nextVal && typeof window !== 'undefined') {
                  window.speechSynthesis.cancel();
                }
              }}
              style={{ width: '100%', justifyContent: 'flex-start' }}
            >
              {isSpeakingEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
              <span>{isSpeakingEnabled ? 'Voice Reader On' : 'Voice Reader Off'}</span>
            </button>
          </div>

          <div className={styles.quickQuestions}>
            <h4>Frequently Asked Questions</h4>
            <div className={styles.bubbles}>
              {sampleQuestions.map((q, idx) => (
                <button
                  key={idx}
                  className={styles.bubble}
                  onClick={() => handleSend(q)}
                  disabled={loading}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.chatArea}>
        <div className={`${styles.chatWindow} glass-card`}>
          <div className={styles.chatHeader}>
            <div className={styles.headerTitle}>
              <div className={styles.dot}></div>
              <h3>Civic Companion</h3>
            </div>
            <button className={styles.clearBtn} onClick={clearChat} title="Clear conversation">
              <Trash2 size={16} />
              <span>Clear</span>
            </button>
          </div>

          <div className={styles.messagesContainer}>
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`${styles.messageWrap} ${msg.role === 'user' ? styles.userWrap : styles.aiWrap}`}
              >
                <div className={`${styles.message} ${msg.role === 'user' ? styles.userMessage : styles.aiMessage}`}>
                  {msg.role === 'user' ? (
                    <p>{msg.parts[0].text}</p>
                  ) : (
                    <FormattedMarkdown text={msg.parts[0].text} />
                  )}
                  {msg.role === 'model' && (
                    <button 
                      className={styles.messageSpeakBtn}
                      onClick={() => speakText(msg.parts[0].text)}
                      title="Speak this response"
                    >
                      <Volume2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}
            
            {loading && (
              <div className={`${styles.messageWrap} ${styles.aiWrap}`}>
                <div className={`${styles.message} ${styles.aiMessage} ${styles.loadingMsg}`}>
                  <div className={styles.typingIndicator}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className={styles.inputArea}>
            <button
              className={`${styles.iconButton} ${isListening ? styles.listening : ''}`}
              onClick={handleVoiceInput}
              title={isListening ? 'Stop Listening' : 'Voice Input (Speech-to-Text)'}
            >
              {isListening ? <MicOff size={18} /> : <Mic size={18} />}
            </button>
            
            <input
              type="text"
              className="form-input"
              placeholder={`Ask a question in ${language}...`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
              disabled={loading}
            />

            <button
              className="btn-primary"
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              style={{ padding: '12px' }}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
