import React from 'react';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  ariaLabel?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, checked, onChange, required = false, ariaLabel }) => (
  <div className="mb-4 flex items-center">
    <input
      id={label}
      type="checkbox"
      checked={checked}
      onChange={onChange}
      required={required}
      aria-label={ariaLabel || label}
      className="mr-2 leading-tight"
    />
    <label htmlFor={label} className="text-gray-700 text-sm">{label}</label>
  </div>
);

export default Checkbox;