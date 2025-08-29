import React from 'react';
import { useTranslation } from 'react-i18next';
import { type AlphabetData } from '../data/alphabets';
import AudioButton from './AudioButton';

interface QuizQuestionProps {
  question: {
    type: 'character' | 'ipa' | 'name';
    letter: {
      character: string;
      name: string;
      ipa: string;
      transliteration: string;
    };
    question: string;
    options: string[];
    correctAnswer: string;
  };
  alphabet: AlphabetData;
  onAnswerSelect: (answer: string) => void;
  selectedAnswer: string | null;
  showResult: boolean;
}

const QuizQuestion: React.FC<QuizQuestionProps> = ({
  question,
  alphabet,
  onAnswerSelect,
  selectedAnswer,
  showResult
}) => {
  const { t } = useTranslation();

  const getOptionClass = (option: string) => {
    let baseClass = 'quiz-option';
    
    if (selectedAnswer === null) {
      return baseClass;
    }
    
    if (option === question.correctAnswer) {
      return `${baseClass} correct`;
    } else if (option === selectedAnswer && option !== question.correctAnswer) {
      return `${baseClass} incorrect`;
    } else {
      return `${baseClass} disabled`;
    }
  };

  return (
    <div className="quiz-question-container">
      <div className="question-display">
        {question.type === 'name' && (
          <div className="question-character">
            <span 
              className={`character-large ${alphabet.direction === 'rtl' ? 'rtl' : 'ltr'}`}
            >
              {question.letter.character}
            </span>
            <AudioButton text={question.letter.character} language={alphabet.script} />
          </div>
        )}
        
        <h3 className="question-text">{question.question}</h3>
      </div>
      
      <div className="quiz-options">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={getOptionClass(option)}
            onClick={() => onAnswerSelect(option)}
            disabled={selectedAnswer !== null}
          >
            <span 
              className={question.type === 'character' && alphabet.direction === 'rtl' ? 'rtl' : 'ltr'}
            >
              {option}
            </span>
            {question.type === 'character' && (
              <AudioButton text={option} language={alphabet.script} />
            )}
          </button>
        ))}
      </div>
      
      {showResult && (
        <div className="result-feedback">
          {selectedAnswer === question.correctAnswer ? (
            <div className="feedback correct-feedback">
              <div className="feedback-icon">✓</div>
              <div className="feedback-text">{t('correct')}</div>
            </div>
          ) : (
            <div className="feedback incorrect-feedback">
              <div className="feedback-icon">✗</div>
              <div className="feedback-text">
                {t('incorrect')} - {t('correct')}: {question.correctAnswer}
              </div>
            </div>
          )}
          
          {/* Show additional character information */}
          <div className="answer-details">
            <div className="character-info">
              <span 
                className={`character-small ${alphabet.direction === 'rtl' ? 'rtl' : 'ltr'}`}
              >
                {question.letter.character}
              </span>
              <div className="character-meta">
                <div className="meta-item">
                  <span className="meta-label">{t('name')}:</span>
                  <span className="meta-value">{question.letter.name}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">{t('ipa')}:</span>
                  <span className="meta-value ipa">{question.letter.ipa}</span>
                </div>
                {question.letter.transliteration && (
                  <div className="meta-item">
                    <span className="meta-label">{t('transliteration')}:</span>
                    <span className="meta-value">{question.letter.transliteration}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizQuestion;