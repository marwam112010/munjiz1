
import React from 'react';

const ProjectCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm p-6 animate-pulse">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div className="flex-grow">
          <div className="flex justify-between items-start mb-3">
            <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-full w-16"></div>
          </div>
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/4"></div>
          </div>
        </div>
        
        <div className="flex-shrink-0 md:ml-6 mt-4 md:mt-0">
          <div className="h-11 bg-slate-200 dark:bg-slate-700 rounded-lg w-28"></div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCardSkeleton;
