import React from 'react';
import { Service, Freelancer } from '../types';
import { PageState } from '../App';
import ServiceCard from './ServiceCard';
import MagnifyingGlassIcon from './icons/MagnifyingGlassIcon';
import TagIcon from './icons/TagIcon';
import CurrencyDollarIcon from './icons/CurrencyDollarIcon';

interface ServicesPageProps {
    services: Service[];
    freelancers: Freelancer[];
    onNavigate: (view: PageState) => void;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ services, freelancers, onNavigate }) => {
    // Only show approved services
    const approvedServices = services.filter(s => s.status === 'approved');

    return (
        <div className="bg-slate-50 dark:bg-slate-900">
            <div className="container mx-auto px-6 py-12">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">اكتشف خدمات احترافية لمشروعك</h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">تصفح آلاف الخدمات المصغرة الجاهزة للتنفيذ بأسعار محددة.</p>
                </div>

                {/* Search and Filters Bar */}
                <div className="mb-10 p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                        <div className="lg:col-span-2">
                            <label htmlFor="search-keyword" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">ابحث عن خدمة</label>
                            <div className="relative">
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                    <MagnifyingGlassIcon className="h-5 w-5 text-slate-400" />
                                </div>
                                <input 
                                    type="text" 
                                    id="search-keyword"
                                    placeholder="مثال: تصميم شعار" 
                                    className="w-full pl-3 pr-10 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
                                />
                            </div>
                        </div>
                        
                        <div>
                            <label htmlFor="search-category" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">التصنيف</label>
                             <div className="relative">
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                    <TagIcon className="h-5 w-5 text-slate-400" />
                                </div>
                                <select id="search-category" className="w-full pl-3 pr-10 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition appearance-none">
                                    <option>كل التصنيفات</option>
                                    <option>تصميم وجرافيك</option>
                                    <option>تطوير وبرمجة</option>
                                    <option>كتابة وترجمة</option>
                                </select>
                             </div>
                        </div>
                        
                        <div>
                            <button className="w-full bg-amber-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-amber-600 transition-colors shadow-md hover:shadow-lg h-[50px] flex items-center justify-center text-lg">
                                بحث
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {approvedServices.map(service => {
                        const freelancer = freelancers.find(f => f.id === service.freelancerId);
                        return <ServiceCard key={service.id} service={service} freelancer={freelancer} onNavigate={onNavigate} />;
                    })}
                </div>
            </div>
        </div>
    );
};

export default ServicesPage;