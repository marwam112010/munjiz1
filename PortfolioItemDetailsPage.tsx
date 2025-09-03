import React, { useState } from 'react';
import { PortfolioItem, Freelancer } from '../types';
import { PageState } from '../App';
import CheckBadgeIcon from './icons/CheckBadgeIcon';
import StarIcon from './icons/StarIcon';

interface PortfolioItemDetailsPageProps {
    item: PortfolioItem;
    freelancer: Freelancer;
    onNavigate: (view: PageState) => void;
    onStartConversation: (otherUserId: number, contextMessage?: string) => void;
}

const PortfolioItemDetailsPage: React.FC<PortfolioItemDetailsPageProps> = ({ item, freelancer, onNavigate, onStartConversation }) => {
    const [currentImage, setCurrentImage] = useState(item.images[0] || '');

    const handleContact = () => {
        const contextMessage = `مرحباً، أتواصل معك بخصوص عملك في معرض الأعمال: "${item.title}"`;
        onStartConversation(freelancer.id, contextMessage);
    };

    return (
        <div className="bg-slate-50 dark:bg-slate-900 py-12">
            <div className="container mx-auto px-6">
                 <div className="mb-6">
                    <button onClick={() => onNavigate({ page: 'portfolio' })} className="text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 font-semibold flex items-center group">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1 transform group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 12h14" /></svg>
                        العودة إلى معرض الأعمال
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content (Images, Details) */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                             <div>
                                <img src={currentImage} alt={item.title} className="w-full h-auto max-h-[500px] object-cover rounded-xl border border-slate-200 dark:border-slate-700" />
                                {item.images.length > 1 && (
                                    <div className="flex space-x-2 rtl:space-x-reverse mt-4">
                                        {item.images.map((img, i) => (
                                            <img 
                                                key={i} 
                                                src={img} 
                                                alt={`Thumbnail ${i+1}`}
                                                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${currentImage === img ? 'border-amber-500' : 'border-transparent hover:border-slate-300 dark:hover:border-slate-600'}`}
                                                onClick={() => setCurrentImage(img)}
                                            />
                                        ))}
                                    </div>
                                )}
                             </div>
                        </div>
                        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">{item.title}</h1>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {item.skills.map(skill => (
                                    <span key={skill} className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold px-4 py-2 rounded-full text-sm">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 border-t dark:border-slate-700 pt-6">وصف العمل</h2>
                            <div className="prose max-w-none text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{item.description}</div>
                        </div>
                    </div>

                    {/* Sidebar (Freelancer Info) */}
                    <aside className="lg:col-span-1 lg:sticky top-28 h-fit">
                        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 text-center">
                            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">مقدم العمل</h3>
                            <img 
                                src={freelancer.avatarUrl} 
                                alt={freelancer.name}
                                className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-amber-200 dark:border-amber-500/50"
                            />
                            <p className="font-bold text-lg text-slate-800 dark:text-slate-100 flex items-center justify-center">{freelancer.name} {freelancer.verificationStatus === 'approved' && <CheckBadgeIcon className="w-5 h-5 text-blue-500 mr-1"/>}</p>
                            <p className="text-slate-500 dark:text-slate-400">{freelancer.title}</p>
                            <div className="flex items-center justify-center mt-2">
                                <StarIcon className="w-4 h-4 text-amber-400" />
                                <span className="text-slate-600 dark:text-slate-300 font-semibold text-sm mr-1">{freelancer.rating.toFixed(1)}</span>
                                <span className="text-slate-500 dark:text-slate-400 text-xs ml-2">({freelancer.reviewsCount} مراجعة)</span>
                            </div>
                            <div className="mt-6 space-y-3">
                                <button onClick={() => onNavigate({ page: 'freelancerProfile', params: { id: freelancer.id } })} className="w-full bg-slate-800 text-white font-bold py-3 rounded-lg hover:bg-slate-900 dark:bg-slate-600 dark:hover:bg-slate-500 transition-colors">
                                    عرض الملف الشخصي
                                </button>
                                <button onClick={handleContact} className="w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 font-bold py-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors">
                                    تواصل معي
                                </button>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default PortfolioItemDetailsPage;
