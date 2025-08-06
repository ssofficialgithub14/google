
import React from 'react';

interface SearchInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  isHomePage: boolean;
  onSearchClick: () => void;
}

const SearchIcon: React.FC<{className?: string}> = ({className}) => (
    <svg 
        className={className}
        focusable="false" 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24"
    >
        <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path>
    </svg>
);

const SearchInput: React.FC<SearchInputProps> = ({ value, onChange, onKeyDown, isHomePage, onSearchClick }) => {
  return (
    <div className={`relative w-full ${isHomePage ? 'max-w-xl lg:max-w-2xl' : 'max-w-3xl'}`}>
      <div className="absolute left-4 top-1/2 -translate-y-1/2">
        <SearchIcon className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type="text"
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        className="w-full bg-[#303134] border border-gray-500 hover:bg-[#3c3d40] focus:bg-[#3c3d40] focus:outline-none rounded-full py-3 pl-12 pr-4 text-gray-200"
        placeholder="Search Google or type a URL"
      />
      <button 
        onClick={onSearchClick} 
        className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-400 font-semibold"
      >
        Search
      </button>
    </div>
  );
};

export default SearchInput;
