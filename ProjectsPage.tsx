
import React, { useState, useMemo } from 'react';
import { ProjectCard } from './ProjectCard';
import { Project } from '../types';
import { PageState } from '../App';
import MagnifyingGlassIcon from './icons/MagnifyingGlassIcon';
import CurrencyDollarIcon from './icons/CurrencyDollarIcon';
import ProjectCardSkeleton from './skeletons/ProjectCardSkeleton';

interface ProjectsPageProps {
  onNavigate: (view: PageState) => void;
  projects: Project[];
}

const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate, projects }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBudget, setSelectedBudget] = useState('all');

  const filteredProjects = useMemo(() => {
    const budgetRanges: { [key: string]: [number, number] } = {
      all: [0, Infinity],
      'under-2000': [0, 2000],
      '2000-5000': [2000, 5000],
      '5000-10000': [5000, 10000],
      'over-10000': [10000, Infinity],
    };

    const [min, max] = budgetRanges[selectedBudget];

    return projects.filter(project => {
      const term = searchTerm.toLowerCase();
      const matchesSearchTerm = (
        project.title.toLowerCase().includes(term) ||
        project.description.toLowerCase().includes(term) ||
        project.skills.some(skill => skill.toLowerCase().includes(term))
      );

      const averageBudget = (project.budgetFrom + project.budgetTo) / 2;
      const matchesBudget = selectedBudget === 'all' || (averageBudget >= min && averageBudget <= max);
      
      return matchesSearchTerm && matchesBudget;
    });
  }, [projects, searchTerm, selectedBudget]);

  return (
    <div className="bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">تصفح المشاريع المتاحة</h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">ابحث عن الفرصة المثالية التي تتناسب مع مهاراتك وخبراتك.</p>
        </div>

        {/* Search and Filters Bar */}
        <div className="mb-10 p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
              <div className="lg:col-span-2">
                  <label htmlFor="search-project" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">ابحث بالكلمات المفتاحية</label>
                  <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                          <MagnifyingGlassIcon className="h-5 w-5 text-slate-400" />
                      </div>
                      <input 
                          type="text" 
                          id="search-project"
                          placeholder="مثال: متجر إلكتروني، كتابة محتوى" 
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-3 pr-10 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
                      />
                  </div>
              </div>
              
              <div>
                  <label htmlFor="search-budget" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">الميزانية (جنيه)</label>
                   <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                          <CurrencyDollarIcon className="h-5 w-5 text-slate-400" />
                      </div>
                      <select 
                        id="search-budget" 
                        value={selectedBudget}
                        onChange={(e) => setSelectedBudget(e.target.value)}
                        className="w-full pl-3 pr-10 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition appearance-none"
                      >
                          <option value="all">كل الميزانيات</option>
                          <option value="under-2000">أقل من 2000</option>
                          <option value="2000-5000">2000 - 5000</option>
                          <option value="5000-10000">5000 - 10000</option>
                          <option value="over-10000">أكثر من 10000</option>
                      </select>
                   </div>
              </div>
              
              <div>
                  <button className="w-full bg-slate-800 dark:bg-slate-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-slate-900 dark:hover:bg-slate-500 transition-colors shadow-md hover:shadow-lg h-[50px] flex items-center justify-center text-lg">
                      بحث
                  </button>
              </div>
          </div>
      </div>

        {/* Projects Grid */}
        <div className="space-y-6">
          {projects.length === 0 ? (
             Array.from({ length: 4 }).map((_, i) => <ProjectCardSkeleton key={i} />)
          ) : filteredProjects.length > 0 ? (
            filteredProjects.map((project: Project) => (
                <ProjectCard key={project.id} project={project} onNavigate={onNavigate} />
            ))
          ) : (
             <p className="col-span-full text-center text-slate-500 dark:text-slate-400 py-10">
              لا توجد مشاريع تطابق معايير البحث.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
