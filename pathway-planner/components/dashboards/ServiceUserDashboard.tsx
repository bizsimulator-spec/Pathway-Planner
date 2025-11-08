
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../../context/AppContext';
import { MilestoneStatus } from '../../types';
import GoalCard from '../GoalCard';
import AddGoalForm from '../AddGoalForm';
import Badge from '../ui/Badge';
import { BADGES } from '../../constants';
import HelpGuide from '../HelpGuide';

const ServiceUserDashboard: React.FC = () => {
  const { currentUser, getGoalsForUser } = useAppContext();
  const [isAddingGoal, setIsAddingGoal] = useState(false);
  const [isHelpVisible, setIsHelpVisible] = useState(true);

  if (!currentUser) return null;

  const userGoals = getGoalsForUser(currentUser.id);

  const earnedBadges = useMemo(() => {
    const badges = [];
    if (userGoals.length > 0) {
        badges.push(BADGES[0]); // Goal Setter
    }
    const hasCompletedMilestone = userGoals.some(g => g.milestones.some(m => m.status === MilestoneStatus.COMPLETED));
    if (hasCompletedMilestone) {
        badges.push(BADGES[1]); // First Step
    }
    const hasCompletedGoal = userGoals.some(g => g.milestones.every(m => m.status === MilestoneStatus.COMPLETED));
    if(hasCompletedGoal){
        badges.push(BADGES[2]); // Achiever
    }
    return badges;
  }, [userGoals]);


  return (
    <div className="space-y-8">
      <div className="animate-fade-in-down">
        <h1 className="text-3xl font-bold">Hello, {currentUser.name}!</h1>
        <p className="text-gray-600 mt-1">Here's a look at your personal pathway to success.</p>
      </div>

      {/* Help Guide Section */}
      <HelpGuide isExpanded={isHelpVisible} onToggle={() => setIsHelpVisible(!isHelpVisible)} />
      
      {/* Badges and Rewards */}
      <div className="animate-fade-in-down" style={{ animationDelay: '150ms' }}>
        <h2 className="text-2xl font-bold mb-4">Your Achievements</h2>
        {earnedBadges.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {earnedBadges.map(badge => <Badge key={badge.id} badge={badge} />)}
            </div>
        ) : (
            <div className="text-center py-8 bg-base-200 rounded-lg">
                <p>Start working on your goals to earn badges!</p>
            </div>
        )}
      </div>

      {/* Goals Section */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">My Goals</h2>
          <button
            onClick={() => setIsAddingGoal(!isAddingGoal)}
            className="px-4 py-2 bg-primary text-white font-semibold rounded-lg shadow-md hover:bg-primary-focus focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-75"
          >
            {isAddingGoal ? 'Cancel' : '+ Add Goal'}
          </button>
        </div>
        
        {isAddingGoal && (
          <div className="mb-6">
            <AddGoalForm userId={currentUser.id} onGoalAdded={() => setIsAddingGoal(false)} />
          </div>
        )}

        <div className="space-y-4">
          {userGoals.length > 0 ? (
            userGoals.map((goal, index) => (
                <GoalCard 
                    key={goal.id}
                    goal={goal}
                    style={{ animationDelay: `${index * 100 + 300}ms` }}
                    className="animate-fade-in-up"
                />
            ))
          ) : (
            <div className="text-center py-8 bg-base-200 rounded-lg">
                <p>You haven't set any goals yet. Click 'Add Goal' to start your journey!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceUserDashboard;