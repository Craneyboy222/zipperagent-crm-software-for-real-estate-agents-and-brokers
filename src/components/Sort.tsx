import React from 'react';

type SortProps = {
  options: string[];
  onSort: (order: string) => void;
};

const Sort: React.FC<SortProps> = ({ options, onSort }) => {
  return (
    <select 
      className="border p-2 rounded-md" 
      onChange={(e) => onSort(e.target.value)} 
      aria-label="Sort Options"
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default Sort;
