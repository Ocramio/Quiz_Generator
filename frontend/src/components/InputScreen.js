import React, { useState } from 'react';
import './InputScreen.css';

function InputScreen({ onStartQuiz }) {
  const [topic, setTopic] = useState('');
  const [numQuestions, setNumQuestions] = useState('');
  const [difficulty, setDifficulty] = useState('regular');
  const [language, setLanguage] = useState('english');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateAndSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validate num_questions
    const num = parseInt(numQuestions, 10);
    
    if (!numQuestions || isNaN(num) || !Number.isInteger(parseFloat(numQuestions))) {
      setError('Number of questions must be a valid integer');
      return;
    }
    
    if (num <= 0) {
      setError('Number of questions must be greater than 0');
      return;
    }

    if (!topic.trim()) {
      setError('Please enter a topic');
      return;
    }

    // Call backend API
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/quiz_gen/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          num_questions: num,
          topic: topic.trim(),
          difficulty: difficulty,
          model: 'gemini-3.1-flash-lite',
          language: language
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate quiz');
      }

      const quizData = await response.json();
      onStartQuiz(quizData);
    } catch (err) {
      setError('Failed to generate quiz. Please make sure the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="input-screen">
      <div className="input-container">
        <h1>Quiz Generator</h1>
        <p className="subtitle">Create a custom quiz on any topic</p>
        
        <form onSubmit={validateAndSubmit}>
          <div className="form-group">
            <label htmlFor="topic">Topic</label>
            <input
              type="text"
              id="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Python Programming"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="numQuestions">Number of Questions</label>
            <input
              type="text"
              id="numQuestions"
              value={numQuestions}
              onChange={(e) => setNumQuestions(e.target.value)}
              placeholder="e.g., 5"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="difficulty">Difficulty Level</label>
            <select
              id="difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              disabled={loading}
            >
              <option value="intern">Intern</option>
              <option value="junior">Junior</option>
              <option value="regular">Regular</option>
              <option value="senior">Senior</option>
              <option value="expert">Expert</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="language">Language</label>
            <select
              id="language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              disabled={loading}
            >
              <option value="english">English</option>
              <option value="spanish">Spanish</option>
              <option value="brasilian portuguese">Brazilian Portuguese</option>
              <option value="portuguese">Portuguese</option>
              <option value="french">French</option>
              <option value="german">German</option>
              <option value="italian">Italian</option>
              <option value="japanese">Japanese</option>
              <option value="korean">Korean</option>
            </select>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Generating Quiz...' : 'Start Quiz'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default InputScreen;

