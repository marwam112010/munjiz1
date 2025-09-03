import React, { useState } from 'react';
import { Service, ServicePackage } from '../types';
import XMarkIcon from './icons/XMarkIcon';

interface RequestServiceModalProps {
    service: Service;
    selectedPackage: ServicePackage;
    onClose: () => void;
    onSubmit: (details: string) => Promise<{ success: boolean; message: string }>;
}

const RequestServiceModal: React.FC<RequestServiceModalProps> = ({ service, selectedPackage, onClose, onSubmit }) => {
    const [details, setDetails] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const total = selectedPackage.price;

    const handleSubmit = async () => {
        setIsSubmitting(true);
        const result = await onSubmit(details);
        // Only set submitting to false if the submission failed, otherwise we'll navigate away
        if (!result.success) {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div 
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg animate-fade-in-down"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">طلب خدمة</h2>
                        <p className="text-slate-600 dark:text-slate-300 mt-1 truncate max-w-xs">{service.title}</p>
                    </div>
                    <button onClick={onClose} className="text-slate-400 dark:text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-2 -m-2 rounded-full"><XMarkIcon className="w-6 h-6"/></button>
                </div>
                
                <div className="p-6 space-y-6">
                    <div>
                        <label htmlFor="request-details" className="block font-semibold text-slate-700 dark:text-slate-200 mb-2">وصف متطلباتك</label>
                        <textarea
                            id="request-details"
                            rows={5}
                            value={details}
                            onChange={(e) => setDetails(e.target.value)}
                            placeholder="صف ما تحتاجه بالتفصيل، يمكنك إرفاق الملفات لاحقاً في مساحة العمل..."
                            className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 dark:text-slate-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition"
                        />
                    </div>
                    
                    <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-slate-800 dark:text-slate-100">ملخص الدفع</h4>
                        <div className="flex justify-between items-center text-sm">
                            <p className="text-slate-600 dark:text-slate-300">سعر الخدمة (<span className="font-medium text-amber-700 dark:text-amber-400">{selectedPackage.name}</span>)</p>
                            <p className="font-semibold text-slate-700 dark:text-slate-200">{selectedPackage.price.toFixed(2)} جنيه</p>
                        </div>
                        <div className="border-t border-slate-200 dark:border-slate-600 my-2"></div>
                        <div className="flex justify-between items-center font-bold">
                            <p className="text-slate-800 dark:text-slate-100">الإجمالي</p>
                            <p className="text-amber-600 dark:text-amber-500 text-lg">{total.toFixed(2)} جنيه</p>
                        </div>
                    </div>
                </div>
                
                <div className="px-6 pb-6 pt-4 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-3">
                     <button 
                        onClick={onClose}
                        disabled={isSubmitting}
                        className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 font-bold py-2.5 px-6 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors disabled:opacity-50"
                    >
                        إلغاء
                    </button>
                    <button 
                        onClick={handleSubmit} 
                        disabled={isSubmitting}
                        className="bg-amber-500 text-white font-bold py-2.5 px-6 rounded-lg shadow-md hover:bg-amber-600 transition-colors disabled:bg-amber-300 disabled:cursor-wait flex items-center justify-center min-w-[150px]"
                    >
                         {isSubmitting ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <span>جاري التأكيد...</span>
                            </>
                        ) : (
                            <span>تأكيد والدفع</span>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RequestServiceModal;
