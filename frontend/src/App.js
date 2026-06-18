import React, { useState } from 'react';
import './App.css';
import InputScreen from './components/InputScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState('input'); // 'input', 'quiz', 'results'
  const [quizData, setQuizData] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});

  const handleStartQuiz = (data) => {
    setQuizData(data);
    setCurrentScreen('quiz');
  };

  const handleSubmitQuiz = (answers) => {
    setUserAnswers(answers);
    setCurrentScreen('results');
  };

  const handleRestart = () => {
    setQuizData(null);
    setUserAnswers({});
    setCurrentScreen('input');
  };

  return (
    <div className="App">
      {currentScreen === 'input' && (
        <InputScreen onStartQuiz={handleStartQuiz} />
      )}
      
      {currentScreen === 'quiz' && quizData && (
        <QuizScreen quizData={quizData} onSubmitQuiz={handleSubmitQuiz} />
      )}
      
      {currentScreen === 'results' && quizData && (
        <ResultsScreen 
          quizData={quizData} 
          userAnswers={userAnswers} 
          onRestart={handleRestart} 
        />
      )}
    </div>
  );
}

export default App;

// Made with Bob
