import React, { useState } from 'react';

type AccordionProps = {
  title: string;
  content: React.ReactNode;
};

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border-b">
      <button 
        className="w-full text-left p-4 bg-gray-100 hover:bg-gray-200 focus:outline-none" 
        onClick={toggleAccordion} 
        aria-expanded={isOpen} 
        aria-controls="accordion-content"
      >
        {title}
      </button>
      {isOpen && (
        <div id="accordion-content" className="p-4 bg-white">
          {content}
        </div>
      )}
    </div>
  );
};

export default Accordion;
