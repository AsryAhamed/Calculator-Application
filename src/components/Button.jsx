import React from 'react';

const Button = ({ label, onClick, className = "", variant = "default" }) => {
  
  const baseStyles = "h-16 w-16 md:h-20 md:w-20 rounded-full text-xl font-bold flex items-center justify-center transition-all duration-100 active:scale-95 select-none shadow-lg";
  
  const variants = {
    default: "bg-gray-700 hover:bg-gray-600 text-white",
    operator: "bg-orange-500 hover:bg-orange-400 text-white",
    function: "bg-gray-300 hover:bg-gray-200 text-gray-900", // For AC, DEL
    zero: "col-span-2 w-full pl-6 !justify-start bg-gray-700 hover:bg-gray-600 text-white rounded-[40px]" // Wide zero button
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant] || variants.default} ${className}`}
      onClick={() => onClick(label)}
    >
      {label}
    </button>
  );
};

export default Button;