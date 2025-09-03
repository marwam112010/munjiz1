import React from 'react';
import ClockIconAnimated from '../icons/ClockIconAnimated';

interface AnimatedFeedbackProps {
  title: string;
  message: string;
  transactionCode?: string | null;
}

const AnimatedFeedback: React.FC<AnimatedFeedbackProps> = ({ title, message, transactionCode }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-white dark:bg-slate-800 h-full animate-fade-in">
      <ClockIconAnimated className="w-24 h-24 text-amber-500" />
      <h2 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 mt-6">{title}</h2>
      <p className="text-slate-600 dark:text-slate-300 mt-2 max-w-sm">{message}</p>
      {transactionCode && (
        <div className="mt-6 p-4 bg-slate-100 dark:bg-slate-700 rounded-lg w-full max-w-sm">
            <p className="text-sm text-slate-600 dark:text-slate-300">احتفظ بهذا الكود كمرجع لمعاملتك:</p>
            <p className="text-lg font-mono font-bold text-slate-800 dark:text-slate-100 tracking-widest mt-1 select-all">{transactionCode}</p>
        </div>
      )}
    </div>
  );
};

export default AnimatedFeedback;
