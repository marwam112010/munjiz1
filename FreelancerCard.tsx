
import React from 'react';
import { Freelancer } from '../types';
import StarIcon from './icons/StarIcon';
import { PageState } from '../App';
import CheckBadgeIcon from './icons/CheckBadgeIcon';

interface FreelancerCardProps {
  freelancer: Freelancer;
  onNavigate: (view: PageState) => void;
}

const FreelancerCard: React.FC<FreelancerCardProps> = ({ freelancer, onNavigate }) => {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col">
      <div className="flex items-start mb-4">
        <img 
          src={freelancer.avatarUrl} 
          alt={freelancer.name}
          className="w-20 h-20 rounded-full object-cover mr-5 border-4 border-slate-100 dark:border-slate-700" 
        />
        <div className="flex-grow">
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center">
            {freelancer.name}
            {/* FIX: Removed invalid 'title' prop from CheckBadgeIcon and wrapped it in a span with a title attribute for tooltip functionality. */}
            {freelancer.verificationStatus === 'approved' && <span title="الهوية موثقة"><CheckBadgeIcon className="w-5 h-5 text-blue-500 mr-1" /></span>}
            {/* FIX: Removed invalid 'title' prop from CheckBadgeIcon and wrapped it in a span with a title attribute for tooltip functionality. */}
            {freelancer.certifications && freelancer.certifications.length > 0 && <span title="يملك مهارات معتمدة"><CheckBadgeIcon className="w-5 h-5 text-amber-500 mr-1" /></span>}
          </h3>
          <p className="text-slate-500 dark:text-slate-400">{freelancer.title}</p>
          <div className="flex items-center mt-2">
            <StarIcon className="w-5 h-5 text-amber-400" />
            <span className="text-slate-700 dark:text-slate-300 font-semibold mr-1">{freelancer.rating.toFixed(1)}</span>
            <span className="text-slate-500 dark:text-slate-400 ml-2">({freelancer.reviewsCount} مراجعة)</span>
          </div>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {freelancer.skills.slice(0, 4).map(skill => (
            <span key={skill} className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium px-3 py-1 rounded-full">
              {skill}
            </span>
          ))}
        </div>
      </div>
      
      <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end items-center">
        <button 
          onClick={() => onNavigate({ page: 'freelancerProfile', params: { id: freelancer.id } })}
          className="bg-slate-800 dark:bg-slate-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-slate-900 dark:hover:bg-slate-500 transition-colors"
        >
          عرض الملف الشخصي
        </button>
      </div>
    </div>
  );
};

export default FreelancerCard;
