
import React, { useState, useCallback } from 'react';
import { streamWeatherReport } from './services/geminiService';
import LocationInput from './components/LocationInput';
import WeatherCard from './components/WeatherCard';
import { CloudIcon } from './components/icons';

const App: React.FC = () => {
  const [location, setLocation] = useState<string>('San Francisco');
  const [weatherReport, setWeatherReport] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetWeather = useCallback(async (newLocation: string) => {
    if (!newLocation.trim()) {
      setError('Please enter a location.');
      return;
    }

    setLocation(newLocation);
    setIsLoading(true);
    setError(null);
    setWeatherReport('');

    try {
      const stream = streamWeatherReport(newLocation);
      for await (const chunk of stream) {
        setWeatherReport((prev) => prev + chunk);
      }
    } catch (e) {
      console.error(e);
      setError('Failed to fetch weather data. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans">
      <div className="w-full max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-2">
            <CloudIcon className="w-12 h-12 text-blue-400" />
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-300">
              Spring AI Weather Stream
            </h1>
          </div>
          <p className="text-gray-400 text-lg">
            Real-time weather reports streamed directly from our AI model.
          </p>
        </header>

        <main>
          <LocationInput
            initialLocation={location}
            onSubmit={handleGetWeather}
            isLoading={isLoading}
          />

          {error && (
            <div className="mt-6 bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg text-center">
              <p>{error}</p>
            </div>
          )}

          <div className="mt-6">
            <WeatherCard report={weatherReport} isLoading={isLoading} />
          </div>
        </main>
        
        <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>Powered by Gemini API</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
