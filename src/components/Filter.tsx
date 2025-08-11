import React from 'react';

type FilterProps = {
  options: string[];
  onSelect: (selected: string) => void;
};

const Filter: React.FC<FilterProps> = ({ options, onSelect }) => {
  return (
    <div className="flex flex-col">
      {options.map((option) => (
        <label key={option} className="inline-flex items-center mt-2">
          <input 
            type="checkbox" 
            className="form-checkbox h-5 w-5 text-blue-600" 
            onChange={() => onSelect(option)} 
            aria-label={`Filter option: ${option}`}
          />
          <span className="ml-2 text-gray-700">{option}</span>
        </label>
      ))}
    </div>
  );
};

export default Filter;
