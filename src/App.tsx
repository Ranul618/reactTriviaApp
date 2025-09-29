import React, { useState } from 'react';
import QuizSetup from './components/QuizSetup';
import Quiz from './components/Quiz';
import Results from './components/Results';
import { QuizSettings, Question, UserAnswer, GameMode } from './types';

type AppState = 'setup' | 'quiz' | 'results';

function App() {
  const [appState, setAppState] = useState<AppState>('setup');
  const [quizSettings, setQuizSettings] = useState<QuizSettings | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [score, setScore] = useState(0);

  const startQuiz = (settings: QuizSettings, fetchedQuestions: Question[]) => {
    setQuizSettings(settings);
    setQuestions(fetchedQuestions);
    setUserAnswers([]);
    setScore(0);
    setAppState('quiz');
  };

  const finishQuiz = (answers: UserAnswer[], finalScore: number) => {
    setUserAnswers(answers);
    setScore(finalScore);
    setAppState('results');
  };

  const resetQuiz = () => {
    setAppState('setup');
    setQuizSettings(null);
    setQuestions([]);
    setUserAnswers([]);
    setScore(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        {appState === 'setup' && (
          <QuizSetup onStartQuiz={startQuiz} />
        )}
        
        {appState === 'quiz' && quizSettings && questions.length > 0 && (
          <Quiz
            settings={quizSettings}
            questions={questions}
            onFinish={finishQuiz}
          />
        )}
        
        {appState === 'results' && quizSettings && (
          <Results
            settings={quizSettings}
            questions={questions}
            userAnswers={userAnswers}
            score={score}
            onRestart={resetQuiz}
          />
        )}
      </div>
    </div>
  );
}

export default App;