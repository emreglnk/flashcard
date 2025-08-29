import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSelector from '../components/LanguageSelector';

interface Settings {
  nativeLanguage: string;
  audioEnabled: boolean;
  autoPlay: boolean;
}

const Settings: React.FC = () => {
  const { t } = useTranslation();
  
  const [settings, setSettings] = useState<Settings>({
    nativeLanguage: 'tr',
    audioEnabled: true,
    autoPlay: false
  });

  // Load settings from localStorage on component mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('flashcard-settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error('Error parsing saved settings:', error);
      }
    }
  }, []);

  // Save settings to localStorage whenever settings change
  useEffect(() => {
    localStorage.setItem('flashcard-settings', JSON.stringify(settings));
  }, [settings]);

  const handleSettingChange = (key: keyof Settings, value: string | boolean) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="settings">
      <div className="settings-container">
        <h2>{t('settings')}</h2>
        
        <div className="settings-section">
          <h3>{t('language')}</h3>
          <div className="setting-item">
            <label htmlFor="native-language">{t('nativeLanguage')}</label>
            <LanguageSelector />
          </div>
        </div>
        
        <div className="settings-section">
          <h3>{t('pronunciation_audio')}</h3>
          
          <div className="setting-item">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.audioEnabled}
                onChange={(e) => handleSettingChange('audioEnabled', e.target.checked)}
              />
              <span className="checkbox-custom"></span>
              {t('audioEnabled')}
            </label>
            <p className="setting-description">
              Enable or disable audio pronunciation for characters and words
            </p>
          </div>
          
          <div className="setting-item">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.autoPlay}
                onChange={(e) => handleSettingChange('autoPlay', e.target.checked)}
                disabled={!settings.audioEnabled}
              />
              <span className="checkbox-custom"></span>
              {t('autoPlay')}
            </label>
            <p className="setting-description">
              Automatically play pronunciation when showing flashcard answers
            </p>
          </div>
        </div>
        
        <div className="settings-section">
          <h3>App Information</h3>
          
          <div className="app-info">
            <div className="info-item">
              <span className="info-label">Version:</span>
              <span className="info-value">1.0.0</span>
            </div>
            
            <div className="info-item">
              <span className="info-label">Alphabets:</span>
              <span className="info-value">4 ({t('cyrillic')}, {t('arabic')}, {t('ottoman')}, {t('old-turkic')})</span>
            </div>
            
            <div className="info-item">
              <span className="info-label">Languages:</span>
              <span className="info-value">2 ({t('turkish')}, {t('english')})</span>
            </div>
          </div>
        </div>
        
        <div className="settings-section danger-zone">
          <h3>Data Management</h3>
          
          <div className="setting-item">
            <button 
              className="btn btn-danger" 
              onClick={clearData}
            >
              Clear All Data
            </button>
            <p className="setting-description warning">
              This will remove all your progress and settings. This action cannot be undone.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;