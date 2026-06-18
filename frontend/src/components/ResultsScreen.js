import React from 'react';
import './ResultsScreen.css';

function ResultsScreen({ quizData, userAnswers, onRestart }) {
  // Calculate score
  const calculateScore = () => {
    let correct = 0;
    quizData.questions.forEach((question) => {
      const userAnswer = userAnswers[question.question_number] || [];
      const correctAnswer = question.correct_answer;
      
      // Check if arrays are equal (same elements, regardless of order)
      const isCorrect = correctAnswer.length === userAnswer.length &&
        correctAnswer.every(ans => userAnswer.includes(ans));
      
      if (isCorrect) {
        correct++;
      }
    });
    return correct;
  };

  const score = calculateScore();
  const totalQuestions = quizData.questions.length;
  const percentage = ((score / totalQuestions) * 100).toFixed(1);

  const isCorrect = (questionNumber) => {
    const question = quizData.questions.find(q => q.question_number === questionNumber);
    const userAnswer = userAnswers[questionNumber] || [];
    const correctAnswer = question.correct_answer;
    
    // Check if arrays are equal
    return correctAnswer.length === userAnswer.length &&
      correctAnswer.every(ans => userAnswer.includes(ans));
  };

  const formatAnswers = (answers, options) => {
    return answers.map(ans => `${ans.toUpperCase()}) ${options[ans]}`).join(', ');
  };

  return (
    <div className="results-screen">
      <div className="results-container">
        <div className="score-section">
          <h1>Quiz Complete!</h1>
          <div className="score-display">
            <div className="score-circle">
              <span className="score-number">{score}/{totalQuestions}</span>
              <span className="score-percentage">{percentage}%</span>
            </div>
          </div>
          <p className="score-message">
            {percentage >= 80 ? 'Excellent work!' : 
             percentage >= 60 ? 'Good job!' : 
             percentage >= 40 ? 'Keep practicing!' : 
             'Review the material and try again!'}
          </p>
        </div>

        <div className="questions-review">
          <h2>Review Your Answers</h2>
          {quizData.questions.map((question) => {
            const correct = isCorrect(question.question_number);
            const userAnswer = userAnswers[question.question_number] || [];
            const correctAnswer = question.correct_answer;

            return (
              <div 
                key={question.question_number} 
                className={`review-card ${correct ? 'correct' : 'incorrect'}`}
              >
                <div className="review-header">
                  <h3>Question {question.question_number}</h3>
                  <span className={`result-badge ${correct ? 'correct' : 'incorrect'}`}>
                    {correct ? '✓ Correct' : '✗ Incorrect'}
                  </span>
                </div>

                <p className="question-text">{question.question_text}</p>

                <div className="answer-section">
                  <div className="user-answer">
                    <strong>Your answer{userAnswer.length > 1 ? 's' : ''}:</strong>
                    <span className={correct ? 'correct-text' : 'incorrect-text'}>
                      {userAnswer.length > 0 
                        ? formatAnswers(userAnswer, question.options)
                        : 'No answer selected'}
                    </span>
                  </div>

                  {!correct && (
                    <div className="correct-answer">
                      <strong>Correct answer{correctAnswer.length > 1 ? 's' : ''}:</strong>
                      <span className="correct-text">
                        {formatAnswers(correctAnswer, question.options)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="explanation">
                  <strong>Explanation:</strong>
                  <p>{question.explanation}</p>
                </div>
              </div>
            );
          })}
        </div>

        <button className="restart-btn" onClick={onRestart}>
          Take Another Quiz
        </button>
      </div>
    </div>
  );
}

export default ResultsScreen;

// Made with Bob
