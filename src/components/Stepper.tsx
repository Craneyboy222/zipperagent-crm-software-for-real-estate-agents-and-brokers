import React from 'react';

interface StepperProps {
  steps: Array<{ label: string; completed: boolean }>;
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center">
      {steps.map((step, index) => (
        <div key={index} className="flex-1 flex items-center">
          <div className={`rounded-full h-8 w-8 flex items-center justify-center ${index <= currentStep ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-500'}`}>{index + 1}</div>
          {index < steps.length - 1 && <div className="flex-1 h-1 bg-gray-300"></div>}
        </div>
      ))}
    </div>
  );
};

export default Stepper;