import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { allAlphabets } from '../data/alphabets';
import type { AlphabetScript, AlphabetLetter } from '../data/alphabets';
import QuizQuestion from '../components/QuizQuestion';

interface QuizQuestionData {
  type: 'character' | 'ipa' | 'name';
  letter: AlphabetLetter;
  question: string;
  options: string[];
  correctAnswer: string;
}

const Quiz: React.FC = () => {
  const { t } = useTranslation();
  const { script } = useParams<{ script?: string }>();
  const navigate = useNavigate();
  
  const [selectedAlphabet, setSelectedAlphabet] = useState<AlphabetScript | null>(
    script as AlphabetScript || null
  );
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestionData[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState<boolean[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const generateQuizQuestions = (alphabet: AlphabetScript): QuizQuestionData[] => {
    const alphabetData = allAlphabets[alphabet];
    const questions: QuizQuestionData[] = [];
    const questionTypes: ('character' | 'ipa' | 'name')[] = ['character', 'ipa', 'name'];
    
    // Generate up to 10 questions
    const questionCount = Math.min(10, alphabetData.letters.length);
    const selectedLetters = alphabetData.letters
      .sort(() => 0.5 - Math.random())
      .slice(0, questionCount);

    selectedLetters.forEach((letter, index) => {
      const questionType = questionTypes[index % questionTypes.length];
      
      let question: string;
      let correctAnswer: string;
      let options: string[];

      const wrongAnswers = alphabetData.letters
        .filter(l => l !== letter)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);

      if (questionType === 'character') {
        question = `What is this character: ${letter.character}?`;
        correctAnswer = letter.name;
        options = [correctAnswer, ...wrongAnswers.map(l => l.name)];
      } else if (questionType === 'ipa') {
        question = `What is the IPA notation for: ${letter.character}?`;
        correctAnswer = letter.ipa;
        options = [correctAnswer, ...wrongAnswers.map(l => l.ipa)];
      } else {
        question = `Which character represents "${letter.name}"?`;
        correctAnswer = letter.character;
        options = [correctAnswer, ...wrongAnswers.map(l => l.character)];
      }

      // Shuffle options
      options = options.sort(() => 0.5 - Math.random());

      questions.push({
        type: questionType,
        letter,
        question,
        options,
        correctAnswer
      });
    });

    return questions;
  };

  useEffect(() => {
    if (selectedAlphabet && allAlphabets[selectedAlphabet]) {
      const questions = generateQuizQuestions(selectedAlphabet);
      setQuizQuestions(questions);
      setCurrentQuestionIndex(0);
      setScore(0);
      setUserAnswers([]);
      setQuizCompleted(false);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  }, [selectedAlphabet]);

  // If no alphabet is selected, show selection screen
  if (!selectedAlphabet || !allAlphabets[selectedAlphabet]) {
    return (
      <div className="quiz-selection">
        <h2>{t('selectAlphabet')}</h2>
        <div className="alphabet-selection-grid">
          {Object.entries(allAlphabets).map(([script, alphabet]) => (
            <button
              key={script}
              className="alphabet-selection-card"
              onClick={() => {
                setSelectedAlphabet(script as AlphabetScript);
                navigate(`/quiz/${script}`);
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
                {Math.min(10, alphabet.letters.length)} {t('question').toLowerCase()}s
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (quizCompleted) {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    
    return (
      <div className="quiz-completed">
        <div className="quiz-result">
          <h2>{t('quizComplete')}</h2>
          <div className="score-display">
            <div className="score-circle">
              <span className="score-percentage">{percentage}%</span>
            </div>
            <div className="score-details">
              <p>{t('yourScore')}</p>
              <p className="score-fraction">
                {t('percentage', { 
                  score, 
                  total: quizQuestions.length, 
                  percentage 
                })}
              </p>
            </div>
          </div>
          
          <div className="quiz-actions">
            <button 
              className="btn btn-primary" 
              onClick={() => {
                setCurrentQuestionIndex(0);
                setScore(0);
                setQuizCompleted(false);
                setUserAnswers([]);
                setShowResult(false);
                setSelectedAnswer(null);
                const questions = generateQuizQuestions(selectedAlphabet);
                setQuizQuestions(questions);
              }}
            >
              {t('tryAgain')}
            </button>
            <Link to="/" className="btn btn-secondary">
              {t('home')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!quizQuestions.length) {
    return <div className="loading">{t('loading')}</div>;
  }

  const currentQuestion = quizQuestions[currentQuestionIndex];

  const handleAnswerSelect = (answer: string) => {
    if (selectedAnswer !== null) return; // Prevent multiple selections

    setSelectedAnswer(answer);
    setShowResult(true);
    
    const isCorrect = answer === currentQuestion.correctAnswer;
    const newUserAnswers = [...userAnswers, isCorrect];
    setUserAnswers(newUserAnswers);

    if (isCorrect) {
      setScore(score + 1);
    }

    // Auto advance after 2 seconds
    setTimeout(() => {
      if (currentQuestionIndex < quizQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setQuizCompleted(true);
      }
    }, 2000);
  };

  return (
    <div className="quiz">
      <div className="quiz-header">
        <div className="breadcrumb">
          <Link to="/" className="breadcrumb-link">{t('home')}</Link>
          <span className="breadcrumb-separator">›</span>
          <Link to="/quiz" className="breadcrumb-link">{t('quiz')}</Link>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">{t(selectedAlphabet)}</span>
        </div>
        
        <div className="quiz-progress">
          <div className="progress-info">
            <span className="progress-text">
              {t('question')} {currentQuestionIndex + 1} / {quizQuestions.length}
            </span>
            <span className="score-text">
              {t('score')}: {score}
            </span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <QuizQuestion 
        question={currentQuestion}
        alphabet={allAlphabets[selectedAlphabet]}
        onAnswerSelect={handleAnswerSelect}
        selectedAnswer={selectedAnswer}
        showResult={showResult}
      />
    </div>
  );
};

export default Quiz;