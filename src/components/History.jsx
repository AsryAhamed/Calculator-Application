import React from 'react';
import { FaHistory, FaTrash } from 'react-icons/fa';

const History = ({ history, clearHistory, isOpen, setIsOpen }) => {
  return (
    <div className={`absolute left-0 top-0 h-full bg-gray-900 z-20 transition-transform duration-300 border-r border-gray-700 w-64 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="p-4 flex justify-between items-center border-b border-gray-700 bg-gray-800">
        <h2 className="text-lg font-bold flex items-center gap-2">
           <FaHistory /> History
        </h2>
        <button onClick={clearHistory} className="text-red-400 hover:text-red-300">
            <FaTrash />
        </button>
      </div>
      <div className="p-4 overflow-y-auto h-[calc(100%-4rem)]">
        {history.length === 0 ? (
            <p className="text-gray-500 text-center mt-4">No history yet</p>
        ) : (
            history.map((item, index) => (
                <div key={index} className="mb-4 p-2 bg-gray-800 rounded hover:bg-gray-700 transition cursor-default">
                    <div className="text-gray-400 text-xs text-right">{item.expression}</div>
                    <div className="text-emerald-400 text-lg text-right font-mono">= {item.result}</div>
                </div>
            ))
        )}
      </div>
      {/* Toggle Button outside */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -right-12 top-4 bg-gray-700 p-3 rounded-r-lg text-white shadow-md hover:bg-gray-600"
      >
        <FaHistory />
      </button>
    </div>
  );
};

export default History;