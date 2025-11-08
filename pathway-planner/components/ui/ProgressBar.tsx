
import React, { useState, useEffect } from 'react';

interface ProgressBarProps {
  percentage: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ percentage }) => {
  const [displayedPercentage, setDisplayedPercentage] = useState(0);

  useEffect(() => {
    // Animate the bar on component mount or when percentage changes
    const timer = setTimeout(() => setDisplayedPercentage(percentage), 100);
    return () => clearTimeout(timer);
  }, [percentage]);
  
  const clampedPercentage = Math.max(0, Math.min(100, displayedPercentage));

  return (
    <div className="w-full bg-base-200 rounded-full h-2.5">
      <div
        className="bg-secondary h-2.5 rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${clampedPercentage}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;