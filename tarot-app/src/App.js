import React, { useState } from 'react';
import TarotResult from './components/TarotResult';
import TarotDraw from './components/TarotDraw';

function App() {
  const [result, setResult] = useState(null);
  const [isDrawn, setIsDrawn] = useState(false);

  const handleDraw = (newResult) => {
    setResult(newResult);
    setIsDrawn(true);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-sumi mb-4 tracking-wide">
            塔羅占卜
          </h1>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            靜心凝神，聽從內心的聲音
          </p>
        </div>

        {!isDrawn ? (
          <TarotDraw onDraw={handleDraw} />
        ) : (
          <TarotResult result={result} onRedraw={() => {
            setResult(null);
            setIsDrawn(false);
          }} />
        )}
      </div>
    </div>
  );
}

export default App;