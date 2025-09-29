import React, { useState, useEffect } from 'react';
import { QuizSettings, Question, UserAnswer } from '../types';
import QuestionCard from './QuestionCard';
import Timer from './Timer';
import { ArrowRight, SkipForward, CheckCircle, XCircle } from 'lucide-react';

interface QuizProps {
  settings: QuizSettings;
  questions: Question[];
  onFinish: (answers: UserAnswer[], score: number) => void;
}

const Quiz: React.FC<QuizProps> = ({ settings, questions, onFinish }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  useEffect(() => {
    if (settings.mode === 'timeAttack' && timeLeft === 0) {
      handleTimeUp();
    }
  }, [timeLeft]);

  const handleTimeUp = () => {
    if (selectedAnswer === null) {
      handleAnswer(null, true);
    }
  };

  const handleAnswer = (answer: string | null, timeUp = false) => {
    const isCorrect = answer === currentQuestion.correct_answer;
    const userAnswer: UserAnswer = {
      questionIndex: currentQuestionIndex,
      selectedAnswer: answer,
      isCorrect,
      timeLeft: settings.mode === 'timeAttack' ? timeLeft : undefined,
      skipped: answer === null && !timeUp,
    };

    setUserAnswers([...userAnswers, userAnswer]);

    if (isCorrect && settings.mode === 'timeAttack') {
      setScore(score + 1);
    }

    if (settings.mode === 'unlimited' && !isCorrect && answer !== null) {
      setShowResult(true);
      return;
    }

    if (isLastQuestion) {
      const finalScore = settings.mode === 'timeAttack' ? (isCorrect ? score + 1 : score) : 0;
      onFinish([...userAnswers, userAnswer], finalScore);
    } else {
      setTimeout(() => {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        if (settings.mode === 'timeAttack') {
          setTimeLeft(10);
        }
      }, settings.mode === 'unlimited' && showResult ? 2000 : 300);
    }
  };

  const handleNext = () => {
    if (selectedAnswer !== null) {
      handleAnswer(selectedAnswer);
    }
  };

  const handleSkip = () => {
    handleAnswer(null);
  };

  const handleContinue = () => {
    if (isLastQuestion) {
      onFinish(userAnswers, score);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      if (settings.mode === 'timeAttack') {
        setTimeLeft(10);
      }
    }
  };

  const decodeHtml = (html: string) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  if (showResult && settings.mode === 'unlimited') {
    const isCorrect = selectedAnswer === currentQuestion.correct_answer;
    
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
          <div className="text-center mb-6">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
              isCorrect ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
            }`}>
              {isCorrect ? <CheckCircle className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
            </div>
            <h2 className={`text-2xl font-bold mb-2 ${
              isCorrect ? 'text-green-400' : 'text-red-400'
            }`}>
              {isCorrect ? 'Correct!' : 'Incorrect!'}
            </h2>
          </div>

          <div className="bg-white/5 rounded-lg p-6 mb-6">
            <h3 className="text-white font-medium mb-4">
              {decodeHtml(currentQuestion.question)}
            </h3>
            <div className="space-y-2">
              <div className="text-green-400">
                ✓ Correct Answer: {decodeHtml(currentQuestion.correct_answer)}
              </div>
              {!isCorrect && (
                <div className="text-red-400">
                  ✗ Your Answer: {decodeHtml(selectedAnswer || 'No answer')}
                </div>
              )}
            </div>
          </div>

          <button
            onClick={handleContinue}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <span>{isLastQuestion ? 'Finish Quiz' : 'Continue'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-white">
            <div className="text-sm opacity-80">Question {currentQuestionIndex + 1} of {questions.length}</div>
            {settings.mode === 'timeAttack' && (
              <div className="text-sm">Score: {score}</div>
            )}
          </div>
          {settings.mode === 'timeAttack' && (
            <Timer timeLeft={timeLeft} onTimeUpdate={setTimeLeft} />
          )}
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white/10 rounded-full h-2 mb-8">
          <div 
            className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        {/* Question */}
        <QuestionCard
          question={currentQuestion}
          selectedAnswer={selectedAnswer}
          onAnswerSelect={setSelectedAnswer}
          disabled={settings.mode === 'timeAttack' && timeLeft === 0}
        />

        {/* Actions */}
        <div className="flex justify-between mt-8">
          {settings.mode === 'unlimited' && (
            <button
              onClick={handleSkip}
              className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center space-x-2"
            >
              <SkipForward className="w-4 h-4" />
              <span>Skip</span>
            </button>
          )}

          <button
            onClick={handleNext}
            disabled={selectedAnswer === null}
            className="ml-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 text-white font-bold py-2 px-6 rounded-lg transition-all duration-200 flex items-center space-x-2"
          >
            <span>{isLastQuestion ? 'Finish' : 'Next'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;