import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { allAlphabets } from '../data/alphabets';
import type { AlphabetScript, AlphabetLetter } from '../data/alphabets';
import AudioButton from '../components/AudioButton';

const AlphabetGrid: React.FC = () => {
  const { t } = useTranslation();
  const { script } = useParams<{ script?: string }>();
  const [selectedLetter, setSelectedLetter] = useState<AlphabetLetter | null>(null);

  // If no alphabet is selected, redirect to selection
  if (!script || !allAlphabets[script as AlphabetScript]) {
    return (
      <div className="flashcards-selection">
        <h2>{t('selectAlphabet')}</h2>
        <div className="alphabet-selection-grid">
          {Object.entries(allAlphabets).map(([alphabetScript, alphabet]) => (
            <Link
              key={alphabetScript}
              to={`/alphabet/${alphabetScript}`}
              className="alphabet-selection-card"
            >
              <h3>{t(alphabetScript)}</h3>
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
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const currentAlphabet = allAlphabets[script as AlphabetScript];

  return (
    <div className="flashcards-grid-view">
      <div className="grid-header">
        <div>
          <div className="breadcrumb">
            <Link to="/" className="breadcrumb-link">{t('home')}</Link>
            <span className="breadcrumb-separator">›</span>
            <span className="breadcrumb-current">{t(script)} {t('alphabet')}</span>
          </div>
          <h1 className="grid-title">{t(script)} {t('alphabet')}</h1>
        </div>
        
        <div className="view-toggle">
          <Link 
            to={`/flashcards/${script}`} 
            className="view-toggle-btn"
          >
            {t('cardView')}
          </Link>
          <button className="view-toggle-btn active">
            {t('gridView')}
          </button>
        </div>
      </div>

      <div className="cards-grid">
        {currentAlphabet.letters.map((letter, index) => (
          <div 
            key={index}
            className="mini-flashcard"
            onClick={() => setSelectedLetter(selectedLetter === letter ? null : letter)}
          >
            <div className={`mini-character ${currentAlphabet.direction === 'rtl' ? 'rtl' : 'ltr'}`}>
              {letter.character}
            </div>
            <div className="mini-details">
              <div className="character-name">{letter.name}</div>
              <div className="character-ipa">{letter.ipa}</div>
              <div className="character-transliteration">{letter.transliteration}</div>
              {letter.examples && letter.examples[0] && (
                <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '0.5rem' }}>
                  {letter.examples[0].word} - {letter.examples[0].meaning}
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '0.5rem' }}>
                <AudioButton 
                  text={letter.character} 
                  language={script as AlphabetScript}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedLetter && (
        <div 
          className="letter-detail-modal"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(10px)'
          }}
          onClick={() => setSelectedLetter(null)}
        >
          <div 
            className="letter-detail-content"
            style={{
              background: 'white',
              borderRadius: '25px',
              padding: '2rem',
              maxWidth: '500px',
              width: '90%',
              textAlign: 'center',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: '4rem', marginBottom: '1rem', color: '#667eea' }}>
              {selectedLetter.character}
            </div>
            <h2 style={{ marginBottom: '1rem' }}>{selectedLetter.name}</h2>
            <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '1rem' }}>
              {selectedLetter.ipa}
            </p>
            <p style={{ marginBottom: '2rem', color: '#888' }}>
              {t('transliteration')}: {selectedLetter.transliteration}
            </p>
            
            {selectedLetter.examples && selectedLetter.examples.length > 0 && (
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>{t('examples')}</h3>
                {selectedLetter.examples.map((example, idx) => (
                  <div key={idx} style={{ 
                    background: '#f8f9fa', 
                    padding: '1rem', 
                    borderRadius: '15px', 
                    marginBottom: '0.5rem' 
                  }}>
                    <strong>{example.word}</strong> - {example.meaning}
                    <div style={{ fontSize: '0.9rem', color: '#666' }}>
                      {example.ipa}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <AudioButton 
                text={selectedLetter.character} 
                language={script as AlphabetScript}
              />
              <button 
                onClick={() => setSelectedLetter(null)}
                style={{
                  padding: '0.75rem 1.5rem',
                  background: '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '25px',
                  cursor: 'pointer'
                }}
              >
                {t('close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlphabetGrid;