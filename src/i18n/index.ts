import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
  en: {
    translation: {
      // Navigation
      home: 'Home',
      flashcards: 'Flashcards',
      quiz: 'Quiz',
      settings: 'Settings',
      
      // Alphabet names
      cyrillic: 'Cyrillic',
      arabic: 'Arabic',
      ottoman: 'Ottoman Turkish',
      'old-turkic': 'Old Turkic',
      
      // App info
      appTitle: 'Alphabet Flashcards',
      appDescription: 'Learn ancient and modern alphabets with interactive flashcards and quizzes',
      
      // UI Elements
      language: 'Language',
      selectAlphabet: 'Select Alphabet',
      startLearning: 'Start Learning',
      startQuiz: 'Start Quiz',
      next: 'Next',
      previous: 'Previous',
      finish: 'Finish',
      playAudio: 'Play Audio',
      showAnswer: 'Show Answer',
      hideAnswer: 'Hide Answer',
      
      // Flashcard mode
      character: 'Character',
      name: 'Name',
      pronunciation: 'Pronunciation',
      transliteration: 'Transliteration',
      examples: 'Examples',
      meaning: 'Meaning',
      ipa: 'IPA',
      
      // Quiz mode
      score: 'Score',
      question: 'Question',
      chooseCorrect: 'Choose the correct answer',
      correct: 'Correct!',
      incorrect: 'Incorrect',
      tryAgain: 'Try Again',
      quizComplete: 'Quiz Complete!',
      yourScore: 'Your Score',
      percentage: '{{score}}/{{total}} ({{percent}}%)',
      
      // Settings
      nativeLanguage: 'Native Language',
      turkish: 'Turkish',
      english: 'English',
      audioEnabled: 'Audio Enabled',
      autoPlay: 'Auto Play Audio',
      
      // Audio
      pronunciation_audio: 'Pronunciation Audio',
      listen: 'Listen',
      
      // Questions types
      whatCharacter: 'What character is this?',
      whatSound: 'What sound does this character make?',
      whatName: 'What is the name of this character?',
      
      // Common
      loading: 'Loading...',
      error: 'Error',
      retry: 'Retry',
      close: 'Close',
      
      // Progress
      progress: 'Progress',
      completed: 'Completed',
      remaining: 'Remaining',
      
      // Alphabet info
      alphabetInfo: 'Alphabet Information',
      totalLetters: 'Total Letters',
      writingDirection: 'Writing Direction',
      leftToRight: 'Left to Right',
      rightToLeft: 'Right to Left',
      
      // Study modes
      studyMode: 'Study Mode',
      flashcardMode: 'Flashcard Mode',
      quizMode: 'Quiz Mode',
      practiceMode: 'Practice Mode',
      
      // Views
      cardView: 'Card View',
      gridView: 'Grid View',
      alphabet: 'Alphabet'
    }
  },
  tr: {
    translation: {
      // Navigation
      home: 'Ana Sayfa',
      flashcards: 'Flash Kartlar',
      quiz: 'Quiz',
      settings: 'Ayarlar',
      
      // Alphabet names
      cyrillic: 'Kiril',
      arabic: 'Arapça',
      ottoman: 'Osmanlıca',
      'old-turkic': 'Göktürkçe',
      
      // App info
      appTitle: 'Alfabe Flash Kartları',
      appDescription: 'Etkileşimli flash kartlar ve quizler ile antik ve modern alfabeleri öğrenin',
      
      // UI Elements
      language: 'Dil',
      selectAlphabet: 'Alfabe Seçin',
      startLearning: 'Öğrenmeye Başla',
      startQuiz: 'Quiz Başlat',
      next: 'Sonraki',
      previous: 'Önceki',
      finish: 'Bitir',
      playAudio: 'Sesi Çal',
      showAnswer: 'Cevabı Göster',
      hideAnswer: 'Cevabı Gizle',
      
      // Flashcard mode
      character: 'Karakter',
      name: 'İsim',
      pronunciation: 'Telaffuz',
      transliteration: 'Çevriyazı',
      examples: 'Örnekler',
      meaning: 'Anlam',
      ipa: 'IPA',
      
      // Quiz mode
      score: 'Puan',
      question: 'Soru',
      chooseCorrect: 'Doğru cevabı seçin',
      correct: 'Doğru!',
      incorrect: 'Yanlış',
      tryAgain: 'Tekrar Dene',
      quizComplete: 'Quiz Tamamlandı!',
      yourScore: 'Puanınız',
      percentage: '{{score}}/{{total}} (%{{percent}})',
      
      // Settings
      nativeLanguage: 'Ana Dil',
      turkish: 'Türkçe',
      english: 'İngilizce',
      audioEnabled: 'Ses Açık',
      autoPlay: 'Otomatik Ses Çal',
      
      // Audio
      pronunciation_audio: 'Telaffuz Sesi',
      listen: 'Dinle',
      
      // Questions types
      whatCharacter: 'Bu hangi karakterdir?',
      whatSound: 'Bu karakter nasıl okunur?',
      whatName: 'Bu karakterin adı nedir?',
      
      // Common
      loading: 'Yükleniyor...',
      error: 'Hata',
      retry: 'Tekrar Dene',
      close: 'Kapat',
      
      // Progress
      progress: 'İlerleme',
      completed: 'Tamamlanan',
      remaining: 'Kalan',
      
      // Alphabet info
      alphabetInfo: 'Alfabe Bilgisi',
      totalLetters: 'Toplam Harf',
      writingDirection: 'Yazım Yönü',
      leftToRight: 'Soldan Sağa',
      rightToLeft: 'Sağdan Sola',
      
      // Study modes
      studyMode: 'Çalışma Modu',
      flashcardMode: 'Flash Kart Modu',
      quizMode: 'Quiz Modu',
      practiceMode: 'Pratik Modu',
      
      // Views
      cardView: 'Kart Görünümü',
      gridView: 'Izgara Görünümü',
      alphabet: 'Alfabesi'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'tr', // Default language is Turkish
    fallbackLng: 'en',
    
    interpolation: {
      escapeValue: false // React already does escaping
    },
    
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage']
    }
  });

export default i18n;