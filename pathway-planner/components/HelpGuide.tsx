
import React from 'react';
import HelpCard from './ui/HelpCard';

// Define simple SVG icons for the help cards
const AddGoalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line>
    </svg>
);
const CategoryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>
    </svg>
);
const AIStepsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
       <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 18a1.5 1.5 0 0 0 1.5-1.5v-1.5a1.5 1.5 0 0 0-3 0V15A1.5 1.5 0 0 0 12 18z"/><path d="M12 6a1.5 1.5 0 0 0-1.5 1.5v3a1.5 1.5 0 0 0 3 0v-3A1.5 1.5 0 0 0 12 6z"/>
    </svg>
);
const UpdateProgressIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
    </svg>
);
const AchievementsIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
);
const TrackSuccessIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>
    </svg>
);

interface HelpGuideProps {
    isExpanded: boolean;
    onToggle: () => void;
}

const HelpGuide: React.FC<HelpGuideProps> = ({ isExpanded, onToggle }) => {
    return (
        <div className="animate-fade-in-down bg-blue-50 rounded-lg border border-blue-200 overflow-hidden" style={{ animationDelay: '100ms' }}>
            <button
                onClick={onToggle}
                className="w-full flex justify-between items-center p-4 text-left focus:outline-none focus:bg-blue-100 transition-colors"
                aria-expanded={isExpanded}
                aria-controls="help-guide-content"
            >
                <h2 className="text-2xl font-bold text-gray-800">How to Use Pathway Planner</h2>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-6 w-6 text-primary transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            <div
                id="help-guide-content"
                className={`transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
            >
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 border-t border-blue-200">
                    <HelpCard
                        icon={<AddGoalIcon />}
                        text="Press the '+ Add Goal' button to start a new goal."
                    />
                    <HelpCard
                        icon={<CategoryIcon />}
                        text="Choose a life area for your goal, like 'Health'."
                    />
                    <HelpCard
                        icon={<AIStepsIcon />}
                        text="Use the 'Help me make steps' button for ideas."
                    />
                    <HelpCard
                        icon={<UpdateProgressIcon />}
                        text="Update your steps to 'Doing' or 'Done' as you go."
                    />
                    <HelpCard
                        icon={<AchievementsIcon />}
                        text="Earn badges for setting goals and making progress."
                    />
                    <HelpCard
                        icon={<TrackSuccessIcon />}
                        text="Watch your progress bar grow as you complete steps!"
                    />
                </div>
            </div>
        </div>
    );
};

export default HelpGuide;