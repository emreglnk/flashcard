import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { allAlphabets } from '../data/alphabets';
import type { AlphabetScript } from '../data/alphabets';

const Home: React.FC = () => {
  const { t } = useTranslation();

  const alphabetCards = Object.entries(allAlphabets).map(([script, alphabet]) => ({
    scriptType: script as AlphabetScript,
    ...alphabet
  }));

  return (
    <div className="home">
      <div className="hero">
        <h2>{t('appTitle')}</h2>
        <p className="hero-description">{t('appDescription')}</p>
      </div>
      
      <div className="alphabet-grid">
        {alphabetCards.map((alphabet) => (
          <div key={alphabet.scriptType} className={`alphabet-card ${alphabet.scriptType}`}>
            <div className="alphabet-info">
              <h3>{t(alphabet.scriptType)}</h3>
              <div className="alphabet-preview">
                {alphabet.letters.slice(0, 5).map((letter, index) => (
                  <span 
                    key={index} 
                    className={`preview-letter ${alphabet.direction === 'rtl' ? 'rtl' : 'ltr'}`}
                  >
                    {letter.character}
                  </span>
                ))}
                {alphabet.letters.length > 5 && <span className="preview-more">...</span>}
              </div>
              <div className="alphabet-meta">
                <span className="letter-count">
                  {alphabet.letters.length} {t('totalLetters').toLowerCase()}
                </span>
                <span className="direction">
                  {t(alphabet.direction === 'ltr' ? 'leftToRight' : 'rightToLeft')}
                </span>
              </div>
            </div>
            <div className="alphabet-actions">
              <Link 
                to={`/flashcards/${alphabet.scriptType}`} 
                className="btn btn-primary"
              >
                {t('flashcards')}
              </Link>
              <Link 
                to={`/alphabet/${alphabet.scriptType}`} 
                className="btn btn-secondary"
              >
                {t('gridView')}
              </Link>
              <Link 
                to={`/quiz/${alphabet.scriptType}`} 
                className="btn btn-secondary"
              >
                {t('quiz')}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;