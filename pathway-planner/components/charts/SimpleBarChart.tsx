import React from 'react';

interface ChartData {
  name: string;
  value: number;
}

interface SimpleBarChartProps {
  data: ChartData[];
  title: string;
}

const SimpleBarChart: React.FC<SimpleBarChartProps> = ({ data, title }) => {
  const maxValue = Math.max(...data.map(d => d.value), 0);
  const chartHeight = 200;
  const itemWidth = 120; // Increased width for each bar and its label
  const barWidth = 40;
  const chartWidth = data.length * itemWidth;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="font-bold text-lg mb-4">{title}</h3>
        <div className="overflow-x-auto">
            {/* Increased SVG height to make room for wrapped labels */}
            <svg width={chartWidth} height={chartHeight + 60} className="font-sans">
            <g transform="translate(0, 10)">
                {data.map((d, i) => {
                    const barHeight = maxValue > 0 ? (d.value / maxValue) * chartHeight : 0;
                    
                    // Calculate positions to center bar and label within the item's allocated width
                    const itemX = i * itemWidth;
                    const barX = itemX + (itemWidth - barWidth) / 2;
                    const labelX = itemX + itemWidth / 2;
                    const y = chartHeight - barHeight;
                
                    return (
                        <g key={d.name}>
                        <rect
                            x={barX}
                            y={y}
                            width={barWidth}
                            height={barHeight}
                            fill="#4F46E5"
                            rx="4"
                        />
                        <text x={labelX} y={y - 5} textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1F2937">
                            {d.value}
                        </text>
                        
                        {/* Wrap long labels using tspan elements */}
                        <text y={chartHeight + 20} textAnchor="middle" fontSize="12" fill="#6B7280">
                            {d.name.split(' ').map((word, index) => (
                                <tspan key={index} x={labelX} dy={index > 0 ? "1.2em" : 0}>{word}</tspan>
                            ))}
                        </text>

                        </g>
                    );
                })}
            </g>
            </svg>
        </div>
    </div>
  );
};

export default SimpleBarChart;