import React, { useState } from 'react';
import './QuizScreen.css';

function QuizScreen({ quizData, onSubmitQuiz }) {
  const [answers, setAnswers] = useState({});

  // Check if a question has multiple correct answers
  const isMultipleChoice = (question) => {
    return question.correct_answer.length > 1;
  };

  // Handle single-choice (radio) answer
  const handleSingleAnswerChange = (questionNumber, selectedOption) => {
    setAnswers({
      ...answers,
      [questionNumber]: [selectedOption]
    });
  };

  // Handle multiple-choice (checkbox) answer
  const handleMultipleAnswerChange = (questionNumber, selectedOption) => {
    const currentAnswers = answers[questionNumber] || [];
    let newAnswers;

    if (currentAnswers.includes(selectedOption)) {
      // Remove if already selected
      newAnswers = currentAnswers.filter(ans => ans !== selectedOption);
    } else {
      // Add if not selected
      newAnswers = [...currentAnswers, selectedOption].sort();
    }

    setAnswers({
      ...answers,
      [questionNumber]: newAnswers.length > 0 ? newAnswers : undefined
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitQuiz(answers);
  };

  const isAllAnswered = quizData.questions.every(
    (q) => answers[q.question_number] !== undefined && answers[q.question_number].length > 0
  );

  return (
    <div className="quiz-screen">
      <div className="quiz-container">
        <h1>{quizData.quiz_title}</h1>
        <p className="quiz-info">Answer all {quizData.questions.length} questions below</p>

        <form onSubmit={handleSubmit}>
          {quizData.questions.map((question) => {
            const isMultiple = isMultipleChoice(question);
            const userAnswers = answers[question.question_number] || [];

            return (
              <div key={question.question_number} className="question-card">
                <h3>
                  Question {question.question_number}
                  {isMultiple && <span className="multiple-choice-badge">Multiple Answers</span>}
                </h3>
                <p className="question-text">{question.question_text}</p>

                <div className="options">
                  {Object.entries(question.options).map(([key, value]) => (
                    <label key={key} className="option-label">
                      <input
                        type={isMultiple ? "checkbox" : "radio"}
                        name={`question-${question.question_number}`}
                        value={key}
                        checked={userAnswers.includes(key)}
                        onChange={() => 
                          isMultiple 
                            ? handleMultipleAnswerChange(question.question_number, key)
                            : handleSingleAnswerChange(question.question_number, key)
                        }
                      />
                      <span className="option-text">
                        <strong>{key.toUpperCase()})</strong> {value}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            );
          })}

          <div className="submit-section">
            {!isAllAnswered && (
              <p className="warning-text">Please answer all questions before submitting</p>
            )}
            <button 
              type="submit" 
              className="submit-btn"
              disabled={!isAllAnswered}
            >
              Submit Quiz
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default QuizScreen;

// Made with Bob
