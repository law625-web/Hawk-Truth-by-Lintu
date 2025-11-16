import React, { useState } from 'react';
import Header from './components/Header';
import UserView from './components/UserView';
import AdminView from './components/AdminView';

export type AppView = 'user' | 'admin';

// FIX: Added the App component definition, which was missing.
const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('user');

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Header currentView={currentView} setView={setCurrentView} />
      <main className="container mx-auto p-4 md:p-8">
        {currentView === 'user' ? <UserView /> : <AdminView />}
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm border-t border-gray-800 mt-8">
        <p>HawkTruth AI™ &copy; {new Date().getFullYear()}. An AI-powered text verification tool.</p>
      </footer>
    </div>
  );
};

// FIX: Added the default export for the App component.
export default App;
