import React from 'react';

interface TextareaProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  required?: boolean;
  ariaLabel?: string;
  error?: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, value, onChange, placeholder, required = false, ariaLabel, error }) => (
  <div className="mb-4">
    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor={label}>{label}</label>
    <textarea
      id={label}
      value={value}
      placeholder={placeholder}
      required={required}
      aria-label={ariaLabel || label}
      onChange={onChange}
      className={`shadow appearance-none border ${error ? 'border-red-500' : ''} rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-32 resize-none`}
    />
    {error && <p className="text-red-500 text-xs italic">{error}</p>}
  </div>
);

export default Textarea;