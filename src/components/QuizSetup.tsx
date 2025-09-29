import React, { useState } from 'react';
import { Play, Settings, Zap, Clock } from 'lucide-react';
import { QuizSettings, Question, GameMode, ApiResponse } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface QuizSetupProps {
  onStartQuiz: (settings: QuizSettings, questions: Question[]) => void;
}

const categories = [
  { id: '', name: 'Any Category' },
  { id: '9', name: 'General Knowledge' },
  { id: '10', name: 'Entertainment: Books' },
  { id: '11', name: 'Entertainment: Film' },
  { id: '12', name: 'Entertainment: Music' },
  { id: '17', name: 'Science & Nature' },
  { id: '18', name: 'Science: Computers' },
  { id: '19', name: 'Science: Mathematics' },
  { id: '20', name: 'Mythology' },
  { id: '21', name: 'Sports' },
  { id: '22', name: 'Geography' },
  { id: '23', name: 'History' },
];

const QuizSetup: React.FC<QuizSetupProps> = ({ onStartQuiz }) => {
  const [numQuestions, setNumQuestions] = useState(10);
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [type, setType] = useState('');
  const [mode, setMode] = useState<GameMode>('timeAttack');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchQuestions = async (): Promise<Question[]> => {
    const params = new URLSearchParams({
      amount: numQuestions.toString(),
    });
    
    if (category) params.append('category', category);
    if (difficulty) params.append('difficulty', difficulty);
    if (type) params.append('type', type);

    const response = await fetch(`https://opentdb.com/api.php?${params}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch questions');
    }

    const data: ApiResponse = await response.json();
    
    if (data.response_code !== 0) {
      throw new Error('No questions available for selected criteria');
    }

    return data.results.map(q => ({
      ...q,
      all_answers: [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5)
    }));
  };

  const handleStartQuiz = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const questions = await fetchQuestions();
      const settings: QuizSettings = {
        numQuestions,
        category,
        difficulty,
        type,
        mode,
      };
      onStartQuiz(settings, questions);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start quiz');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Trivia Challenge
          </h1>
          <p className="text-white/80 text-lg">
            Test your knowledge across various topics
          </p>
        </div>

        <div className="space-y-6">
          {/* Game Mode Selection */}
          <div>
            <label className="block text-white font-medium mb-3">
              <Settings className="inline w-5 h-5 mr-2" />
              Game Mode
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setMode('timeAttack')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  mode === 'timeAttack'
                    ? 'border-yellow-400 bg-yellow-400/20 text-yellow-400'
                    : 'border-white/20 text-white hover:border-white/40'
                }`}
              >
                <Zap className="w-6 h-6 mx-auto mb-2" />
                <div className="font-medium">Time Attack</div>
                <div className="text-sm opacity-80">15s per question</div>
              </button>
              <button
                onClick={() => setMode('unlimited')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  mode === 'unlimited'
                    ? 'border-green-400 bg-green-400/20 text-green-400'
                    : 'border-white/20 text-white hover:border-white/40'
                }`}
              >
                <Clock className="w-6 h-6 mx-auto mb-2" />
                <div className="font-medium">Unlimited</div>
                <div className="text-sm opacity-80">No time limit</div>
              </button>
            </div>
          </div>

          {/* Number of Questions */}
          <div>
            <label className="block text-white font-medium mb-2">
              Number of Questions: {numQuestions}
            </label>
            <input
              type="range"
              min="5"
              max="50"
              value={numQuestions}
              onChange={(e) => setNumQuestions(parseInt(e.target.value))}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-white/60 text-sm mt-1">
              <span>5</span>
              <span>50</span>
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-white font-medium mb-2">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {categories.map(cat => (
                <option key={cat.id} value={cat.id} className="text-gray-900">
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-white font-medium mb-2">
              Difficulty
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="" className="text-gray-900">Any Difficulty</option>
              <option value="easy" className="text-gray-900">Easy</option>
              <option value="medium" className="text-gray-900">Medium</option>
              <option value="hard" className="text-gray-900">Hard</option>
            </select>
          </div>

          {/* Question Type */}
          <div>
            <label className="block text-white font-medium mb-2">
              Question Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="" className="text-gray-900">Any Type</option>
              <option value="multiple" className="text-gray-900">Multiple Choice</option>
              <option value="boolean" className="text-gray-900">True / False</option>
            </select>
          </div>

          {error && (
            <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 text-center">
              {error}
            </div>
          )}

          <button
            onClick={handleStartQuiz}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 text-white font-bold py-4 px-8 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            {isLoading ? (
              <LoadingSpinner />
            ) : (
              <>
                <Play className="w-5 h-5" />
                <span>Start Quiz</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizSetup;