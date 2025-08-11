import React, { useState } from 'react';
import PropTypes from 'prop-types';

interface TimePickerProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const TimePicker: React.FC<TimePickerProps> = ({ value, onChange, className }) => {
  const [time, setTime] = useState(value);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTime(e.target.value);
    onChange(e.target.value);
  };

  return (
    <input
      type="time"
      value={time}
      onChange={handleChange}
      className={`p-2 border ${className}`}
      aria-label="Select time"
    />
  );
};

TimePicker.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default TimePicker;
