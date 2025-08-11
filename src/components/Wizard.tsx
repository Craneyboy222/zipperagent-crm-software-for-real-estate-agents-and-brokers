import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: Array<{ label: string; content: React.ReactNode }>;
}

const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  return (
    <div>
      <Stepper steps={steps.map(step => ({ label: step.label, completed: false }))} currentStep={currentStep} />
      <div className="mt-4">
        {steps[currentStep].content}
      </div>
      <div className="flex justify-between mt-4">
        <button onClick={prevStep} disabled={currentStep === 0} className="bg-gray-500 text-white px-4 py-2 rounded">Back</button>
        <button onClick={nextStep} disabled={currentStep === steps.length - 1} className="bg-blue-500 text-white px-4 py-2 rounded">Next</button>
      </div>
    </div>
  );
};

export default Wizard;