import React from 'react';

interface SelectProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { label: string; value: string }[];
  required?: boolean;
  ariaLabel?: string;
  error?: string;
}

const Select: React.FC<SelectProps> = ({ label, value, onChange, options, required = false, ariaLabel, error }) => (
  <div className="mb-4">
    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor={label}>{label}</label>
    <select
      id={label}
      value={value}
      onChange={onChange}
      required={required}
      aria-label={ariaLabel || label}
      className={`shadow appearance-none border ${error ? 'border-red-500' : ''} rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>{option.label}</option>
      ))}
    </select>
    {error && <p className="text-red-500 text-xs italic">{error}</p>}
  </div>
);

export default Select;