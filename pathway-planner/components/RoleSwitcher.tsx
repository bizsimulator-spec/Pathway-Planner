
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { User, Role } from '../types';

const getShortRoleName = (role: Role) => {
    switch (role) {
        case Role.SUPPORT_CIRCLE: return 'Support';
        case Role.AGENCY_ADMIN: return 'Admin';
        case Role.LOCAL_AUTHORITY: return 'Authority';
        default: return role;
    }
};

const RoleSwitcher: React.FC = () => {
  const { users, currentUser, setCurrentUser } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);

  const handleSelectUser = (user: User) => {
    setCurrentUser(user);
    setIsOpen(false);
  };

  if (!currentUser) return null;

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center space-x-2 p-2 rounded-md hover:bg-base-200">
        <img src={currentUser.avatar} alt={currentUser.name} className="w-8 h-8 rounded-full" />
        <span className="hidden sm:inline font-medium">{currentUser.name}</span>
        <span className="hidden sm:inline text-xs text-gray-500">({getShortRoleName(currentUser.role)})</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20">
          <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
            {users.map(user => (
              <a
                key={user.id}
                href="#"
                onClick={(e) => { e.preventDefault(); handleSelectUser(user); }}
                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                role="menuitem"
              >
                <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full mr-3" />
                <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-xs text-gray-500">{getShortRoleName(user.role)}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RoleSwitcher;
