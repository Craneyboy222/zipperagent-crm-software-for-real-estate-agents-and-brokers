import React, { useState } from 'react';

type SearchProps = {
  onSearch: (query: string) => void;
};

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className="flex items-center">
      <input 
        type="text" 
        className="border p-2 rounded-l-md" 
        placeholder="Search..." 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
        aria-label="Search Input"
      />
      <button 
        className="bg-blue-500 text-white p-2 rounded-r-md" 
        onClick={handleSearch} 
        aria-label="Search Button"
      >
        Search
      </button>
    </div>
  );
};

export default Search;
