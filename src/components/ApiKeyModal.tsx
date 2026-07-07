'use client';

import React, { useState, useEffect } from 'react';
import { Key, Eye, EyeOff, Check, X, ShieldAlert } from 'lucide-react';
import styles from './ApiKeyModal.module.css';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ApiKeyModal({ isOpen, onClose }: ApiKeyModalProps) {
  const [key, setKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const storedKey = localStorage.getItem('gemini_api_key') || '';
      setKey(storedKey);
      setSaved(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (key.trim()) {
      localStorage.setItem('gemini_api_key', key.trim());
    } else {
      localStorage.removeItem('gemini_api_key');
    }
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 800);
  };

  const handleClear = () => {
    localStorage.removeItem('gemini_api_key');
    setKey('');
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 800);
  };

  return (
    <div className={styles.overlay}>
      <div className={`${styles.modal} glass-card animate-fade-in-up`}>
        <div className={styles.header}>
          <div className={styles.titleWrap}>
            <Key className={styles.icon} />
            <h2>Developer API Key</h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className={styles.body}>
          <p className={styles.desc}>
            This application uses the **Gemini 2.5 Flash** model for all Generative AI features (Chat, Schemes, Document verification).
          </p>
          
          <div className={styles.warningBox}>
            <ShieldAlert size={18} className={styles.warningIcon} />
            <div>
              <strong>Secure Processing:</strong> Your key is stored 100% locally in your browser's localStorage and is sent directly in request headers. It is never stored on external databases.
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="apiKeyInput">Enter Gemini API Key</label>
            <div className={styles.inputWrapper}>
              <input
                id="apiKeyInput"
                type={showKey ? 'text' : 'password'}
                className="form-input"
                placeholder="AIzaSy..."
                value={key}
                onChange={(e) => setKey(e.target.value)}
              />
              <button 
                type="button" 
                className={styles.eyeBtn}
                onClick={() => setShowKey(!showKey)}
              >
                {showKey ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <span className={styles.helpText}>
              Get a free key from the{' '}
              <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer">
                Google AI Studio
              </a>
            </span>
          </div>
        </div>

        <div className={styles.footer}>
          <button className="btn-secondary" onClick={handleClear}>
            Clear Key
          </button>
          <button className="btn-primary" onClick={handleSave} disabled={saved}>
            {saved ? (
              <>
                <Check size={16} /> Saved!
              </>
            ) : (
              'Save Configuration'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
