import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: string | null;
  onAnswerSelect: (answer: string) => void;
  disabled?: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedAnswer,
  onAnswerSelect,
  disabled = false
}) => {
  const decodeHtml = (html: string) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  return (
    <div className="space-y-6">
      {/* Question */}
      <div className="text-center">
        <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-white/80 text-sm mb-4">
          {question.category} • {question.difficulty}
        </div>
        <h2 className="text-2xl font-bold text-white mb-6 leading-relaxed">
          {decodeHtml(question.question)}
        </h2>
      </div>

      {/* Answers */}
      <div className="grid gap-4">
        {question.all_answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => !disabled && onAnswerSelect(answer)}
            disabled={disabled}
            className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
              selectedAnswer === answer
                ? 'border-blue-400 bg-blue-400/20 text-blue-400 transform scale-105'
                : 'border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10 hover:transform hover:scale-102'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-6 h-6 rounded-full border-2 flex-shrink-0 ${
                selectedAnswer === answer
                  ? 'border-blue-400 bg-blue-400'
                  : 'border-white/40'
              }`}>
                {selectedAnswer === answer && (
                  <div className="w-full h-full rounded-full bg-white/30" />
                )}
              </div>
              <span className="text-lg">
                {decodeHtml(answer)}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;