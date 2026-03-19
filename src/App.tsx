import { useState } from 'react';
import { Question1 } from './components/Question1';
import { Question2 } from './components/Question2';
import { Question3 } from './components/Question3';
import { Question4 } from './components/Question4';
import './index.css';

function App() {
  const [currentStep, setCurrentStep] = useState(0); // 0: Start, 1: Q1, 2: Q2, 3: Q3, 4: Q4, 5: Result
  const [score, setScore] = useState(0);

  const handleStart = () => setCurrentStep(1);

  const handleNextQuestion = (pointsEarned: number) => {
    setScore(prev => prev + pointsEarned);
    setCurrentStep(prev => prev + 1);
  };

  const restartQuiz = () => {
    setScore(0);
    setCurrentStep(0);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>林隆太 特化型クイズ</h1>
        {currentStep > 0 && currentStep <= 4 && (
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(currentStep / 4) * 100}%` }}></div>
          </div>
        )}
      </header>

      <main className="main-content">
        {currentStep === 0 && (
          <div className="start-screen fade-in">
            <h2>林隆太のすべてを知る者へ。</h2>
            <p>全4問。あなたの林隆太への愛と知識が試されます。</p>
            <button className="primary-btn pulse-anim" onClick={handleStart}>
              クイズを始める
            </button>
          </div>
        )}

        {currentStep === 1 && <Question1 onComplete={handleNextQuestion} />}
        {currentStep === 2 && <Question2 onComplete={handleNextQuestion} />}
        {currentStep === 3 && <Question3 onComplete={handleNextQuestion} />}
        {currentStep === 4 && <Question4 onComplete={handleNextQuestion} />}

        {currentStep === 5 && (
          <div className="result-screen fade-in">
            <h2>結果発表</h2>
            <div className="score-display">
              <span className="score-number">{score}</span> / 4 
              <span className="score-text">問正解！</span>
            </div>
            
            <div className="result-message">
              {score === 4 && <p className="perfect">完璧です！あなたは真の林隆太マニアです！</p>}
              {score === 3 && <p className="great">素晴らしい！あと一歩で完璧でした。</p>}
              {score >= 1 && score <= 2 && <p className="good">まだまだですね。出直してきてください。</p>}
              {score === 0 && <p className="bad">本当に林隆太のこと知ってますか？</p>}
            </div>

            <button className="primary-btn" onClick={restartQuiz}>
              もう一度挑戦する
            </button>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>© 2026 Hayashi Ryuta Fan Club</p>
      </footer>
    </div>
  );
}

export default App;
