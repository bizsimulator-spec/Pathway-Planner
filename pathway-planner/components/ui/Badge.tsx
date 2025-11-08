
import React from 'react';
import { Badge as BadgeType } from '../../types';
import Card from './Card';

interface BadgeProps {
  badge: BadgeType;
}

const Badge: React.FC<BadgeProps> = ({ badge }) => {
  return (
    <Card className="p-4 flex flex-col items-center text-center text-accent">
      {badge.icon}
      <h3 className="font-bold mt-2 text-content">{badge.name}</h3>
      <p className="text-sm text-gray-500">{badge.description}</p>
    </Card>
  );
};

export default Badge;
