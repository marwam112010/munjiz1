

import React, { useState, useMemo } from 'react';
import FreelancerCard from './FreelancerCard';
import { Freelancer } from '../types';
import { PageState } from '../App';
import MagnifyingGlassIcon from './icons/MagnifyingGlassIcon';
import TagIcon from './icons/TagIcon';
import FreelancerCardSkeleton from './skeletons/FreelancerCardSkeleton';

interface FreelancersPageProps {
  onNavigate: (view: PageState) => void;
  freelancers: Freelancer[];
}

const FreelancersPage: React.FC<FreelancersPageProps> = ({ onNavigate, freelancers }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredFreelancers = useMemo(() => {
    return freelancers.filter(freelancer => {
      const term = searchTerm.toLowerCase();
      const matchesSearchTerm = (
        freelancer.name.toLowerCase().includes(term) ||
        (freelancer.title && freelancer.title.toLowerCase().includes(term)) ||
        (freelancer.skills && freelancer.skills.some(skill => skill.toLowerCase().includes(term)))
      );

      const matchesCategory = selectedCategory === 'all' || freelancer.mainSpecialty === selectedCategory;

      return matchesSearchTerm && matchesCategory;
    });
  }, [freelancers, searchTerm, selectedCategory]);

  return (
    <div className="bg-white dark:bg-slate-900">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">ابحث عن الموهبة المثالية لمشروعك</h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">تصفح ملفات أفضل المستقلين في مختلف المجالات الإبداعية والتقنية.</p>
        </div>

        {/* Search and Filters Bar */}
        <div className="mb-10 p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
              {/* Search Input */}
              <div className="lg:col-span-2">
                  <label htmlFor="search-skill" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">ابحث بالمهارة أو التخصص</label>
                  <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                          <MagnifyingGlassIcon className="h-5 w-5 text-slate-400" />
                      </div>
                      <input 
                          type="text" 
                          id="search-skill"
                          placeholder="مثال: تصميم شعار، React" 
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-3 pr-10 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
                      />
                  </div>
              </div>
              
              {/* Category Select */}
              <div>
                  <label htmlFor="search-specialty" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">التخصص</label>
                   <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                          <TagIcon className="h-5 w-5 text-slate-400" />
                      </div>
                      <select 
                        id="search-specialty" 
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full pl-3 pr-10 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition appearance-none"
                      >
                          <option value="all">كل التخصصات</option>
                          <option value="تصميم وجرافيك">تصميم وجرافيك</option>
                          <option value="تطوير وبرمجة">تطوير وبرمجة</option>
                          <option value="كتابة وترجمة">كتابة وترجمة</option>
                          <option value="تسويق رقمي">تسويق رقمي</option>
                          <option value="فيديو وصوتيات">فيديو وصوتيات</option>
                      </select>
                   </div>
              </div>
              
              {/* Search Button (decorative, filtering is live) */}
              <div>
                  <button className="w-full bg-slate-800 dark:bg-slate-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-slate-900 dark:hover:bg-slate-500 transition-colors shadow-md hover:shadow-lg h-[50px] flex items-center justify-center text-lg">
                      بحث
                  </button>
              </div>
          </div>
      </div>


        {/* Freelancers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {freelancers.length === 0 ? (
            Array.from({ length: 6 }).map((_, i) => <FreelancerCardSkeleton key={i} />)
          ) : filteredFreelancers.length > 0 ? (
            filteredFreelancers.map((freelancer: Freelancer) => (
                <FreelancerCard key={freelancer.id} freelancer={freelancer} onNavigate={onNavigate} />
            ))
          ) : (
            <p className="col-span-full text-center text-slate-500 dark:text-slate-400 py-10">
              لا يوجد مستقلون يطابقون معايير البحث.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FreelancersPage;