import React, { useState } from 'react';

export interface QuestionProps {
  onComplete: (score: number) => void;
}

export const Question3: React.FC<QuestionProps> = ({ onComplete }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const checkAnswer = () => {
    if (selectedOption === 2) { // 2: セックス解放戦線
      alert('正解！');
      onComplete(1);
    } else {
      alert('不正解... もう一度よく選んでみて！');
    }
  };

  return (
    <div className="question-container fade-in text-quiz">
      <h2>第3問: 4択クイズ</h2>
      <p>以下の林隆太の短編小説の（　　）に入る言葉を選んでください。</p>
      
      <div className="novel-text snippet-text">
        HOPE-序章-<br/>
        <br/>
        「俺のちんちんはすっげえ右に傾いてるからさ、思想くらいは左寄りじゃないと...なんて思ってこの活動さしてもろうてます」<br/>
        <br/>
        何を言っているのだろうか。壇上に立つ、ネイビー色のコートを羽織る男はわけのわからぬ話を続ける。<br/>
        <br/>
        「俺、もうめっちゃオナニー好きで、毎日朝晩やっとるんやけど、普通のオナニーじゃイケんくなってもうて」<br/>
        <br/>
        僕は今、左翼集団「<strong>（　　）</strong>」の講演会に来ている。<br/>
        <br/>
        「あ、俺右利きなんやけど、すんげえ力入れるもんやから、ちんちん、右に傾いちゃってんのよね」<br/>
        <br/>
        ...
      </div>

      <div className="options-grid">
        <label className={`option-card ${selectedOption === 1 ? 'selected' : ''}`}>
          <input type="radio" name="q3" value="1" onChange={() => setSelectedOption(1)} />
          <span className="option-text">１、性行為正当軍</span>
        </label>
        <label className={`option-card ${selectedOption === 2 ? 'selected' : ''}`}>
          <input type="radio" name="q3" value="2" onChange={() => setSelectedOption(2)} />
          <span className="option-text">２、セックス解放戦線</span>
        </label>
        <label className={`option-card ${selectedOption === 3 ? 'selected' : ''}`}>
          <input type="radio" name="q3" value="3" onChange={() => setSelectedOption(3)} />
          <span className="option-text">３、性交渉誘導軍</span>
        </label>
        <label className={`option-card ${selectedOption === 4 ? 'selected' : ''}`}>
          <input type="radio" name="q3" value="4" onChange={() => setSelectedOption(4)} />
          <span className="option-text">４、セックス解放軍</span>
        </label>
      </div>

      <button className="submit-btn" onClick={checkAnswer} disabled={!selectedOption}>
        答える
      </button>
    </div>
  );
};
