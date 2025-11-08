
import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import GoalCard from '../GoalCard';
import { User } from '../../types';

const SupportCircleDashboard: React.FC = () => {
  const { currentUser, users, getGoalsForUser } = useAppContext();
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  if (!currentUser) return null;

  const managedUsers = users.filter(u => currentUser.managedUserIds?.includes(u.id));
  const selectedUser = users.find(u => u.id === selectedUserId);
  const selectedUserGoals = selectedUserId ? getGoalsForUser(selectedUserId) : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Support Circle Dashboard</h1>
        <p className="text-gray-600 mt-1">Monitor and support progress for {currentUser.name}.</p>
      </div>

      <div>
        <label htmlFor="user-select" className="block text-sm font-medium text-gray-700">Select a user to view their pathway:</label>
        <select
          id="user-select"
          onChange={(e) => setSelectedUserId(e.target.value)}
          value={selectedUserId || ''}
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
        >
          <option value="" disabled>-- Select a user --</option>
          {managedUsers.map(user => (
            <option key={user.id} value={user.id}>{user.name}</option>
          ))}
        </select>
      </div>

      {selectedUser && (
        <div>
          <h2 className="text-2xl font-bold mb-4">Progress for {selectedUser.name}</h2>
          <div className="space-y-4">
            {selectedUserGoals.length > 0 ? (
                selectedUserGoals.map(goal => <GoalCard key={goal.id} goal={goal} isReadOnly={true} />)
            ) : (
                 <div className="text-center py-8 bg-base-200 rounded-lg">
                    <p>{selectedUser.name} has not set any goals yet.</p>
                </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SupportCircleDashboard;
