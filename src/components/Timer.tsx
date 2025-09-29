import React, { useEffect } from 'react';
import { Timer as TimerIcon } from 'lucide-react';

interface TimerProps {
  timeLeft: number;
  onTimeUpdate: (time: number) => void;
}

const Timer: React.FC<TimerProps> = ({ timeLeft, onTimeUpdate }) => {
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => {
        onTimeUpdate(timeLeft - 1);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [timeLeft, onTimeUpdate]);

  const getTimerColor = () => {
    if (timeLeft > 6) return 'text-green-400';
    if (timeLeft > 3) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getTimerBg = () => {
    if (timeLeft > 6) return 'bg-green-400/20';
    if (timeLeft > 3) return 'bg-yellow-400/20';
    return 'bg-red-400/20';
  };

  return (
    <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${getTimerBg()}`}>
      <TimerIcon className={`w-5 h-5 ${getTimerColor()}`} />
      <span className={`font-bold text-xl ${getTimerColor()}`}>
        {timeLeft}s
      </span>
    </div>
  );
};

export default Timer;