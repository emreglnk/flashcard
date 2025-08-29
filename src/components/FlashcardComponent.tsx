import React from 'react';
import { useTranslation } from 'react-i18next';
import { type AlphabetLetter, type AlphabetData } from '../data/alphabets';
import AudioButton from './AudioButton';

interface FlashcardComponentProps {
  letter: AlphabetLetter;
  alphabet: AlphabetData;
  isFlipped: boolean;
  onFlip: () => void;
}

const FlashcardComponent: React.FC<FlashcardComponentProps> = ({
  letter,
  alphabet,
  isFlipped,
  onFlip
}) => {
  const { t } = useTranslation();

  return (
    <div className="flashcard-wrapper">
      <div 
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={onFlip}
      >
        {/* Front side - Character */}
        <div className="flashcard-front">
          <div className="card-content">
            <div className="alphabet-name">
              {t(alphabet.script)}
            </div>
            <div 
              className={`character-display ${alphabet.direction === 'rtl' ? 'rtl' : 'ltr'}`}
            >
              {letter.character}
            </div>
            <div className="tap-hint">
              {t('showAnswer')}
            </div>
          </div>
        </div>

        {/* Back side - Details */}
        <div className="flashcard-back">
          <div className="card-content">
            <div className="character-info">
              <div className="character-header">
                <span 
                  className={`character-small ${alphabet.direction === 'rtl' ? 'rtl' : 'ltr'}`}
                >
                  {letter.character}
                </span>
                <AudioButton text={letter.character} language={alphabet.script} />
              </div>
              
              <div className="info-grid">
                <div className="info-item">
                  <label>{t('name')}:</label>
                  <span>{letter.name}</span>
                </div>
                
                <div className="info-item">
                  <label>{t('ipa')}:</label>
                  <span className="ipa">{letter.ipa}</span>
                </div>
                
                <div className="info-item">
                  <label>{t('transliteration')}:</label>
                  <span>{letter.transliteration || '—'}</span>
                </div>
              </div>
              
              {letter.examples && letter.examples.length > 0 && (
                <div className="examples">
                  <label>{t('examples')}:</label>
                  <div className="examples-list">
                    {letter.examples.map((example, index) => (
                      <div key={index} className="example-item">
                        <div className="example-word">
                          <span 
                            className={`word ${alphabet.direction === 'rtl' ? 'rtl' : 'ltr'}`}
                          >
                            {example.word}
                          </span>
                          <AudioButton text={example.word} language={alphabet.script} />
                        </div>
                        <div className="example-meaning">
                          {example.meaning}
                        </div>
                        <div className="example-ipa">
                          {example.ipa}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="tap-hint">
              {t('hideAnswer')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlashcardComponent;