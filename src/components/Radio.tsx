import React from 'react';

interface RadioProps {
  label: string;
  name: string;
  value: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  ariaLabel?: string;
}

const Radio: React.FC<RadioProps> = ({ label, name, value, checked, onChange, required = false, ariaLabel }) => (
  <div className="mb-4 flex items-center">
    <input
      id={`${name}-${value}`}
      type="radio"
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      required={required}
      aria-label={ariaLabel || label}
      className="mr-2 leading-tight"
    />
    <label htmlFor={`${name}-${value}`} className="text-gray-700 text-sm">{label}</label>
  </div>
);

export default Radio;