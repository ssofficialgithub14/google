
import React, { useState, useCallback } from 'react';
import { fetchSearchResults } from './services/geminiService';
import type { SearchResult } from './types';
import Logo from './components/Logo';
import SearchInput from './components/SearchInput';
import LoadingSpinner from './components/LoadingSpinner';
import Footer from './components/Footer';
import SearchResults from './components/SearchResults';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isHomePage, setIsHomePage] = useState(true);

  const handleSearch = useCallback(async () => {
    if (!searchQuery.trim()) return;

    setIsHomePage(false);
    setIsLoading(true);
    setError(null);
    setSearchResult(null);

    try {
      const result = await fetchSearchResults(searchQuery);
      setSearchResult(result);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const resetToHome = () => {
    setIsHomePage(true);
    setSearchQuery('');
    setSearchResult(null);
    setError(null);
  };
  
  return (
    <div className="relative min-h-screen flex flex-col items-center font-sans text-white bg-[#202124]">
      {isHomePage ? (
        <div className="flex flex-col items-center justify-center flex-grow w-full px-4">
          <div className="mb-8">
            <Logo isHomePage={true} />
          </div>
          <SearchInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            isHomePage={true}
            onSearchClick={handleSearch}
          />
          <div className="mt-8 flex space-x-4">
            <button onClick={handleSearch} className="bg-[#303134] hover:border-gray-500 border border-transparent text-sm text-gray-200 rounded px-4 py-2">
              Google Search
            </button>
            <button className="bg-[#303134] hover:border-gray-500 border border-transparent text-sm text-gray-200 rounded px-4 py-2">
              I'm Feeling Lucky
            </button>
          </div>
        </div>
      ) : (
        <main className="w-full flex flex-col items-center flex-grow">
          <header className="w-full sticky top-0 bg-[#202124] z-10 p-4 border-b border-gray-700 flex items-center space-x-4 md:space-x-8">
            <div onClick={resetToHome} className="cursor-pointer">
              <Logo isHomePage={false} />
            </div>
            <div className="flex-grow">
              <SearchInput
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                isHomePage={false}
                onSearchClick={handleSearch}
              />
            </div>
          </header>
          <div className="w-full p-4 md:p-8 flex justify-center">
            {isLoading && <LoadingSpinner />}
            {error && <p className="text-red-400">{error}</p>}
            {searchResult && <SearchResults result={searchResult} />}
          </div>
        </main>
      )}

      <Footer />
    </div>
  );
};

export default App;
