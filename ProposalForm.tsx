import React, { useState, useEffect } from 'react';
import ClockIcon from './icons/ClockIcon';
import XMarkIcon from './icons/XMarkIcon';
import CheckCircleIcon from './icons/CheckCircleIcon';
import BanknotesIcon from './icons/BanknotesIcon';
import { Proposal } from '../types';

interface ProposalFormProps {
    projectTitle: string;
    budgetRange: [number, number];
    isSubmitted: boolean;
    existingProposal?: Proposal;
    onSubmit: (formData: { bidAmount: string, duration: string, coverLetter: string }) => void;
    onCancel: () => void;
}

const ProposalForm: React.FC<ProposalFormProps> = ({ projectTitle, budgetRange, isSubmitted, existingProposal, onSubmit, onCancel }) => {
    const [bidAmount, setBidAmount] = useState(existingProposal?.bidAmount.toString() || '');
    const [duration, setDuration] = useState(existingProposal?.duration || '');
    const [coverLetter, setCoverLetter] = useState(existingProposal?.coverLetter || '');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const platformFeePercentage = 0.30; // 30%
    const bid = parseFloat(bidAmount) || 0;
    const platformFee = bid * platformFeePercentage;
    const amountReceived = bid - platformFee;
    const [minBudget, maxBudget] = budgetRange;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!bidAmount || !duration || !coverLetter) {
            setError('يرجى ملء جميع الحقول لتقديم العرض.');
            return;
        }
        if (bid > maxBudget) {
            setError(`قيمة عرضك (${bid} جنيه) تتجاوز الحد الأقصى لميزانية المشروع (${maxBudget} جنيه).`);
            return;
        }
        setError('');
        setIsSubmitting(true);
        setTimeout(() => {
          onSubmit({ bidAmount, duration, coverLetter });
          setIsSubmitting(false);
        }, 1000);
    };
    
    if (isSubmitted) {
        return (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg p-10 text-center animate-fade-in">
                <CheckCircleIcon className="w-20 h-20 text-green-500 mx-auto animate-pulse" />
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-5">تم إرسال عرضك بنجاح!</h2>
                <p className="text-slate-600 dark:text-slate-300 mt-2">سيقوم صاحب المشروع بمراجعته. بالتوفيق!</p>
            </div>
        )
    }

    return (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-2xl transform transition-all duration-300 ease-in-out animate-fade-in">
            <div className="p-8">
                <div className="relative text-center border-b border-slate-200 dark:border-slate-700 pb-4 mb-6">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{existingProposal ? 'تعديل العرض' : 'تقديم عرض'}</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 truncate" title={projectTitle}>
                        لـ: <span className="font-semibold text-slate-600 dark:text-slate-300">{projectTitle}</span>
                    </p>
                    <button 
                        onClick={onCancel} 
                        className="absolute top-0 right-0 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors p-2 rounded-full -m-2"
                        aria-label="Close"
                    >
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>
                
                {error && <div className="bg-red-100 dark:bg-red-900/40 border border-red-400 dark:border-red-600/50 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg relative mb-4 text-sm" role="alert">{error}</div>}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">1. ضع شروطك</h3>
                        <div className="p-6 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="bid-amount" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">قيمة عرضك</label>
                                    <div className="relative">
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                            <BanknotesIcon className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <input
                                            type="number"
                                            id="bid-amount"
                                            value={bidAmount}
                                            onChange={(e) => setBidAmount(e.target.value)}
                                            placeholder="2000"
                                            className="w-full bg-white dark:bg-slate-800 dark:text-slate-200 pl-12 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
                                        />
                                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500 dark:text-slate-400 text-sm">
                                            جنيه
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">ميزانية المشروع: {minBudget} - {maxBudget} جنيه</p>
                                </div>
                                <div>
                                    <label htmlFor="duration" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">مدة تسليم المشروع</label>
                                    <div className="relative">
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                            <ClockIcon className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <input
                                            type="number"
                                            id="duration"
                                            value={duration}
                                            onChange={(e) => setDuration(e.target.value)}
                                            placeholder="21"
                                            className="w-full bg-white dark:bg-slate-800 dark:text-slate-200 pl-12 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
                                        />
                                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500 dark:text-slate-400 text-sm">
                                            أيام
                                        </span>
                                    </div>
                                </div>
                            </div>
                             <div className="pt-4 mt-2 border-t border-slate-200 dark:border-slate-700 space-y-2 text-sm">
                                <div className="flex items-center justify-between">
                                    <p className="text-slate-500 dark:text-slate-400">رسوم منصة مُنجِز (-30%)</p>
                                    <p className="text-red-600 font-medium">- {platformFee.toFixed(2)} جنيه</p>
                                </div>
                                <div className="flex items-center justify-between font-bold text-base">
                                    <p className="text-slate-800 dark:text-slate-100">المبلغ الذي ستحصل عليه</p>
                                    <p className="text-green-600">{amountReceived.toFixed(2)} جنيه</p>
                                </div>
                            </div>
                        </div>
                    </div>
                     
                    <div>
                        <label htmlFor="cover-letter" className="block text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">2. أضف رسالة تعريفية</label>
                        <textarea
                            id="cover-letter"
                            rows={7}
                            value={coverLetter}
                            onChange={(e) => setCoverLetter(e.target.value)}
                            placeholder="لماذا أنت أفضل مستقل لهذا المشروع؟ صف خبراتك المتعلقة بمتطلبات المشروع وأرفق أمثلة من أعمالك إن أمكن. العروض التي تحتوي على رسالة جيدة لديها فرصة أكبر للقبول."
                            className="w-full p-4 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition bg-slate-50 dark:bg-slate-700 dark:text-slate-200"
                        ></textarea>
                    </div>

                    <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex justify-end">
                        <button type="submit" disabled={isSubmitting} className="w-full sm:w-auto bg-amber-500 text-white font-bold text-base py-3 px-10 rounded-lg hover:bg-amber-600 transition-colors shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 disabled:bg-slate-400 disabled:cursor-wait flex items-center justify-center">
                             {isSubmitting ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    جاري الإرسال...
                                </>
                            ) : (
                                'إرسال العرض'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProposalForm;
