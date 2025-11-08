
import React, { useState } from 'react';
import LoginView from '../components/auth/LoginView';
import ProfileSetupWizard from '../components/auth/ProfileSetupWizard';

const AuthPage: React.FC = () => {
    const [view, setView] = useState<'login' | 'setup'>('login');

    const renderContent = () => {
        switch(view) {
            case 'login':
                return <LoginView onStartSetup={() => setView('setup')} />;
            case 'setup':
                return <ProfileSetupWizard onCancel={() => setView('login')} />;
            default:
                return <LoginView onStartSetup={() => setView('setup')} />;
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-xl shadow-lg animate-fade-in-down">
                <div className="text-center">
                    <div className="flex justify-center items-center gap-2 mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                        <span className="text-3xl font-bold text-primary">Pathway Planner</span>
                    </div>
                </div>
                {renderContent()}
            </div>
        </div>
    );
};

export default AuthPage;
