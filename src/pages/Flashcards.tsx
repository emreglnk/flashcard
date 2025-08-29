import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { allAlphabets } from '../data/alphabets';
import type { AlphabetScript } from '../data/alphabets';
import FlashcardComponent from '../components/FlashcardComponent';

const Flashcards: React.FC = () => {
  const { t } = useTranslation();
  const { script } = useParams<{ script?: string }>();
  const navigate = useNavigate();
  
  const [selectedAlphabet, setSelectedAlphabet] = useState<AlphabetScript | null>(
    script as AlphabetScript || null
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // If no alphabet is selected, show selection screen
  if (!selectedAlphabet || !allAlphabets[selectedAlphabet]) {
    return (
      <div className="flashcards-selection">
        <h2>{t('selectAlphabet')}</h2>
        <div className="alphabet-selection-grid">
          {Object.entries(allAlphabets).map(([script, alphabet]) => (
            <button
              key={script}
              className="alphabet-selection-card"
              onClick={() => {
                setSelectedAlphabet(script as AlphabetScript);
                navigate(`/flashcards/${script}`);
              }}
            >
              <h3>{t(script)}</h3>
              <div className="preview-letters">
                {alphabet.letters.slice(0, 3).map((letter, index) => (
                  <span 
                    key={index} 
                    className={`preview-letter ${alphabet.direction === 'rtl' ? 'rtl' : 'ltr'}`}
                  >
                    {letter.character}
                  </span>
                ))}
              </div>
              <span className="letter-count">
                {alphabet.letters.length} {t('totalLetters').toLowerCase()}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const currentAlphabet = allAlphabets[selectedAlphabet];
  const currentLetter = currentAlphabet.letters[currentIndex];

  const handleNext = () => {
    if (currentIndex < currentAlphabet.letters.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="flashcards">
      <div className="flashcards-header">
        <div className="breadcrumb">
          <Link to="/" className="breadcrumb-link">{t('home')}</Link>
          <span className="breadcrumb-separator">›</span>
          <Link to="/flashcards" className="breadcrumb-link">{t('flashcards')}</Link>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">{t(selectedAlphabet)}</span>
        </div>
        
        <div className="progress-info">
          <span className="progress-text">
            {currentIndex + 1} / {currentAlphabet.letters.length}
          </span>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${((currentIndex + 1) / currentAlphabet.letters.length) * 100}%` }}
            />
          </div>
        </div>
        
        <div className="view-toggle">
          <button className="view-toggle-btn active">
            {t('cardView')}
          </button>
          <Link 
            to={`/alphabet/${selectedAlphabet}`} 
            className="view-toggle-btn"
          >
            {t('gridView')}
          </Link>
        </div>
      </div>

      <div className="flashcard-container">
        <FlashcardComponent 
          letter={currentLetter}
          alphabet={currentAlphabet}
          isFlipped={isFlipped}
          onFlip={handleFlip}
        />
      </div>

      <div className="flashcard-controls">
        <button 
          className="btn btn-secondary" 
          onClick={handlePrevious}
          disabled={currentIndex === 0}
        >
          {t('previous')}
        </button>
        
        <button 
          className="btn btn-primary flip-btn" 
          onClick={handleFlip}
        >
          {isFlipped ? t('hideAnswer') : t('showAnswer')}
        </button>
        
        <button 
          className="btn btn-secondary" 
          onClick={handleNext}
          disabled={currentIndex === currentAlphabet.letters.length - 1}
        >
          {t('next')}
        </button>
      </div>
    </div>
  );
};

export default Flashcards;