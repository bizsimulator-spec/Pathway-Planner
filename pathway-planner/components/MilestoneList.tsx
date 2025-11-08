
import React from 'react';
import { Goal, Milestone, MilestoneStatus } from '../types';
import { useAppContext } from '../context/AppContext';

interface MilestoneListProps {
  goal: Goal;
  isReadOnly?: boolean;
}

const MilestoneItem: React.FC<{ milestone: Milestone; onStatusChange: (status: MilestoneStatus) => void; isReadOnly?: boolean }> = ({ milestone, onStatusChange, isReadOnly }) => {
    
  const getStatusColor = (status: MilestoneStatus) => {
    switch (status) {
      case MilestoneStatus.COMPLETED:
        return 'text-secondary border-secondary';
      case MilestoneStatus.IN_PROGRESS:
        return 'text-accent border-accent';
      case MilestoneStatus.PENDING:
        return 'text-gray-400 border-gray-300';
    }
  };

  const handleStatusClick = (newStatus: MilestoneStatus) => {
      if (isReadOnly) return;
      onStatusChange(newStatus);
  };
  
  const statusIndicator = (status: MilestoneStatus, label: string, icon: React.ReactNode) => {
    const isSelected = milestone.status === status;
    return (
        <button
            disabled={isReadOnly}
            onClick={() => handleStatusClick(status)}
            className={`flex items-center space-x-1 px-2 py-1 text-xs rounded-full border ${isSelected ? 'bg-opacity-10' : 'bg-transparent'} ${
                status === MilestoneStatus.COMPLETED ? (isSelected ? 'bg-green-100 border-green-500 text-green-700' : 'text-gray-500 border-gray-300') :
                status === MilestoneStatus.IN_PROGRESS ? (isSelected ? 'bg-yellow-100 border-yellow-500 text-yellow-700' : 'text-gray-500 border-gray-300') :
                (isSelected ? 'bg-gray-100 border-gray-500 text-gray-700' : 'text-gray-500 border-gray-300')
            } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
            {icon}
            <span>{label}</span>
        </button>
    );
  };

  return (
    <li className="py-3 flex flex-col sm:flex-row sm:items-center justify-between space-y-2 sm:space-y-0">
      <p className={`flex-grow ${milestone.status === MilestoneStatus.COMPLETED ? 'line-through text-gray-500' : ''}`}>
        {milestone.title}
      </p>
      <div className="flex space-x-2">
         {statusIndicator(MilestoneStatus.PENDING, "To Do", <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><circle cx="12" cy="12" r="9" strokeWidth="2" /></svg>)}
         {statusIndicator(MilestoneStatus.IN_PROGRESS, "Doing", <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072M20 4v.01M4 20v.01M8.464 8.464a5 5 0 017.072 0" /></svg>)}
         {statusIndicator(MilestoneStatus.COMPLETED, "Done", <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>)}
      </div>
    </li>
  );
};


const MilestoneList: React.FC<MilestoneListProps> = ({ goal, isReadOnly = false }) => {
  const { updateMilestoneStatus } = useAppContext();

  return (
    <div className="px-6 py-4">
      <h4 className="font-semibold text-gray-700">Steps to Success:</h4>
      <ul className="divide-y divide-base-200 mt-2">
        {goal.milestones.map(milestone => (
          <MilestoneItem
            key={milestone.id}
            milestone={milestone}
            isReadOnly={isReadOnly}
            onStatusChange={(status) => updateMilestoneStatus(goal.id, milestone.id, status)}
          />
        ))}
      </ul>
    </div>
  );
};

export default MilestoneList;
