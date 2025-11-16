
import React from 'react';

interface WeatherCardProps {
  report: string;
  isLoading: boolean;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ report, isLoading }) => {
  const hasReport = report.trim().length > 0;

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 min-h-[300px] shadow-lg transition-all duration-300">
      {hasReport ? (
        <div 
            className="prose prose-invert prose-headings:text-teal-300 prose-strong:text-white"
            dangerouslySetInnerHTML={{ __html: report.replace(/\n/g, '<br />') }} // A simple way to render markdown-like newlines
        />
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" className={`w-16 h-16 mb-4 ${isLoading ? 'animate-pulse-fast text-blue-400' : 'text-gray-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
          </svg>
          <p className="text-lg">
            {isLoading ? 'Awaiting weather data stream...' : 'Enter a location to get the latest weather report.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default WeatherCard;
