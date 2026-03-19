import React, { useState } from 'react';

export interface QuestionProps {
  onComplete: (score: number) => void;
}

const images = [
  { id: 1, label: 'A', src: '/images/photo1.jpg' },
  { id: 2, label: 'B', src: '/images/photo2.jpg' },
  { id: 3, label: 'C', src: '/images/photo3.jpg' },
];

export const Question1: React.FC<QuestionProps> = ({ onComplete }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const checkAnswer = () => {
    // 選択肢3番 (A → B → C) が正解
    if (selectedOption === 3) {
      alert('正解！');
      onComplete(1);
    } else {
      alert('不正解... もう一度よく見比べてみて！');
    }
  };

  return (
    <div className="question-container fade-in text-quiz">
      <h2>第1問: 時系列並び替えクイズ</h2>
      <p>林隆太さんの写真を、年が若い順（日付の古い順）に並べた時、正しい順番はどれでしょうか？</p>
      
      <div className="image-sorter" style={{ justifyContent: 'center', pointerEvents: 'none' }}>
        {images.map((img) => (
          <div key={img.id} className="sortable-item static-item">
            <img src={img.src} alt={`写真 ${img.label}`} className="q1-image" />
            <div className="image-label" style={{ fontSize: '1.5rem', fontWeight: 'bold', marginTop: '10px' }}>
              {img.label}
            </div>
          </div>
        ))}
      </div>

      <div className="options-grid" style={{ marginTop: '2rem' }}>
        <label className={`option-card ${selectedOption === 1 ? 'selected' : ''}`}>
          <input type="radio" name="q1" value="1" onChange={() => setSelectedOption(1)} />
          <span className="option-text">１. C → B → A</span>
        </label>
        <label className={`option-card ${selectedOption === 2 ? 'selected' : ''}`}>
          <input type="radio" name="q1" value="2" onChange={() => setSelectedOption(2)} />
          <span className="option-text">２. B → C → A</span>
        </label>
        <label className={`option-card ${selectedOption === 3 ? 'selected' : ''}`}>
          <input type="radio" name="q1" value="3" onChange={() => setSelectedOption(3)} />
          <span className="option-text">３. A → B → C</span>
        </label>
        <label className={`option-card ${selectedOption === 4 ? 'selected' : ''}`}>
          <input type="radio" name="q1" value="4" onChange={() => setSelectedOption(4)} />
          <span className="option-text">４. B → A → C</span>
        </label>
      </div>

      <button className="submit-btn" onClick={checkAnswer} disabled={!selectedOption}>
        答える
      </button>
    </div>
  );
};
