import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { PathwayCategory, MilestoneStatus, Role } from '../../types';
import SimpleBarChart from '../charts/SimpleBarChart';
import Card from '../ui/Card';

const AddServiceUserForm: React.FC = () => {
  const { addUser } = useAppContext();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && phone.trim()) {
      addUser(name.trim(), phone.trim());
      setName('');
      setPhone('');
    }
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-bold mb-4">Add Service User</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
            <label htmlFor="display-name" className="sr-only">Display name</label>
            <input
            id="display-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Display name"
            className="block w-full border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            aria-label="New service user name"
            />
        </div>
        <div>
            <label htmlFor="phone-number" className="sr-only">Mobile Phone Number</label>
            <input
            id="phone-number"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Mobile phone number"
            className="block w-full border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            aria-label="New service user mobile phone number"
            />
        </div>
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-focus focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50"
          disabled={!name.trim() || !phone.trim()}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 11a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1v-1z" /></svg>
          Add User
        </button>
      </form>
    </Card>
  );
};

const AssignSupporterForm: React.FC = () => {
  const { users, assignSupporter } = useAppContext();
  
  const serviceUsers = users.filter(u => u.role === Role.SERVICE_USER);
  const supportUsers = users.filter(u => u.role === Role.SUPPORT_CIRCLE);

  const [serviceUserId, setServiceUserId] = useState('');
  const [supporterId, setSupporterId] = useState('');

  useEffect(() => {
    if (serviceUsers.length > 0 && !serviceUserId) {
      setServiceUserId(serviceUsers[0].id);
    }
    if (supportUsers.length > 0 && !supporterId) {
      setSupporterId(supportUsers[0].id);
    }
  }, [serviceUsers, supportUsers, serviceUserId, supporterId]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (supporterId && serviceUserId) {
      assignSupporter(supporterId, serviceUserId);
    }
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-bold mb-4">Assign Supporter</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="service-user-select" className="sr-only">Service User</label>
          <select
            id="service-user-select"
            value={serviceUserId}
            onChange={(e) => setServiceUserId(e.target.value)}
            disabled={serviceUsers.length === 0}
            className="block w-full border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            aria-label="Select Service User"
          >
            {serviceUsers.length === 0 && <option>No service users available</option>}
            {serviceUsers.map(user => (
              <option key={user.id} value={user.id}>{user.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="supporter-select" className="sr-only">Supporter</label>
          <select
            id="supporter-select"
            value={supporterId}
            onChange={(e) => setSupporterId(e.target.value)}
            disabled={supportUsers.length === 0}
            className="block w-full border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            aria-label="Select Supporter"
          >
            {supportUsers.length === 0 && <option>No supporters available</option>}
            {supportUsers.map(user => (
              <option key={user.id} value={user.id}>{user.name}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-content hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-content disabled:opacity-50"
          disabled={!supporterId || !serviceUserId}
        >
          Link
        </button>
      </form>
    </Card>
  );
};


const AgencyAdminDashboard: React.FC = () => {
  const { users, goals } = useAppContext();

  const serviceUsers = users.filter(u => u.role === Role.SERVICE_USER);

  const totalGoals = goals.length;
  const completedGoals = goals.filter(g => g.milestones.every(m => m.status === MilestoneStatus.COMPLETED)).length;
  const completionRate = totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0;

  const goalsByCategory = Object.values(PathwayCategory).map(category => ({
    name: category,
    value: goals.filter(g => g.category === category).length
  }));

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Agency Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">Oversee user progress and agency performance.</p>
      </div>
      
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
            <h3 className="text-gray-500 font-medium">Active Users</h3>
            <p className="text-3xl font-bold">{serviceUsers.length}</p>
        </Card>
        <Card className="p-6">
            <h3 className="text-gray-500 font-medium">Total Goals</h3>
            <p className="text-3xl font-bold">{totalGoals}</p>
        </Card>
        <Card className="p-6">
            <h3 className="text-gray-500 font-medium">Completion Rate</h3>
            <p className="text-3xl font-bold">{completionRate.toFixed(1)}%</p>
        </Card>
      </div>

      {/* Charts */}
      <div>
        <SimpleBarChart data={goalsByCategory} title="Goals by Pathway Category" />
      </div>

      {/* User Management */}
      <div>
        <h2 className="text-2xl font-bold mb-4">User Management</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <AddServiceUserForm />
            <AssignSupporterForm />
        </div>
        
        <h3 className="text-xl font-bold mb-4">Service User Progress</h3>
        <div className="space-y-3">
          {serviceUsers.length > 0 ? (
            serviceUsers.map(user => {
              const userGoals = goals.filter(g => g.userId === user.id);
              const activeGoalsCount = userGoals.length;
              
              let totalProgress = 0;
              if (activeGoalsCount > 0) {
                const goalProgressPercentages = userGoals.map(goal => {
                  const completed = goal.milestones.filter(m => m.status === MilestoneStatus.COMPLETED).length;
                  const total = goal.milestones.length;
                  return total > 0 ? (completed / total) * 100 : 0;
                });
                totalProgress = goalProgressPercentages.reduce((sum, current) => sum + current, 0);
              }

              const avgProgress = activeGoalsCount > 0 ? totalProgress / activeGoalsCount : 0;

              return (
                <Card key={user.id} className="p-4 flex items-center justify-between transition-all duration-200 hover:shadow-lg hover:-translate-y-px cursor-pointer">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center text-white font-bold text-lg">
                      {getInitials(user.name)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">{user.name}</p>
                      <p className="text-sm text-gray-500">{activeGoalsCount} active goals</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <p className="font-bold text-lg text-gray-800">{Math.round(avgProgress)}%</p>
                      <p className="text-xs text-gray-500">Progress</p>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Card>
              );
            })
          ) : (
            <Card className="p-6 text-center text-gray-500">
              <p>No service users have been added yet.</p>
            </Card>
          )}
        </div>
      </div>

    </div>
  );
};

export default AgencyAdminDashboard;