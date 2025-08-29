import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { AlphabetScript } from '../data/alphabets';

interface AudioButtonProps {
  text: string;
  language: AlphabetScript;
  className?: string;
}

const AudioButton: React.FC<AudioButtonProps> = ({ text, language, className = '' }) => {
  const { t } = useTranslation();
  const [isPlaying, setIsPlaying] = useState(false);

  const getLanguageCode = (script: AlphabetScript): string => {
    switch (script) {
      case 'cyrillic':
        return 'ru-RU'; // Russian
      case 'arabic':
        return 'ar-SA'; // Arabic
      case 'ottoman':
      case 'old-turkic':
        return 'tr-TR'; // Turkish
      default:
        return 'en-US';
    }
  };

  const playAudio = async () => {
    if (!text || isPlaying) return;

    try {
      setIsPlaying(true);
      
      // Check if speech synthesis is supported
      if ('speechSynthesis' in window) {
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        const langCode = getLanguageCode(language);
        
        utterance.lang = langCode;
        utterance.rate = 0.8; // Slightly slower for learning
        utterance.volume = 1;
        
        // Set voice if available
        const voices = window.speechSynthesis.getVoices();
        const voice = voices.find(v => v.lang.startsWith(langCode.split('-')[0])) || voices[0];
        if (voice) {
          utterance.voice = voice;
        }
        
        utterance.onend = () => {
          setIsPlaying(false);
        };
        
        utterance.onerror = () => {
          setIsPlaying(false);
          console.error('Speech synthesis error');
        };
        
        window.speechSynthesis.speak(utterance);
      } else {
        console.warn('Speech synthesis not supported');
        setIsPlaying(false);
      }
    } catch (error) {
      console.error('Audio playback error:', error);
      setIsPlaying(false);
    }
  };

  return (
    <button 
      className={`audio-button ${className} ${isPlaying ? 'playing' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        playAudio();
      }}
      disabled={isPlaying}
      title={t('listen')}
      aria-label={`${t('listen')}: ${text}`}
    >
      <svg 
        width="16" 
        height="16" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      >
        {isPlaying ? (
          // Pause icon
          <>
            <rect x="6" y="4" width="4" height="16"/>
            <rect x="14" y="4" width="4" height="16"/>
          </>
        ) : (
          // Speaker icon
          <>
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
          </>
        )}
      </svg>
    </button>
  );
};

export default AudioButton;