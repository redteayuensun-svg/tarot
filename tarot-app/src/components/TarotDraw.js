import React, { useState } from 'react';

const TarotDraw = ({ onDraw }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const tarotCards = [
    { name: '愚者', number: 0, arcana: '大阿卡納', img: '🃏' },
    { name: '魔術師', number: 1, arcana: '大阿卡納', img: '🧙' },
    { name: '女祭司', number: 2, arcana: '大阿卡納', img: '👩' },
    { name: '皇后', number: 3, arcana: '大阿卡納', img: '👑' },
    { name: '皇帝', number: 4, arcana: '大阿卡納', img: '👨‍💼' },
    { name: '戀人', number: 5, arcana: '大阿卡納', img: '💕' },
    { name: '戰車', number: 6, arcana: '大阿卡納', img: '🏎️' },
    { name: '力量', number: 7, arcana: '大阿卡納', img: '💪' },
    { name: '隱士', number: 8, arcana: '大阿卡納', img: '🧘' },
    { name: '命運之輪', number: 9, arcana: '大阿卡納', img: '🎡' },
    { name: '正義', number: 10, arcana: '大阿卡納', img: '⚖️' },
    { name: '吊人', number: 11, arcana: '大阿卡納', img: '🙃' },
    { name: '死亡', number: 12, arcana: '大阿卡納', img: '💀' },
    { name: '節制', number: 13, arcana: '大阿卡納', img: '⚖️' },
    { name: '惡魔', number: 14, arcana: '大阿卡納', img: '😈' },
    { name: '塔', number: 15, arcana: '大阿卡納', img: '🏯' },
    { name: '星星', number: 16, arcana: '大阿卡納', img: '⭐' },
    { name: '月亮', number: 17, arcana: '大阿卡納', img: '🌙' },
    { name: '太陽', number: 18, arcana: '大阿卡納', img: '☀️' },
    { name: '審判', number: 19, arcana: '大阿卡納', img: '⚖️' },
    { name: '世界', number: 20, arcana: '大阿卡納', img: '🌍' },
    { name: '權杖王牌', number: 21, arcana: '小阿卡納', img: '🔥' },
  ];

  const handleDrawCard = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    
    setTimeout(() => {
      const randomCard = tarotCards[Math.floor(Math.random() * tarotCards.length)];
      onDraw(randomCard);
      setIsAnimating(false);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* 洗牌動畫 */}
      <div className="flex justify-center">
        <div className={`w-48 h-72 bg-gradient-to-br from-white to-gray-100 shadow-2xl rounded-2xl border-4 border-white transform transition-all duration-1000 ease-out ${isAnimating ? 'animate-shuffle' : ''}`}>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl animate-pulse" />
          <div className="relative w-full h-full flex items-center justify-center">
            <span className="text-4xl animate-bounce">{isAnimating ? '...' : '🎴'}</span>
          </div>
        </div>
      </div>

      {/* 提示文字 */}
      <div className="text-center space-y-4">
        <p className="text-xl text-gray-700 font-light leading-relaxed">
          請靜下心來，專注於你的問題
        </p>
        <p className="text-sm text-gray-500 font-light">
          點擊牌面進行抽牌占卜
        </p>
      </div>

      {/* 抽牌按鈕 */}
      <div className="flex justify-center">
        <button
          onClick={handleDrawCard}
          disabled={isAnimating}
          className="group relative px-12 py-6 bg-gradient-to-r from-sumi to-gray-800 text-white text-lg font-light rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-105 transform transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          <span className="relative z-10 flex items-center space-x-3">
            {isAnimating ? (
              <>
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>抽牌中...</span>
              </>
            ) : (
              <>
                <span>✦</span>
                <span>抽取塔羅牌</span>
                <span>✦</span>
              </>
            )}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-20 rounded-3xl transition-opacity duration-300" />
        </button>
      </div>
    </div>
  );
};

export default TarotDraw;