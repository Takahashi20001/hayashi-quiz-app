import React, { useState } from 'react';

export interface QuestionProps {
  onComplete: (score: number) => void;
}

// ダウンロードから自動取得した4枚の画像
const illustrationImages = [
  { id: 1, src: '/images/illus-correct.jpg', isCorrect: true }, // ここに林隆太のイラストを入れてください
  { id: 2, src: '/images/illus2.jpg', isCorrect: false },
  { id: 3, src: '/images/illus3.jpg', isCorrect: false },
  { id: 4, src: '/images/illus4.jpg', isCorrect: false },
];

export const Question4: React.FC<QuestionProps> = ({ onComplete }) => {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const checkAnswer = () => {
    const selectedImage = illustrationImages.find(img => img.id === selectedId);
    if (selectedImage && selectedImage.isCorrect) {
      alert('正解！');
      onComplete(1);
    } else {
      alert('不正解... どれか一つだけが林隆太の描いたイラストだよ！');
    }
  };

  return (
    <div className="question-container fade-in">
      <h2>第4問: イラスト選択クイズ</h2>
      <p>以下のイラストのうち、林隆太が描いたものはどれでしょうか？</p>
      
      <div className="illustration-grid">
        {illustrationImages.map((img) => (
          <div 
            key={img.id} 
            className={`illustration-card ${selectedId === img.id ? 'selected' : ''}`}
            onClick={() => setSelectedId(img.id)}
          >
            {/* 画像がない間はプレースホルダーテキストを表示するフォールバック */}
            <div className="img-wrapper">
              <img 
                src={img.src} 
                alt={`イラスト候補 ${img.id}`} 
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://placehold.co/300x300?text=Image+${img.id}`;
                }}
              />
            </div>
            {selectedId === img.id && <div className="selection-overlay">✓ 選択中</div>}
          </div>
        ))}
      </div>

      <button className="submit-btn" onClick={checkAnswer} disabled={!selectedId}>
        答える
      </button>
    </div>
  );
};
