import React, { useState } from 'react';
import Display from './components/Display';
import Button from './components/Button';
import History from './components/History';

// Utility for safe floating point calculation
const safeCalculate = (a, b, op) => {
  const num1 = parseFloat(a);
  const num2 = parseFloat(b);
  if (isNaN(num1) || isNaN(num2)) return "";

  let res = 0;
  switch (op) {
    case "+": res = num1 + num2; break;
    case "-": res = num1 - num2; break;
    case "*": res = num1 * num2; break;
    case "/": 
        if(num2 === 0) return "Error";
        res = num1 / num2; 
        break;
    default: return "";
  }
  
  // Clean up floating point precision issues (e.g. 0.1 + 0.2)
  return Math.round(res * 100000000) / 100000000;
};

function App() {
  const [currentOperand, setCurrentOperand] = useState("");
  const [previousOperand, setPreviousOperand] = useState("");
  const [operation, setOperation] = useState(undefined);
  const [history, setHistory] = useState([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const addDigit = (digit) => {
    if (digit === "." && currentOperand.includes(".")) return;
    if (digit === "0" && currentOperand === "0") return;
    setCurrentOperand(currentOperand + digit);
  };

  const chooseOperation = (op) => {
    if (currentOperand === "") return;
    if (previousOperand !== "") {
      evaluate();
    }
    setOperation(op);
    setPreviousOperand(currentOperand);
    setCurrentOperand("");
  };

  const clear = () => {
    setCurrentOperand("");
    setPreviousOperand("");
    setOperation(undefined);
  };

  const deleteDigit = () => {
    setCurrentOperand(currentOperand.toString().slice(0, -1));
  };

  const evaluate = () => {
    if(!operation || !previousOperand || !currentOperand) return;

    const result = safeCalculate(previousOperand, currentOperand, operation);
    
    // Add to history if valid
    if(result !== "Error") {
        setHistory(prev => [{
            expression: `${previousOperand} ${operation} ${currentOperand}`,
            result: result
        }, ...prev].slice(0, 10)); // Keep last 10
    }

    setCurrentOperand(result.toString());
    setOperation(undefined);
    setPreviousOperand("");
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 relative">
      
      {/* History Sidebar */}
      <History 
        history={history} 
        clearHistory={() => setHistory([])}
        isOpen={isHistoryOpen} 
        setIsOpen={setIsHistoryOpen}
      />

      <div className="w-full max-w-sm bg-black p-6 rounded-[3rem] shadow-2xl border border-gray-800 relative z-10">
        
        <Display 
            currentOperand={currentOperand} 
            previousOperand={previousOperand} 
            operation={operation} 
        />

        <div className="grid grid-cols-4 gap-4">
          <Button label="AC" onClick={clear} variant="function" />
          <Button label="DEL" onClick={deleteDigit} variant="function" />
          <Button label="%" onClick={() => chooseOperation("%")} variant="function" />
          <Button label="/" onClick={chooseOperation} variant="operator" />

          <Button label="7" onClick={addDigit} />
          <Button label="8" onClick={addDigit} />
          <Button label="9" onClick={addDigit} />
          <Button label="*" onClick={chooseOperation} variant="operator" />

          <Button label="4" onClick={addDigit} />
          <Button label="5" onClick={addDigit} />
          <Button label="6" onClick={addDigit} />
          <Button label="-" onClick={chooseOperation} variant="operator" />

          <Button label="1" onClick={addDigit} />
          <Button label="2" onClick={addDigit} />
          <Button label="3" onClick={addDigit} />
          <Button label="+" onClick={chooseOperation} variant="operator" />

          <Button label="0" onClick={addDigit} variant="zero" className="col-span-2" />
          <Button label="." onClick={addDigit} />
          <Button label="=" onClick={evaluate} variant="operator" />
        </div>
      </div>
    </div>
  );
}

export default App;