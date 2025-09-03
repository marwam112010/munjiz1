import React, { useMemo } from 'react';
import { Freelancer, PortfolioItem } from '../types';
import { PageState } from '../App';
import PortfolioCard from './PortfolioCard';
import MagnifyingGlassIcon from './icons/MagnifyingGlassIcon';
import TagIcon from './icons/TagIcon';

interface PortfolioPageProps {
    freelancers: Freelancer[];
    onNavigate: (view: PageState) => void;
}

const PortfolioPage: React.FC<PortfolioPageProps> = ({ freelancers, onNavigate }) => {
    
    const allPortfolioItems = useMemo(() => {
        const items: { item: PortfolioItem, freelancer: Freelancer }[] = [];
        freelancers.forEach(freelancer => {
            freelancer.portfolio.forEach(item => {
                items.push({ item, freelancer });
            });
        });
        // Shuffle for variety on each load
        return items.sort(() => 0.5 - Math.random());
    }, [freelancers]);

    return (
        <div className="bg-slate-50 dark:bg-slate-900">
            <div className="container mx-auto px-6 py-12">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">استلهم من أعمال مجتمعنا الإبداعي</h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">تصفح معرض الأعمال واكتشف المواهب التي يمكنها تحقيق رؤيتك.</p>
                </div>

                {/* Search and Filters Bar */}
                <div className="mb-10 p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                        <div className="lg:col-span-2">
                            <label htmlFor="search-skill" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">ابحث بالمهارة أو العنوان</label>
                            <div className="relative">
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                    <MagnifyingGlassIcon className="h-5 w-5 text-slate-400" />
                                </div>
                                <input 
                                    type="text" 
                                    id="search-skill"
                                    placeholder="مثال: UI/UX, Branding" 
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
                            <button className="w-full bg-slate-800 dark:bg-slate-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-slate-900 dark:hover:bg-slate-500 transition-colors shadow-md hover:shadow-lg h-[50px] flex items-center justify-center text-lg">
                                بحث
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                   {allPortfolioItems.map(({ item, freelancer }) => (
                       <PortfolioCard key={`${freelancer.id}-${item.id}`} item={item} freelancer={freelancer} onNavigate={onNavigate} />
                   ))}
                </div>
            </div>
        </div>
    );
};

export default PortfolioPage;