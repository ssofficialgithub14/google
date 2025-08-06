
import React from 'react';
import type { SearchResult } from '../types';

interface SearchResultsProps {
  result: SearchResult;
}

const SearchResults: React.FC<SearchResultsProps> = ({ result }) => {
  const formattedText = result.text.split('\n').map((paragraph, index) => (
    <p key={index} className="mb-4">{paragraph}</p>
  ));

  return (
    <div className="max-w-3xl w-full">
      <div className="bg-[#292a2d] p-6 rounded-lg mb-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-200">Gemini's Answer</h2>
        <div className="text-gray-300 leading-relaxed">
          {formattedText}
        </div>
      </div>

      {result.sources.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-300 mb-3">Sources</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {result.sources.map((source, index) => (
              <a 
                key={index} 
                href={source.uri} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block bg-[#303134] p-4 rounded-lg hover:bg-[#3c3d40] transition-colors duration-200"
              >
                <div className="text-blue-400 font-medium truncate mb-1">{source.title}</div>
                <div className="text-green-400 text-xs truncate">{source.uri}</div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
