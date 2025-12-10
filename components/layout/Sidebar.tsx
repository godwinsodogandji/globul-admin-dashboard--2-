
import React from 'react';
import { HomeIcon, UsersIcon, FileTextIcon, BarChartIcon, SettingsIcon, FeatherIcon, DollarSignIcon, StarIcon, MegaphoneIcon } from '../icons';
import type { ViewType } from '../../types';
import { useTranslation } from '../../contexts/LanguageContext';

interface SidebarProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
  return (
    <li
      onClick={onClick}
      className={`
        flex items-center p-3 my-1 rounded-lg cursor-pointer transition-all duration-200
        ${isActive
          ? 'bg-brand-accent text-brand-light-text font-bold shadow-lg'
          : 'text-slate-500 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white'
        }
      `}
    >
      {icon}
      <span className="ml-4">{label}</span>
    </li>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const { t } = useTranslation();

  const navItems = [
    { id: 'dashboard', label: t('sidebar.dashboard'), icon: <HomeIcon className="h-6 w-6" /> },
    { id: 'users', label: t('sidebar.users'), icon: <UsersIcon className="h-6 w-6" /> },
    { id: 'content', label: t('sidebar.content'), icon: <FileTextIcon className="h-6 w-6" /> },
    { id: 'subscriptions', label: t('sidebar.subscriptions'), icon: <DollarSignIcon className="h-6 w-6" /> },
    { id: 'featuring', label: t('sidebar.featuring'), icon: <StarIcon className="h-6 w-6" /> },
    { id: 'advertising', label: t('sidebar.advertising'), icon: <MegaphoneIcon className="h-6 w-6" /> },
    { id: 'analytics', label: t('sidebar.analytics'), icon: <BarChartIcon className="h-6 w-6" /> },
    { id: 'settings', label: t('sidebar.settings'), icon: <SettingsIcon className="h-6 w-6" /> },
  ];

  return (
    <div className="w-64 bg-brand-light-card dark:bg-brand-dark-card p-5 flex flex-col h-full border-r border-slate-200 dark:border-slate-700 shadow-2xl">
      <div className="flex items-center mb-10">
        <FeatherIcon className="h-8 w-8 text-brand-accent" />
        <h1 className="ml-2 text-3xl font-serif font-bold text-brand-light-text dark:text-white">Globul</h1>
      </div>
      <nav>
        <ul>
          {navItems.map((item) => (
            <NavItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              isActive={currentView === item.id}
              onClick={() => setCurrentView(item.id as ViewType)}
            />
          ))}
        </ul>
      </nav>
      <div className="mt-auto p-4 bg-slate-100 dark:bg-slate-900 rounded-lg text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">{t('sidebar.copyright')}</p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{t('sidebar.version')}</p>
      </div>
    </div>
  );
};

export default Sidebar;