
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Goal, Milestone, MilestoneStatus, Role } from '../types';
import { MOCK_USERS, MOCK_GOALS } from '../constants';

type NewUserPayload = {
    name: string;
    phone: string;
    avatar: string;
    accessibilityPrefs: {
        textSize: 'standard' | 'large';
    };
}

interface AppContextType {
  users: User[];
  goals: Goal[];
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  updateMilestoneStatus: (goalId: string, milestoneId: string, status: MilestoneStatus) => void;
  addGoal: (goal: Goal) => void;
  getGoalsForUser: (userId: string) => Goal[];
  addUser: (name: string, phone: string) => void;
  assignSupporter: (supporterId: string, serviceUserId: string) => void;
  createServiceUser: (data: NewUserPayload) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [goals, setGoals] = useState<Goal[]>(MOCK_GOALS);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const updateMilestoneStatus = (goalId: string, milestoneId: string, status: MilestoneStatus) => {
    setGoals(prevGoals =>
      prevGoals.map(goal => {
        if (goal.id === goalId) {
          const updatedMilestones = goal.milestones.map(milestone => {
            if (milestone.id === milestoneId) {
              return { ...milestone, status };
            }
            return milestone;
          });
          return { ...goal, milestones: updatedMilestones };
        }
        return goal;
      })
    );
  };

  const addGoal = (goal: Goal) => {
    setGoals(prevGoals => [...prevGoals, goal]);
  };

  const getGoalsForUser = (userId: string) => {
    return goals.filter(goal => goal.userId === userId);
  };

  const addUser = (name: string, phone: string) => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      role: Role.SERVICE_USER,
      avatar: `https://i.pravatar.cc/150?u=user-${Date.now()}`,
      phone,
    };
    setUsers(prevUsers => [...prevUsers, newUser]);
  };

  const createServiceUser = (data: NewUserPayload) => {
    const newUser: User = {
        ...data,
        id: `user-${Date.now()}`,
        role: Role.SERVICE_USER,
    };
    setUsers(prevUsers => [...prevUsers, newUser]);
    setCurrentUser(newUser);
  };

  const assignSupporter = (supporterId: string, serviceUserId: string) => {
    setUsers(prevUsers =>
      prevUsers.map(user => {
        if (user.id === supporterId) {
          const managedIds = user.managedUserIds || [];
          if (!managedIds.includes(serviceUserId)) {
            return { ...user, managedUserIds: [...managedIds, serviceUserId] };
          }
        }
        return user;
      })
    );
    // In a real app, you might want to show a success notification.
    alert('Supporter assigned successfully!');
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const value = {
    users,
    goals,
    currentUser,
    setCurrentUser,
    updateMilestoneStatus,
    addGoal,
    getGoalsForUser,
    addUser,
    assignSupporter,
    createServiceUser,
    logout
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};