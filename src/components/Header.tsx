import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSelector from './LanguageSelector';

const Header: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <Link to="/" className="logo">
            <h1>{t('appTitle')}</h1>
          </Link>
        </div>
        
        <nav className="nav">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') && location.pathname === '/' ? 'active' : ''}`}
          >
            {t('home')}
          </Link>
          <Link 
            to="/flashcards" 
            className={`nav-link ${isActive('/flashcards') ? 'active' : ''}`}
          >
            {t('flashcards')}
          </Link>
          <Link 
            to="/alphabet" 
            className={`nav-link ${isActive('/alphabet') ? 'active' : ''}`}
          >
            {t('gridView')}
          </Link>
          <Link 
            to="/quiz" 
            className={`nav-link ${isActive('/quiz') ? 'active' : ''}`}
          >
            {t('quiz')}
          </Link>
          <Link 
            to="/settings" 
            className={`nav-link ${isActive('/settings') ? 'active' : ''}`}
          >
            {t('settings')}
          </Link>
        </nav>
        
        <div className="header-right">
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
};

export default Header;