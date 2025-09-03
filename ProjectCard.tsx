

import React from 'react';
import { Project } from '../types';
import { PageState } from '../App';

const ProjectStatusBadge: React.FC<{ status: Project['status'] }> = ({ status }) => {
  const statusStyles: { [key in Project['status']]: string } = {
    open: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
    completed: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300 font-medium',
    delivered: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
    'in-dispute': 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
  };
  const statusText = {
    open: 'مفتوح',
    'in-progress': 'قيد التنفيذ',
    completed: 'مكتمل',
    delivered: 'تم التسليم',
    'in-dispute': 'متنازع عليه'
  };

  if (!status || !statusStyles[status]) return null;

  return (
    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${statusStyles[status]}`}>
      {statusText[status]}
    </span>
  );
};

interface ProjectCardProps {
  project: Project;
  onNavigate: (view: PageState) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onNavigate }) => {
  const isCompleted = project.status === 'completed';
  const budget = `${project.budgetFrom} - ${project.budgetTo} جنيه`;

  const postedAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays <= 1) return 'اليوم';
    return `منذ ${diffDays} أيام`;
  }

  const handleNavigate = (e: React.MouseEvent) => {
    if (isCompleted) {
      e.preventDefault();
      return;
    }
    onNavigate({ page: 'projectDetails', params: { id: project.id } });
  };
  
  return (
    <div 
      className={`bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm transition-all duration-300 p-6 ${!isCompleted ? 'hover:shadow-lg hover:border-amber-300 dark:hover:border-amber-500 cursor-pointer' : ''}`}
      onClick={handleNavigate}
    >
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        {/* Project Info */}
        <div className="flex-grow">
          <div className="flex justify-between items-start mb-2">
            <h3 
              className={`text-xl font-bold text-slate-800 dark:text-slate-100 pr-4 ${!isCompleted ? 'group-hover:text-amber-600 dark:group-hover:text-amber-500' : ''}`}
            >
              {project.title}
            </h3>
            <ProjectStatusBadge status={project.status} />
          </div>
          <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mt-2 space-x-4 space-x-reverse">
            <span>الميزانية: <span className="font-semibold text-slate-700 dark:text-slate-300">{budget}</span></span>
            <span>-</span>
            <span>{postedAgo(project.createdAt)}</span>
            <span>-</span>
            <span>{project.proposals?.length || 0} عروض</span>
          </div>
        </div>
        
        {/* Action Button */}
        <div className="flex-shrink-0 md:ml-6 mt-4 md:mt-0">
          {isCompleted ? (
            <button disabled className="bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 font-bold py-2.5 px-6 rounded-lg cursor-not-allowed w-full md:w-auto">
              مكتمل
            </button>
          ) : (
            <button
              className="bg-amber-500 text-white font-bold py-2.5 px-6 rounded-lg shadow-md hover:bg-amber-600 transition-transform hover:scale-105 w-full md:w-auto"
            >
              قدم عرض
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
