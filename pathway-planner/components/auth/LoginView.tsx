
import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Role } from '../../types';

interface LoginViewProps {
    onStartSetup: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onStartSetup }) => {
    const { users, setCurrentUser } = useAppContext();

    const handleLogin = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const role = e.target.value as Role;
        if (role) {
            // Find the first user that matches the selected role
            const userToLogin = users.find(user => user.role === role);
            if (userToLogin) {
                setCurrentUser(userToLogin);
            }
        }
    };

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-center text-gray-700">Welcome!</h2>
            <p className="text-center text-gray-500">
                Please select a role to log in as a demo user, or create a new profile.
            </p>
            <div>
                <label htmlFor="role-select" className="block text-sm font-medium text-gray-700">
                    Log in as
                </label>
                <select
                    id="role-select"
                    onChange={handleLogin}
                    defaultValue=""
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                >
                    <option value="" disabled>-- Select a role --</option>
                    {Object.values(Role).map(role => (
                        <option key={role} value={role}>{role}</option>
                    ))}
                </select>
            </div>
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Or</span>
                </div>
            </div>
            <button
                onClick={onStartSetup}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-secondary hover:bg-secondary-focus focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
            >
                Create a new Service User profile
            </button>
        </div>
    );
};

export default LoginView;
