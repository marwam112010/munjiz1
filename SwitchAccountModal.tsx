import React from 'react';
import XMarkIcon from '../icons/XMarkIcon';
import ExclamationTriangleIcon from '../icons/ExclamationTriangleIcon';

interface SwitchAccountModalProps {
    onClose: () => void;
    onConfirm: () => void;
}

const SwitchAccountModal: React.FC<SwitchAccountModalProps> = ({ onClose, onConfirm }) => {
    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div 
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg p-8 animate-fade-in-down text-center"
                onClick={e => e.stopPropagation()}
            >
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900/40 rounded-full flex items-center justify-center mx-auto">
                    <ExclamationTriangleIcon className="w-10 h-10 text-red-600 dark:text-red-400"/>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-5">هل أنت متأكد؟</h2>
                <p className="text-slate-600 dark:text-slate-300 mt-2">
                    أنت على وشك تحويل حسابك إلى حساب مستقل. هذا الإجراء <strong className="text-red-700 dark:text-red-400">نهائي ولا يمكن التراجع عنه</strong>. ستتمكن من تقديم الخدمات وتلقي المدفوعات كمستقل.
                </p>
                
                <div className="mt-8 flex justify-center gap-4">
                    <button 
                        onClick={onClose}
                        className="bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold py-2.5 px-8 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                    >
                        إلغاء
                    </button>
                    <button 
                        onClick={onConfirm} 
                        className="bg-red-600 text-white font-bold py-2.5 px-8 rounded-lg shadow-md hover:bg-red-700 transition-colors"
                    >
                        تأكيد التحويل
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SwitchAccountModal;
