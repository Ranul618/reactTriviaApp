import React from 'react';
import { QuizSettings, Question, UserAnswer } from '../types';
import { Trophy, RotateCcw, Clock, Zap, CheckCircle, XCircle, Minus } from 'lucide-react';

interface ResultsProps {
  settings: QuizSettings;
  questions: Question[];
  userAnswers: UserAnswer[];
  score: number;
  onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({
  settings,
  questions,
  userAnswers,
  score,
  onRestart
}) => {
  const decodeHtml = (html: string) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  const getScoreColor = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return 'text-green-400';
    if (percentage >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getAnswerIcon = (answer: UserAnswer) => {
    if (answer.skipped) return <Minus className="w-5 h-5 text-gray-400" />;
    if (answer.isCorrect) return <CheckCircle className="w-5 h-5 text-green-400" />;
    return <XCircle className="w-5 h-5 text-red-400" />;
  };

  const getAnswerBg = (answer: UserAnswer) => {
    if (answer.skipped) return 'bg-gray-500/10 border-gray-500/20';
    if (answer.isCorrect) return 'bg-green-500/10 border-green-500/20';
    return 'bg-red-500/10 border-red-500/20';
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mb-4">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Quiz Complete!
          </h1>
          
          {settings.mode === 'timeAttack' ? (
            <div className="text-center">
              <div className={`text-6xl font-bold ${getScoreColor()} mb-2`}>
                {score}/{questions.length}
              </div>
              <div className="text-white/80 text-lg">
                {Math.round((score / questions.length) * 100)}% Accuracy
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2 text-green-400">
              <Clock className="w-5 h-5" />
              <span className="text-lg">Practice Complete</span>
            </div>
          )}
        </div>

        {/* Quiz Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/5 rounded-lg p-4 text-center">
            <div className="text-white/60 text-sm">Mode</div>
            <div className="text-white font-bold flex items-center justify-center space-x-1">
              {settings.mode === 'timeAttack' ? <Zap className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
              <span>{settings.mode === 'timeAttack' ? 'Time Attack' : 'Unlimited'}</span>
            </div>
          </div>
          <div className="bg-white/5 rounded-lg p-4 text-center">
            <div className="text-white/60 text-sm">Questions</div>
            <div className="text-white font-bold">{questions.length}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-4 text-center">
            <div className="text-white/60 text-sm">Correct</div>
            <div className="text-green-400 font-bold">{userAnswers.filter(a => a.isCorrect).length}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-4 text-center">
            <div className="text-white/60 text-sm">Skipped</div>
            <div className="text-gray-400 font-bold">{userAnswers.filter(a => a.skipped).length}</div>
          </div>
        </div>

        {/* Question Review */}
        <div className="space-y-4 mb-8">
          <h3 className="text-xl font-bold text-white mb-4">Question Review</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {questions.map((question, index) => {
              const userAnswer = userAnswers[index];
              return (
                <div key={index} className={`border rounded-lg p-4 ${getAnswerBg(userAnswer)}`}>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-1">
                      {getAnswerIcon(userAnswer)}
                    </div>
                    <div className="flex-grow">
                      <div className="text-white font-medium mb-2">
                        Q{index + 1}: {decodeHtml(question.question)}
                      </div>
                      <div className="space-y-1 text-sm">
                        <div className="text-green-400">
                          ✓ Correct: {decodeHtml(question.correct_answer)}
                        </div>
                        {userAnswer.selectedAnswer && (
                          <div className={userAnswer.isCorrect ? 'text-green-400' : 'text-red-400'}>
                            {userAnswer.isCorrect ? '✓' : '✗'} Your answer: {decodeHtml(userAnswer.selectedAnswer)}
                          </div>
                        )}
                        {userAnswer.skipped && (
                          <div className="text-gray-400">
                            - Question was skipped
                          </div>
                        )}
                        {settings.mode === 'timeAttack' && userAnswer.timeLeft !== undefined && (
                          <div className="text-white/60">
                            Time left: {userAnswer.timeLeft}s
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Restart Button */}
        <button
          onClick={onRestart}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          <RotateCcw className="w-5 h-5" />
          <span>New Quiz</span>
        </button>
      </div>
    </div>
  );
};

export default Results;