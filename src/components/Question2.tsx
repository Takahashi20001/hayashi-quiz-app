import React, { useState } from 'react';

export interface QuestionProps {
  onComplete: (score: number) => void;
}

export const Question2: React.FC<QuestionProps> = ({ onComplete }) => {
  const [answer, setAnswer] = useState('');

  const checkAnswer = () => {
    if (answer === '宿儺の指') {
      alert('正解！');
      onComplete(1);
    } else {
      alert('不正解... もう一度よく読んでみて！');
    }
  };

  return (
    <div className="question-container fade-in text-quiz">
      <h2>第2問: 穴埋めクイズ</h2>
      <p>以下の林隆太の短編小説の（　　）に入る言葉を入力してください。</p>
      
      <div className="novel-text">
        その夏はムラムラした。昨年ハマった風俗の影響もあったのだろう。蛆のように性欲が湧いた。<br/>
        （金を）払う。抜いてもらう。その繰り返し。<br/>
        皆は知らない。ハズレ風俗嬢の性器の味。<br/>
        吐瀉物を処理した雑巾を丸飲みしている様な。<br/><br/>
        手マンした中指には洗っても落ちない臭いがついた。まるで<br/>
        <strong>
          （<input 
            type="text" 
            value={answer} 
            onChange={(e) => setAnswer(e.target.value)} 
            placeholder="入力してください"
            className="blank-input"
          />）
        </strong>
        、私の中指は特級呪物となった。
      </div>

      <div className="novel-scroll-area">
        <p className="novel-continuation">
          ？？？「君が夏油くん？どんな女が好みかな？」<br/>
          夏油「どちら様ですか？」<br/><br/>
          ...（続きは割愛されます）...
        </p>
      </div>

      <button className="submit-btn" onClick={checkAnswer}>答える</button>
    </div>
  );
};
