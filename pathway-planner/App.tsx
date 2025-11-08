
import React from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import RoleSwitcher from './components/RoleSwitcher';
import ServiceUserDashboard from './components/dashboards/ServiceUserDashboard';
import SupportCircleDashboard from './components/dashboards/SupportCircleDashboard';
import AgencyAdminDashboard from './components/dashboards/AgencyAdminDashboard';
import LocalAuthorityDashboard from './components/dashboards/LocalAuthorityDashboard';
import { Role } from './types';
import AuthPage from './pages/AuthPage';

const App: React.FC = () => {
  return (
    <AppProvider>
      <div className="bg-base-100 min-h-screen font-sans text-content">
        <MainContent />
      </div>
    </AppProvider>
  );
};

const MainContent: React.FC = () => {
  const { currentUser, logout } = useAppContext();

  const renderDashboard = () => {
    if (!currentUser) {
       return null; // Should not happen if MainContent is rendered
    }
    switch (currentUser.role) {
      case Role.SERVICE_USER:
        return <ServiceUserDashboard />;
      case Role.SUPPORT_CIRCLE:
        return <SupportCircleDashboard />;
      case Role.AGENCY_ADMIN:
        return <AgencyAdminDashboard />;
      case Role.LOCAL_AUTHORITY:
        return <LocalAuthorityDashboard />;
      default:
        return <div className="p-8 text-center">Invalid user role.</div>;
    }
  };
  
  if (!currentUser) {
    return <AuthPage />;
  }

  return (
    <div>
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                 <div className="flex-shrink-0 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    <span className="text-xl font-bold text-primary">Pathway Planner</span>
                </div>
                <div className="flex items-center space-x-4">
                   <RoleSwitcher />
                   <button onClick={logout} className="p-2 rounded-full hover:bg-base-200" aria-label="Logout">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {renderDashboard()}
      </main>
    </div>
  );
};

export default App;