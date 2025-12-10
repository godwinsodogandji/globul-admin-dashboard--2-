
import React, { useState } from 'react';
import type { ViewType } from '../../types';
import { useTheme } from '../../contexts/ThemeContext';
import { useTranslation } from '../../contexts/LanguageContext';
import { SunIcon, MoonIcon, GlobeIcon, LogOutIcon, ChevronDownIcon } from '../icons';

interface HeaderProps {
  currentView: ViewType;
}

const viewTitleKeys: Record<ViewType, string> = {
  dashboard: 'viewTitles.dashboard',
  users: 'viewTitles.users',
  content: 'viewTitles.content',
  subscriptions: 'viewTitles.subscriptions',
  featuring: 'viewTitles.featuring',
  advertising: 'viewTitles.advertising',
  analytics: 'viewTitles.analytics',
  settings: 'viewTitles.settings',
};


const Header: React.FC<HeaderProps> = ({ currentView }) => {
  const { theme, toggleTheme } = useTheme();
  const { t, setLanguage, language } = useTranslation();
  const title = t(viewTitleKeys[currentView]);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);


  return (
    <header className="flex items-center justify-between p-4 bg-brand-light-card dark:bg-brand-dark-card border-b border-slate-200 dark:border-slate-700">
      <h1 className="text-2xl font-serif font-bold text-brand-light-text dark:text-white capitalize">{title}</h1>
      <div className="flex items-center space-x-2 md:space-x-4">
        <div className="relative hidden sm:block">
          <input
            type="text"
            placeholder={t('header.searchPlaceholder')}
            className="bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-white rounded-full py-1.5 px-4 focus:outline-none focus:ring-2 focus:ring-brand-accent w-32 md:w-64 transition-all"
          />
        </div>

        <div className="relative">
            <button
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                onBlur={() => setTimeout(() => setIsLangDropdownOpen(false), 200)}
                className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                aria-label="Change language"
            >
                <GlobeIcon className="w-5 h-5" />
            </button>
            {isLangDropdownOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-brand-light-card dark:bg-brand-dark-card border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl z-10 animate-fade-in-down">
                    <button onClick={() => { setLanguage('en'); setIsLangDropdownOpen(false); }} className={`block w-full text-left px-4 py-2 text-sm ${language === 'en' ? 'font-bold text-brand-accent' : 'text-slate-700 dark:text-slate-200'} hover:bg-slate-100 dark:hover:bg-slate-700`}>English</button>
                    <button onClick={() => { setLanguage('fr'); setIsLangDropdownOpen(false); }} className={`block w-full text-left px-4 py-2 text-sm ${language === 'fr' ? 'font-bold text-brand-accent' : 'text-slate-700 dark:text-slate-200'} hover:bg-slate-100 dark:hover:bg-slate-700`}>Français</button>
                </div>
            )}
        </div>

        <button 
          onClick={toggleTheme} 
          className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-accent"
          aria-label={t('header.toggleTheme')}
        >
          {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
        </button>
        
        <div className="relative">
            <button
                onClick={() => setIsProfileDropdownOpen(prev => !prev)}
                onBlur={() => setTimeout(() => setIsProfileDropdownOpen(false), 200)}
                className="flex items-center space-x-2 p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                aria-haspopup="true"
                aria-expanded={isProfileDropdownOpen}
            >
                <img
                    src="https://picsum.photos/seed/admin/40/40"
                    alt={t('header.adminName')}
                    className="w-10 h-10 rounded-full border-2 border-brand-accent"
                />
                <div className='hidden md:block text-left'>
                    <p className="font-semibold text-brand-light-text dark:text-white">{t('header.adminName')}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t('header.adminTeam')}</p>
                </div>
                <ChevronDownIcon className="hidden md:block w-4 h-4 text-slate-500 dark:text-slate-400" />
            </button>
            {isProfileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-brand-light-card dark:bg-brand-dark-card border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl z-10 animate-fade-in-down">
                    <div className="p-3 border-b border-slate-200 dark:border-slate-700">
                        <p className="font-semibold text-brand-light-text dark:text-white truncate">{t('header.adminName')}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{t('header.adminEmail')}</p>
                    </div>
                    <div className="p-2">
                        <button
                            onClick={() => alert('Logout clicked!')}
                            className="flex items-center w-full text-left px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-500/10 rounded-md font-medium transition-colors"
                        >
                            <LogOutIcon className="w-4 h-4 mr-3" />
                            <span>{t('header.logout')}</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
      </div>
    </header>
  );
};

export default Header;