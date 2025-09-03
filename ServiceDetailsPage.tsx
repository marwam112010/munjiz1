import React, { useState } from 'react';
import { Service, Freelancer, User, ServicePackage, ServiceOrder } from '../types';
import { PageState } from '../App';
import StarIcon from './icons/StarIcon';
import CheckBadgeIcon from './icons/CheckBadgeIcon';
import RequestServiceModal from './RequestServiceModal';
import CheckCircleIcon from './icons/CheckCircleIcon';
import XCircleIcon from './icons/XCircleIcon';

interface ServiceDetailsPageProps {
    service: Service;
    freelancer: Freelancer;
    currentUser: User | null;
    onNavigate: (view: PageState) => void;
    onStartConversation: (otherUserId: number, contextMessage?: string) => void;
    onOrderService: (orderData: { serviceId: number; package: ServicePackage; details: string }) => Promise<{ success: boolean; message: string; newOrder?: ServiceOrder }>;
}

const FeedbackBanner: React.FC<{ type: 'success' | 'error'; message: string; onClose: () => void }> = ({ type, message, onClose }) => {
    const isSuccess = type === 'success';
    return (
        <div className={`fixed top-24 right-1/2 translate-x-1/2 z-[100] w-full max-w-md p-4 rounded-xl shadow-lg border animate-fade-in-down ${isSuccess ? 'bg-green-50 dark:bg-green-900/40 border-green-300 dark:border-green-600/50' : 'bg-red-50 dark:bg-red-900/40 border-red-300 dark:border-red-600/50'}`}>
            <div className="flex items-start">
                <div className={`flex-shrink-0 ${isSuccess ? 'text-green-500' : 'text-red-500'}`}>
                    {isSuccess ? <CheckCircleIcon className="w-6 h-6" /> : <XCircleIcon className="w-6 h-6" />}
                </div>
                <div className="mr-3 w-0 flex-1">
                    <p className={`text-sm font-semibold ${isSuccess ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'}`}>{message}</p>
                </div>
                <div className="ml-4 flex flex-shrink-0">
                    <button onClick={onClose} className={`inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 ${isSuccess ? 'text-green-500 hover:bg-green-100 dark:hover:bg-green-900/50 focus:ring-green-600 focus:ring-offset-green-50' : 'text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 focus:ring-red-600 focus:ring-offset-red-50'}`}>
                        <span className="sr-only">Dismiss</span>
                        <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" /></svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

const ServiceDetailsPage: React.FC<ServiceDetailsPageProps> = ({ service, freelancer, currentUser, onNavigate, onStartConversation, onOrderService }) => {
    const [currentImage, setCurrentImage] = useState(service.images[0] || '');
    const [selectedPackage, setSelectedPackage] = useState<ServicePackage>(service.packages[0]);
    const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
    const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);

    const handleContact = () => {
        if (!currentUser) {
            onNavigate({ page: 'auth' });
            return;
        }
        const contextMessage = `مرحباً، أتواصل معك بخصوص خدمتك: "${service.title}"`;
        onStartConversation(freelancer.id, contextMessage);
    };

    const handleOrderClick = (pkg: ServicePackage) => {
        if (!currentUser) {
            onNavigate({ page: 'auth' });
            return;
        }
        setSelectedPackage(pkg);
        setIsOrderModalOpen(true);
    };

    const handleOrderSubmit = async (details: string): Promise<{ success: boolean; message: string; }> => {
        const result = await onOrderService({
            serviceId: service.id,
            package: selectedPackage,
            details: details
        });
        
        setFeedback({ type: result.success ? 'success' : 'error', message: result.message });

        if (result.success && result.newOrder) {
            setTimeout(() => {
                setIsOrderModalOpen(false);
                setFeedback(null);
                onNavigate({ page: 'serviceWorkspace', params: { id: result.newOrder!.id } });
            }, 2000); // Wait 2s to show success message before navigating
        } else {
             setTimeout(() => {
                setFeedback(null);
            }, 5000); // Clear error message after 5s
        }
        return result;
    };

    return (
        <>
        {feedback && <FeedbackBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />}
        <div className="bg-slate-50 dark:bg-slate-900 py-12 text-slate-800 dark:text-slate-200">
            <div className="container mx-auto px-6">
                 {/* Breadcrumb/Back button */}
                <div className="mb-6">
                    <button onClick={() => onNavigate({ page: 'services' })} className="text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 font-semibold flex items-center group">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1 transform group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 12h14" /></svg>
                        العودة إلى الخدمات
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                             <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">{service.title}</h1>
                             {/* Gallery */}
                             <div>
                                <img src={currentImage} alt={service.title} className="w-full h-auto max-h-[450px] object-cover rounded-xl border border-slate-200 dark:border-slate-700" />
                                {service.images.length > 1 && (
                                    <div className="flex space-x-2 rtl:space-x-reverse mt-4">
                                        {service.images.map((img, i) => (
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
                            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 border-b dark:border-slate-700 pb-4">عن هذه الخدمة</h2>
                            <div className="prose max-w-none text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{service.details}</div>
                        </div>
                        
                        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                             <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 border-b dark:border-slate-700 pb-4">عن البائع</h2>
                             <div className="flex items-center">
                                <img src={freelancer.avatarUrl} alt={freelancer.name} className="w-16 h-16 rounded-full object-cover mr-4" />
                                <div>
                                    <p className="font-bold text-lg text-slate-800 dark:text-slate-100 flex items-center">{freelancer.name} {freelancer.verificationStatus === 'approved' && <CheckBadgeIcon className="w-5 h-5 text-blue-500 mr-1"/>}</p>
                                    <p className="text-slate-500 dark:text-slate-400">{freelancer.title}</p>
                                    <div className="flex items-center mt-1">
                                        <StarIcon className="w-4 h-4 text-amber-400" />
                                        <span className="text-slate-600 dark:text-slate-300 font-semibold text-sm mr-1">{freelancer.rating.toFixed(1)}</span>
                                        <span className="text-slate-500 dark:text-slate-400 text-xs ml-2">({freelancer.reviewsCount} مراجعة)</span>
                                    </div>
                                </div>
                             </div>
                             <div className="mt-4 pt-4 border-t dark:border-slate-700">
                                <button onClick={handleContact} className="w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 font-bold py-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors">
                                    تواصل مع البائع
                                </button>
                             </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className="lg:col-span-1 lg:sticky top-28 h-fit">
                        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                             <div className="flex border-b dark:border-slate-700">
                                {service.packages.map((pkg, i) => (
                                    <button 
                                        key={i} 
                                        onClick={() => setSelectedPackage(pkg)}
                                        className={`flex-1 text-center font-semibold py-3 border-b-2 transition-colors ${selectedPackage.name === pkg.name ? 'text-amber-600 border-amber-600 dark:text-amber-500 dark:border-amber-500' : 'text-slate-500 border-transparent hover:border-slate-300 dark:text-slate-400 dark:hover:border-slate-600'}`}>
                                        {pkg.name}
                                    </button>
                                ))}
                             </div>
                             <div className="p-6 animate-fade-in">
                                <div className="flex justify-between items-baseline mb-4">
                                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{selectedPackage.name}</h3>
                                    <p className="text-2xl font-extrabold text-amber-600 dark:text-amber-500">{selectedPackage.price} جنيه</p>
                                </div>
                                <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">{selectedPackage.details}</p>
                                <p className="font-semibold text-sm text-slate-700 dark:text-slate-200">مدة التسليم: {selectedPackage.deliveryTime} أيام</p>
                             </div>
                             <div className="p-6 pt-0">
                                <button onClick={() => handleOrderClick(selectedPackage)} className="w-full bg-amber-500 text-white font-bold py-3 rounded-lg shadow-md hover:bg-amber-600 transition-transform hover:scale-105">
                                    اطلب الخدمة الآن
                                </button>
                             </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
        {isOrderModalOpen && (
            <RequestServiceModal 
                service={service}
                selectedPackage={selectedPackage}
                onClose={() => setIsOrderModalOpen(false)}
                onSubmit={handleOrderSubmit}
            />
        )}
        </>
    );
};

export default ServiceDetailsPage;