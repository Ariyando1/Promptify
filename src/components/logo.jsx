import React from 'react';

const Logo = ({ className = "w-5 h-5" }) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="520 319 460 601" 
      className={`fill-current  dark:text-white transition-colors duration-200 ${className}`}
    >
      <path 
        fillRule="nonzero" 
        d="M 979.515625 460.375 L 979.515625 636.996094 L 844.5625 636.996094 L 844.5625 454.425781 L 520.480469 454.425781 L 520.480469 319.472656 L 840.550781 319.472656 C 865.414062 345.007812 930.160156 410.597656 979.515625 460.375 Z M 520.480469 784.695312 L 655.433594 919.484375 L 655.433594 771.949219 L 844.574219 771.949219 L 844.574219 636.996094 L 520.480469 636.996094 Z M 520.480469 784.695312"
      />
    </svg>
  );
};

export default Logo;