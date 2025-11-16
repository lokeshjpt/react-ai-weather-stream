
import React, { useState } from 'react';
import { LoadingSpinner, SearchIcon } from './icons';

interface LocationInputProps {
  initialLocation: string;
  onSubmit: (location: string) => void;
  isLoading: boolean;
}

const LocationInput: React.FC<LocationInputProps> = ({ initialLocation, onSubmit, isLoading }) => {
  const [inputValue, setInputValue] = useState<string>(initialLocation);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(inputValue);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 sm:gap-4 items-center">
      <div className="relative flex-grow">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter a city or zip code..."
            disabled={isLoading}
            className="w-full pl-4 pr-10 py-3 bg-gray-800 border-2 border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 disabled:opacity-50"
          />
          <SearchIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500"/>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="flex items-center justify-center px-4 sm:px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 transition duration-200 disabled:bg-blue-800 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <LoadingSpinner className="w-5 h-5 mr-2" />
            <span>Streaming...</span>
          </>
        ) : (
          'Get Weather'
        )}
      </button>
    </form>
  );
};

export default LocationInput;
