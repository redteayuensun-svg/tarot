import React from 'react';

const interpretations = {
  '愚者': {
    upright: '新的開始，純真無邪的冒險精神。勇敢踏出第一步，相信宇宙的指引，無所畏懼地追尋夢想。',
    reversed: '魯莽衝動，缺乏計劃。請停下來思考，不要盲目行動。'
  },
  '魔術師': {
    upright: '擁有所有必要的資源和才能。展現你的創造力，將想法轉化為現實。',
    reversed: '技能未被善用，或操縱他人。專注於真誠的創造。'
  },
  '女祭司': {
    upright: '傾聽內在的智慧，直覺的聲音。秘密即將揭曉，信任你的潛意識。',
    reversed: '忽略直覺，表面知識。需要重新連結內在智慧。'
  },
  '皇后': {
    upright: '豐盛、滋養、母性力量。培養愛與美麗，慷慨分享你的內在財富。',
    reversed: '依賴性過強或情感壓抑。找回內在的平衡與獨立。'
  },
  '皇帝': {
    upright: '權威、結構、領導力。建立穩固的基礎，展現堅定的決心。',
    reversed: '過度控制或缺乏紀律。尋求平衡的領導方式。'
  },
  '戀人': {
    upright: '和諧的關係，重要的選擇。跟隨心之所向，尋求靈魂的連結。',
    reversed: '關係失衡，不和諧的選擇。重新檢視你的價值觀。'
  },
  '戰車': {
    upright: '勝利、意志力、決心。克服障礙，朝目標前進。',
    reversed: '方向錯誤，缺乏控制。重新校準你的目標。'
  },
  '力量': {
    upright: '內在力量、勇氣、耐心。用愛與溫柔征服挑戰。',
    reversed: '自我懷疑，缺乏信心。喚醒你內在的勇者。'
  },
  '隱士': {
    upright: '內省、孤獨、尋求真理。退隱沉思，尋找內在的光芒。',
    reversed: '孤立、退縮。適時尋求他人的智慧。'
  },
  '命運之輪': {
    upright: '變化、循環、命運轉折。好運即將來臨，接受生命的流轉。',
    reversed: '抗拒變化，停滯不前。學習放手接受。'
  },
  '正義': {
    upright: '公平、真理、因果律。誠實面對現實，做出正確決定。',
    reversed: '不公、不誠實。重新檢視你的動機。'
  },
  '吊人': {
    upright: '犧牲、新的觀點、放下。暫停行動，從不同角度看問題。',
    reversed: '抗拒改變，停滯。需要放手讓事情自然發展。'
  },
  '死亡': {
    upright: '轉變、結束、新的開始。放下過去，迎接重生。',
    reversed: '抗拒改變，停滯。接受必要的結束。'
  },
  '節制': {
    upright: '平衡、調和、耐心。找到生命中的中庸之道。',
    reversed: '極端、不平衡。尋求內在的和諧。'
  },
  '惡魔': {
    upright: '物質束縛、成癮、陰影自我。面對內在的恐懼與慾望。',
    reversed: '釋放束縛，重獲自由。打破不良習慣。'
  },
  '塔': {
    upright: '突然變化、啟示、解放。舊有結構崩塌，新真理顯現。',
    reversed: '避免重大改變，恐懼轉變。準備迎接必要的變革。'
  },
  '星星': {
    upright: '希望、靈感、平靜。黑暗過後的黎明，跟隨內心的指引。',
    reversed: '失去希望，信心不足。重新點燃內心的光芒。'
  },
  '月亮': {
    upright: '幻象、直覺、不確定。信任你的夢境與潛意識。',
    reversed: '困惑、恐懼、欺騙。尋求清晰的真相。'
  },
  '太陽': {
    upright: '成功、活力、喜悅。光明、清晰、幸福的時刻。',
    reversed: '暫時陰霾，信心動搖。陽光很快就會回來。'
  },
  '審判': {
    upright: '覺醒、重生、寬恕。過去的教訓帶來轉變。',
    reversed: '自我懷疑，無法放手。接受並原諒過去。'
  },
  '世界': {
    upright: '完成、整合、成就。一個循環的圓滿結束。',
    reversed: '未完成，停滯。耐心等待時機成熟。'
  },
  '權杖王牌': {
    upright: '新的機會、熱情、靈感。創意的火花即將點燃。',
    reversed: '延遲、缺乏方向。重新點燃內心的熱情。'
  }
};

const TarotResult = ({ result, onRedraw }) => {
  const isUpright = Math.random() > 0.5; // 隨機正逆位

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 結果牌面 */}
      <div className="flex justify-center">
        <div className="w-64 h-96 bg-gradient-to-br from-white to-gray-50 shadow-2xl rounded-3xl border-8 border-white/50 backdrop-blur-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 via-pink-400/20 to-blue-400/20" />
          <div className="relative w-full h-full p-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className={`text-6xl mb-6 transform ${isUpright ? 'rotate-0' : 'rotate-180'}`}>
              {result.img}
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-medium text-sumi">{result.name}</h2>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>{result.arcana}</span>
                <span>•</span>
                <span className={`px-3 py-1 bg-white/50 backdrop-blur-sm rounded-full text-xs font-light ${
                  isUpright ? 'text-emerald-600 bg-emerald-100/50' : 'text-orange-600 bg-orange-100/50'
                }`}>
                  {isUpright ? '正位' : '逆位'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 解釋文字 */}
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50">
        <h3 className="text-xl font-medium text-sumi mb-6 text-center">牌面訊息</h3>
        <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line mb-8 px-4">
          {interpretations[result.name][isUpright ? 'upright' : 'reversed']}
        </p>
        
        <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-gray-200">
          <div>
            <h4 className="font-medium text-sumi mb-3 flex items-center">
              <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2" />
              正位含義
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              {interpretations[result.name].upright}
            </p>
          </div>
          <div>
            <h4 className="font-medium text-sumi mb-3 flex items-center">
              <span className="w-2 h-2 bg-orange-400 rounded-full mr-2" />
              逆位含義
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              {interpretations[result.name].reversed}
            </p>
          </div>
        </div>
      </div>

      {/* 再次抽牌按鈕 */}
      <div className="flex justify-center pt-8">
        <button
          onClick={onRedraw}
          className="group relative px-12 py-4 bg-gradient-to-r from-gray-500 to-gray-700 text-white text-lg font-light rounded-3xl shadow-xl hover:shadow-2xl hover:scale-105 hover:from-gray-600 hover:to-gray-800 transform transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-500/30"
        >
          <span className="relative z-10 flex items-center space-x-3">
            <span>🔄</span>
            <span>重新抽牌</span>
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-20 rounded-3xl transition-opacity duration-300" />
        </button>
      </div>

      {/* 底部提示 */}
      <div className="text-center text-sm text-gray-500 pt-12">
        <p>塔羅牌僅供參考，請理性看待結果 ✨</p>
      </div>
    </div>
  );
};

export default TarotResult;