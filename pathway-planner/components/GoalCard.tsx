
import React, { useState } from 'react';
import { Goal, MilestoneStatus } from '../types';
import { PATHWAY_CATEGORIES } from '../constants';
import Card from './ui/Card';
import ProgressBar from './ui/ProgressBar';
import MilestoneList from './MilestoneList';

interface GoalCardProps {
  goal: Goal;
  isReadOnly?: boolean;
  style?: React.CSSProperties;
  // FIX: Add className prop to allow passing custom classes for styling and animation.
  className?: string;
}

const GoalCard: React.FC<GoalCardProps> = ({ goal, isReadOnly, style, className }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const categoryInfo = PATHWAY_CATEGORIES.find(c => c.id === goal.category);

  const completedMilestones = goal.milestones.filter(m => m.status === MilestoneStatus.COMPLETED).length;
  const totalMilestones = goal.milestones.length;
  const progressPercentage = totalMilestones > 0 ? (completedMilestones / totalMilestones) * 100 : 0;

  return (
    <div style={style} className={className}>
        <Card className="flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <div className="p-4 flex items-start space-x-4 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
            <div className="flex-shrink-0 text-primary">
            {categoryInfo?.icon || <div className="w-8 h-8 bg-base-200 rounded"></div>}
            </div>
            <div className="flex-grow">
            <p className="text-sm font-medium text-primary">{goal.category}</p>
            <h3 className="text-lg font-bold text-content">{goal.title}</h3>
            <div className="mt-2 flex items-center space-x-3">
                <ProgressBar percentage={progressPercentage} />
                <span className="text-sm font-semibold text-gray-600">{Math.round(progressPercentage)}%</span>
            </div>
            </div>
            <div className="flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 text-gray-400 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
            </div>
        </div>
        {isExpanded && <MilestoneList goal={goal} isReadOnly={isReadOnly} />}
        </Card>
    </div>
  );
};

export default GoalCard;
