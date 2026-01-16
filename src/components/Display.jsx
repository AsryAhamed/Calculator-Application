import React from 'react';

const Display = ({ previousOperand, currentOperand, operation }) => {
  // Helper to format numbers with commas (e.g., 1,000.5)
  const formatOperand = (operand) => {
    if (operand == null) return;
    const [integer, decimal] = operand.split('.');
    if (decimal == null) return new Intl.NumberFormat('en-US').format(integer);
    return `${new Intl.NumberFormat('en-US').format(integer)}.${decimal}`;
  };

  return (
    <div className="flex flex-col items-end justify-end w-full h-32 p-6 mb-4 bg-gray-800 rounded-2xl shadow-inner break-words break-all">
      <div className="text-gray-400 text-sm font-mono h-6">
        {formatOperand(previousOperand)} {operation}
      </div>
      <div className="text-white text-4xl font-bold font-mono tracking-wide">
        {formatOperand(currentOperand) || "0"}
      </div>
    </div>
  );
};

export default Display;