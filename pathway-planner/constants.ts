import React from 'react';
import { Role, User, Goal, PathwayCategory, MilestoneStatus, Badge } from './types';

// Icons for UI
// FIX: Replaced JSX syntax with React.createElement to be compatible with .ts files.
const EmploymentIcon: React.FC<{className?: string}> = ({className}) => React.createElement('svg', {xmlns: "http://www.w3.org/2000/svg", className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round"}, React.createElement('path', {d: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"}), React.createElement('circle', {cx: "8.5", cy: "7", r: "4"}), React.createElement('polyline', {points: "17 11 19 13 23 9"}));
const IndependentLivingIcon: React.FC<{className?: string}> = ({className}) => React.createElement('svg', {xmlns: "http://www.w3.org/2000/svg", className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round"}, React.createElement('path', {d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}), React.createElement('polyline', {points: "9 22 9 12 15 12 15 22"}));
const CommunityInclusionIcon: React.FC<{className?: string}> = ({className}) => React.createElement('svg', {xmlns: "http://www.w3.org/2000/svg", className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round"}, React.createElement('path', {d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"}), React.createElement('circle', {cx: "9", cy: "7", r: "4"}), React.createElement('path', {d: "M23 21v-2a4 4 0 0 0-3-3.87"}), React.createElement('path', {d: "M16 3.13a4 4 0 0 1 0 7.75"}));
const HealthIcon: React.FC<{className?: string}> = ({className}) => React.createElement('svg', {xmlns: "http://www.w3.org/2000/svg", className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round"}, React.createElement('path', {d: "M22 12h-4l-3 9L9 3l-3 9H2"}));

export const PATHWAY_CATEGORIES = [
  // FIX: Replaced JSX syntax with React.createElement to be compatible with .ts files.
  { id: PathwayCategory.EMPLOYMENT, icon: React.createElement(EmploymentIcon, {className: "w-8 h-8"}) },
  { id: PathwayCategory.INDEPENDENT_LIVING, icon: React.createElement(IndependentLivingIcon, {className: "w-8 h-8"}) },
  { id: PathwayCategory.COMMUNITY_INCLUSION, icon: React.createElement(CommunityInclusionIcon, {className: "w-8 h-8"}) },
  { id: PathwayCategory.HEALTH, icon: React.createElement(HealthIcon, {className: "w-8 h-8"}) },
];

export const MOCK_USERS: User[] = [
  { id: 'user-1', name: 'Alex Doe', role: Role.SERVICE_USER, avatar: 'https://i.pravatar.cc/150?u=user-1', phone: '07123456781' },
  { id: 'user-2', name: 'Sam Smith', role: Role.SERVICE_USER, avatar: 'https://i.pravatar.cc/150?u=user-2', phone: '07123456782' },
  { id: 'user-3', name: 'Jane Foster', role: Role.SUPPORT_CIRCLE, avatar: 'https://i.pravatar.cc/150?u=user-3', managedUserIds: ['user-1'], phone: '07123456783' },
  { id: 'user-4', name: 'Tom Hardy', role: Role.AGENCY_ADMIN, avatar: 'https://i.pravatar.cc/150?u=user-4', managedUserIds: ['user-1', 'user-2'], phone: '07123456784' },
  { id: 'user-5', name: 'Chris Evans', role: Role.LOCAL_AUTHORITY, avatar: 'https://i.pravatar.cc/150?u=user-5', phone: '07123456785' },
];

export const MOCK_GOALS: Goal[] = [
  {
    id: 'goal-1',
    userId: 'user-1',
    title: 'Get a part-time job at the local cafe',
    category: PathwayCategory.EMPLOYMENT,
    milestones: [
      { id: 'm-1-1', title: 'Update my CV', status: MilestoneStatus.COMPLETED },
      { id: 'm-1-2', title: 'Practice interview questions', status: MilestoneStatus.IN_PROGRESS },
      { id: 'm-1-3', title: 'Apply for the job', status: MilestoneStatus.PENDING },
    ],
  },
  {
    id: 'goal-2',
    userId: 'user-1',
    title: 'Learn to cook a simple meal',
    category: PathwayCategory.INDEPENDENT_LIVING,
    milestones: [
      { id: 'm-2-1', title: 'Buy ingredients for pasta', status: MilestoneStatus.COMPLETED },
      { id: 'm-2-2', title: 'Follow a video recipe', status: MilestoneStatus.COMPLETED },
      { id: 'm-2-3', title: 'Cook pasta for my family', status: MilestoneStatus.IN_PROGRESS },
    ],
  },
  {
    id: 'goal-3',
    userId: 'user-1',
    title: 'Join the local library',
    category: PathwayCategory.COMMUNITY_INCLUSION,
    milestones: [
      { id: 'm-3-1', title: 'Find out where the library is', status: MilestoneStatus.COMPLETED },
      { id: 'm-3-2', title: 'Get a library card', status: MilestoneStatus.PENDING },
    ],
  },
   {
    id: 'goal-4',
    userId: 'user-2',
    title: 'Go for a 20-minute walk every day',
    category: PathwayCategory.HEALTH,
    milestones: [
      { id: 'm-4-1', title: 'Walk for 20 minutes on Monday', status: MilestoneStatus.COMPLETED },
      { id: 'm-4-2', title: 'Walk for 20 minutes on Tuesday', status: MilestoneStatus.COMPLETED },
       { id: 'm-4-3', title: 'Walk for 20 minutes on Wednesday', status: MilestoneStatus.IN_PROGRESS },
       { id: 'm-4-4', title: 'Walk for 20 minutes on Thursday', status: MilestoneStatus.PENDING },
       { id: 'm-4-5', title: 'Walk for 20 minutes on Friday', status: MilestoneStatus.PENDING },
    ],
  },
];

// FIX: Replaced JSX syntax with React.createElement to be compatible with .ts files.
const GoalSetterBadgeIcon = () => React.createElement('svg', {xmlns:"http://www.w3.org/2000/svg", className:"h-10 w-10", viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:"2", strokeLinecap:"round", strokeLinejoin:"round"}, React.createElement('circle', {cx:"12", cy:"12", r:"10"}), React.createElement('circle', {cx:"12", cy:"12", r:"6"}), React.createElement('circle', {cx:"12", cy:"12", r:"2"}));
const AchieverBadgeIcon = () => React.createElement('svg', {xmlns:"http://www.w3.org/2000/svg", className:"h-10 w-10", viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:"2", strokeLinecap:"round", strokeLinejoin:"round"}, React.createElement('path', {d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}));
const FirstStepBadgeIcon = () => React.createElement('svg', {xmlns:"http://www.w3.org/2000/svg", className:"h-10 w-10", viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:"2", strokeLinecap:"round", strokeLinejoin:"round"}, React.createElement('path', {d:"M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"}), React.createElement('path', {d:"M12 6v6l4 2"}));

export const BADGES: Badge[] = [
    // FIX: Replaced JSX syntax with React.createElement to be compatible with .ts files.
    { id: 'badge-1', name: 'Goal Setter', description: 'You created your first goal!', icon: React.createElement(GoalSetterBadgeIcon, null) },
    { id: 'badge-2', name: 'First Step', description: 'You completed your first milestone!', icon: React.createElement(FirstStepBadgeIcon, null) },
    { id: 'badge-3', name: 'Achiever', description: 'You completed a whole goal!', icon: React.createElement(AchieverBadgeIcon, null) }
];
