
import React from 'react';
import { Project } from '../types';
import { PageState } from '../App';
// FIX: Changed to a named import to match the export from ProjectCard.tsx
import { ProjectCard } from './ProjectCard';

interface RecentProjectsProps {
  projects: Project[];
  onNavigate: (view: PageState) => void;
}

const RecentProjects: React.FC<RecentProjectsProps> = ({ projects, onNavigate }) => {
  return (
    <div className="bg-slate-50 dark:bg-slate-900 py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">المشاريع المنشورة مؤخرًا</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            مقدم خدمة؟ ألقِ نظرة على آخر المشاريع المطلوبة.
          </p>
        </div>
        <div className="space-y-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onNavigate={onNavigate} />
          ))}
        </div>
        <div className="text-center mt-12">
          <button
            onClick={() => onNavigate({ page: 'projects' })}
            className="bg-slate-800 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 transition-transform hover:scale-105"
          >
            شاهد المزيد من المشاريع
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecentProjects;
