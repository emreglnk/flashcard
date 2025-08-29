import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Home from './pages/Home';
import Flashcards from './pages/Flashcards';
import AlphabetGrid from './pages/AlphabetGrid';
import Quiz from './pages/Quiz';
import Settings from './pages/Settings';
import './App.css';

function App() {
  const { i18n } = useTranslation();

  React.useEffect(() => {
    // Set HTML language attribute
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/flashcards/:script" element={<Flashcards />} />
            <Route path="/alphabet" element={<AlphabetGrid />} />
            <Route path="/alphabet/:script" element={<AlphabetGrid />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/quiz/:alphabet" element={<Quiz />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
