
import React from 'react';

interface HelpCardProps {
  icon: React.ReactNode;
  text: string;
}

const HelpCard: React.FC<HelpCardProps> = ({ icon, text }) => {
  return (
    <div className="p-2 flex flex-col items-center justify-start text-center h-full">
      <div className="mb-2">
        {icon}
      </div>
      <p className="text-sm font-semibold text-gray-700 leading-snug">{text}</p>
    </div>
  );
};

export default HelpCard;