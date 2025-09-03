import React, { useState } from 'react';
import XMarkIcon from '../icons/XMarkIcon';

interface DisputeModalProps {
    onClose: () => void;
    onSubmit: (reason: string) => void;
}

const DisputeModal: React.FC<DisputeModalProps> = ({ onClose, onSubmit }) => {
    const [reason, setReason] = useState('');

    const handleSubmit = () => {
        if (reason.trim()) {
            onSubmit(reason);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div 
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg p-8 animate-fade-in-down"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-start">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">رفع نزاع</h2>
                    <button onClick={onClose} className="text-slate-400 dark:text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-2 -m-2 rounded-full"><XMarkIcon className="w-6 h-6"/></button>
                </div>
                <p className="text-slate-600 dark:text-slate-300 mt-2">يرجى وصف المشكلة بوضوح. سيقوم فريقنا بمراجعة طلبك والمحادثات والملفات المتعلقة بالمشروع لاتخاذ قرار عادل.</p>
                
                <div className="mt-6">
                    <label htmlFor="dispute-reason" className="block font-semibold text-slate-700 dark:text-slate-200 mb-2">سبب النزاع</label>
                    <textarea
                        id="dispute-reason"
                        rows={6}
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="مثال: المستقل لم يسلم العمل المطلوب حسب المواصفات المتفق عليها..."
                        className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 dark:text-slate-200 focus:border-amber-500 focus:ring-amber-500 transition"
                    />
                </div>
                
                <div className="mt-6 flex justify-end gap-3">
                    <button 
                        onClick={onClose}
                        className="bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold py-2.5 px-6 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                    >
                        إلغاء
                    </button>
                    <button 
                        onClick={handleSubmit} 
                        disabled={!reason.trim()}
                        className="bg-red-600 text-white font-bold py-2.5 px-6 rounded-lg shadow-md hover:bg-red-700 transition-colors disabled:bg-red-300 disabled:cursor-not-allowed"
                    >
                        إرسال النزاع
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DisputeModal;