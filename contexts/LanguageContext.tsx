
import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { translations } from '../locales/translations';

type Language = 'en' | 'fr';

// A function that takes a key and returns a string
type TFunction = (key: string) => string;

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: TFunction;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Helper to get nested values from an object using a dot-notation string
const getNestedTranslation = (language: Language, key: string): string => {
    const translationFile = translations[language];
    return key.split('.').reduce((obj, k) => (obj && obj[k] !== 'undefined' ? obj[k] : key), translationFile as any) || key;
}

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const storedLang = localStorage.getItem('language') as Language | null;
    const browserLang = navigator.language.split('-')[0] as Language;

    if (storedLang && ['en', 'fr'].includes(storedLang)) {
      setLanguage(storedLang);
    } else if (browserLang === 'fr') {
      setLanguage('fr');
    } else {
      setLanguage('en');
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
      return getNestedTranslation(language, key);
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};