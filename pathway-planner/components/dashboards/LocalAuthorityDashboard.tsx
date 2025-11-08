
import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { PathwayCategory, MilestoneStatus } from '../../types';
import SimpleBarChart from '../charts/SimpleBarChart';
import Card from '../ui/Card';

// Icon components for the new stat cards
const BuildingIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0v-4a2 2 0 012-2h6a2 2 0 012 2v4m-6 0h-2" />
    </svg>
);

const UsersIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.124-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.124-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const TargetIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
    </svg>
);

const TrendingUpIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
);


const LocalAuthorityDashboard: React.FC = () => {
  const { goals } = useAppContext();
  
  const agenciesCount = 6;
  const totalUsers = 72;
  const activeGoals = 100;
  const avgSuccess = 78;
  
  const outcomeData = Object.values(PathwayCategory).map(category => {
    const categoryGoals = goals.filter(g => g.category === category);
    const completed = categoryGoals.filter(g => g.milestones.every(m => m.status === MilestoneStatus.COMPLETED)).length;
    const total = categoryGoals.length;
    return {
      name: category,
      value: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  });
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Local Authority Dashboard</h1>
        <p className="text-gray-600 mt-1">High-level regional performance and outcome trends.</p>
      </div>

      {/* Regional Performance Monitoring */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Regional performance monitoring</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-4 text-center">
                <div className="flex justify-center mb-2"><BuildingIcon /></div>
                <p className="text-3xl font-bold">{agenciesCount}</p>
                <p className="text-gray-500 mt-1">Agencies</p>
            </Card>
             <Card className="p-4 text-center">
                <div className="flex justify-center mb-2"><UsersIcon /></div>
                <p className="text-3xl font-bold">{totalUsers}</p>
                <p className="text-gray-500 mt-1">Total Users</p>
            </Card>
             <Card className="p-4 text-center">
                <div className="flex justify-center mb-2"><TargetIcon /></div>
                <p className="text-3xl font-bold">{activeGoals}</p>
                <p className="text-gray-500 mt-1">Active Goals</p>
            </Card>
             <Card className="p-4 text-center">
                <div className="flex justify-center mb-2"><TrendingUpIcon /></div>
                <p className="text-3xl font-bold">{avgSuccess.toFixed(0)}%</p>
                <p className="text-gray-500 mt-1">Avg Success</p>
            </Card>
        </div>
      </div>
      
      {/* Chart */}
      <div>
        <SimpleBarChart data={outcomeData} title="Pathway Outcome Completion Rate (%)" />
      </div>

      <Card>
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Regional Summary</h2>
            <p className="text-gray-600">This dashboard provides an aggregated view of the progress made by individuals across the region. Use this data to identify trends, measure the impact of support programs, and make informed decisions for future planning. The chart above shows the percentage of completed goals within each of the 'Preparing for Adulthood' pathways.</p>
        </div>
      </Card>

    </div>
  );
};

export default LocalAuthorityDashboard;
