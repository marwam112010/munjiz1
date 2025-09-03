
import React from 'react';

const FreelancerCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-md p-6 animate-pulse">
      <div className="flex items-start mb-4">
        <div className="w-20 h-20 rounded-full bg-slate-200 dark:bg-slate-700 mr-5"></div>
        <div className="flex-grow pt-2">
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-3"></div>
          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20"></div>
          <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24"></div>
          <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-16"></div>
        </div>
      </div>
      
      <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end items-center">
        <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-32"></div>
      </div>
    </div>
  );
};

export default FreelancerCardSkeleton;
