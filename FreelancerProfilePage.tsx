
import React from 'react';
import { Freelancer, Service } from '../types';
import StarIcon from './icons/StarIcon';
import MapPinIcon from './icons/MapPinIcon';
import BriefcaseIcon from './icons/BriefcaseIcon';
import { PageState } from '../App';
import CheckBadgeIcon from './icons/CheckBadgeIcon';
import ShieldCheckIcon from './icons/ShieldCheckIcon';

interface FreelancerProfilePageProps {
  freelancer: Freelancer;
  services: Service[];
  onNavigate: (view: PageState) => void;
  onStartConversation: (otherUserId: number) => void;
}

const FreelancerProfilePage: React.FC<FreelancerProfilePageProps> = ({ freelancer, services, onNavigate, onStartConversation }) => {
    if (!freelancer) {
        return <div className="text-center p-12 dark:text-slate-300">جاري تحميل ملف المستقل...</div>;
    }
  return (
    <div className="bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-6 py-12">
        <button 
          onClick={() => onNavigate({ page: 'freelancers' })}
          className="text-slate-600 dark:text-slate-400 hover:text-amber-500 mb-6 flex items-center group"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l-5-5-5 5m5-5v12" /></svg>
          العودة إلى قائمة المستقلين
        </button>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column (Sticky) */}
          <div className="lg:col-span-1 lg:sticky top-28 h-fit">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 text-center">
              <img 
                src={freelancer.avatarUrl} 
                alt={freelancer.name}
                className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-amber-200 dark:border-amber-500/50"
              />
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center justify-center">
                {freelancer.name}
                {/* FIX: Removed invalid 'title' prop from CheckBadgeIcon and wrapped it in a span with a title attribute for tooltip functionality. */}
                {freelancer.verificationStatus === 'approved' && <span title="الهوية موثقة"><CheckBadgeIcon className="w-7 h-7 text-blue-500 mr-2" /></span>}
              </h1>
              <p className="text-slate-600 dark:text-slate-300 text-lg mt-1">{freelancer.title}</p>
              <div className="flex items-center justify-center mt-3">
                <StarIcon className="w-6 h-6 text-amber-400" />
                <span className="text-slate-800 dark:text-slate-200 font-bold text-lg mr-1">{freelancer.rating?.toFixed(1) || '0.0'}</span>
                <span className="text-slate-500 dark:text-slate-400 ml-2">({freelancer.reviewsCount || 0} مراجعة)</span>
              </div>
              <div className="flex justify-center items-center text-slate-500 dark:text-slate-400 mt-4 space-x-4 space-x-reverse">
                <div className="flex items-center">
                    <MapPinIcon className="w-5 h-5 ml-1" />
                    <span>{freelancer.country}</span>
                </div>
              </div>
              <div className="mt-8 space-y-3">
                 <button onClick={() => onStartConversation(freelancer.id)} className="w-full bg-amber-500 text-white font-bold py-3 rounded-lg shadow-md hover:bg-amber-600 transition-transform hover:scale-105">
                    تواصل معي
                </button>
              </div>
            </div>
          </div>

          {/* Right Column (Scrollable) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 border-b dark:border-slate-700 pb-4 mb-4">نبذة عني</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{freelancer.bio}</p>
            </div>

            {freelancer.certifications && freelancer.certifications.length > 0 && (
                 <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 border-b dark:border-slate-700 pb-4 mb-4 flex items-center">
                        <ShieldCheckIcon className="w-7 h-7 text-amber-500 ml-3" />
                        المهارات المعتمدة
                    </h2>
                    <div className="space-y-4">
                        {freelancer.certifications.map(cert => (
                            <div key={cert.id} className="flex items-center bg-slate-50 dark:bg-slate-700/50 p-3 rounded-lg">
                                <img src={cert.badgeUrl} alt={`${cert.skillName} badge`} className="w-12 h-12 mr-4 object-contain"/>
                                <div>
                                    <p className="font-bold text-slate-800 dark:text-slate-100">{cert.skillName}</p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Provider: {cert.provider}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

             <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 border-b dark:border-slate-700 pb-4 mb-4">المهارات</h2>
              <div className="flex flex-wrap gap-3">
                {freelancer.skills?.map(skill => (
                    <span key={skill} className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold px-4 py-2 rounded-full">
                    {skill}
                    </span>
                ))}
              </div>
            </div>
            {services.length > 0 && (
                 <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 border-b dark:border-slate-700 pb-4 mb-4">الخدمات</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {services.filter(s => s.status === 'approved').map(service => (
                           <div key={service.id} className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden shadow-sm cursor-pointer bg-slate-50 dark:bg-slate-700/50" onClick={() => onNavigate({ page: 'serviceDetails', params: { id: service.id } })}>
                                <img src={service.images[0] || 'https://picsum.photos/seed/service/400/300'} alt={service.title} className="w-full h-40 object-cover" />
                                <div className="p-4">
                                    <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate hover:text-amber-600 dark:hover:text-amber-500">{service.title}</h3>
                                    <div className="mt-3 text-right">
                                        <span className="text-lg font-bold text-slate-900 dark:text-white">تبدأ من {service.packages[0]?.price || 0} جنيه</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 border-b dark:border-slate-700 pb-4 mb-4">معرض الأعمال</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {freelancer.portfolio?.map(item => (
                  <div key={item.id} className="group relative rounded-lg overflow-hidden">
                    <img src={item.images[0]} alt={item.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <h3 className="text-white font-bold text-lg">{item.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
             <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 border-b dark:border-slate-700 pb-4 mb-6">التقييمات ({freelancer.reviews?.length || 0})</h2>
                <div className="space-y-6">
                    {freelancer.reviews?.map(review => (
                        <div key={review.id} className="flex items-start">
                            <img src={review.clientAvatarUrl} alt={review.clientName} className="w-12 h-12 rounded-full object-cover mr-4"/>
                            <div>
                                <div className="flex items-center mb-1">
                                    <h4 className="font-bold text-slate-800 dark:text-slate-100">{review.clientName}</h4>
                                    <div className="flex items-center mr-3">
                                        <StarIcon className="w-4 h-4 text-amber-400 ml-1" />
                                        <span className="font-semibold text-sm dark:text-slate-200">{review.rating.toFixed(1)}</span>
                                    </div>
                                </div>
                                <p className="text-slate-600 dark:text-slate-300">{review.comment}</p>
                            </div>
                        </div>
                    ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FreelancerProfilePage;
