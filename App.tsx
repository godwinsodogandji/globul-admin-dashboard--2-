
import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './components/Dashboard';
import UserManagement from './components/UserManagement';
import ContentModeration from './components/ContentModeration';
import SubscriptionManagement from './components/SubscriptionManagement';
import FeaturingManagement from './components/FeaturingManagement';
import AdvertisingManagement from './components/AdvertisingManagement';
import Analytics from './components/Analytics';
import Settings from './components/Settings';
import type { ViewType } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard setCurrentView={setCurrentView} />;
      case 'users':
        return <UserManagement />;
      case 'content':
        return <ContentModeration />;
      case 'subscriptions':
        return <SubscriptionManagement />;
      case 'featuring':
        return <FeaturingManagement />;
      case 'advertising':
        return <AdvertisingManagement />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="flex h-screen text-brand-light-text dark:text-brand-dark-text font-sans">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header currentView={currentView} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 lg:p-8">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;