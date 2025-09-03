import React from 'react';
import NoSymbolIcon from './icons/NoSymbolIcon';

interface BannedUserPageProps {
    onContactSupport: () => void;
}

const BannedUserPage: React.FC<BannedUserPageProps> = ({ onContactSupport }) => {
    return (
        <div className="bg-slate-100 dark:bg-slate-900 flex items-center justify-center min-h-[calc(100vh-80px)] text-center px-4">
            <div className="bg-white dark:bg-slate-800 p-12 rounded-2xl shadow-2xl max-w-lg border border-slate-200 dark:border-slate-700">
                <div className="w-20 h-20 bg-red-100 dark:bg-red-900/40 rounded-full flex items-center justify-center mx-auto mb-6">
                    <NoSymbolIcon className="w-12 h-12 text-red-600 dark:text-red-400" />
                </div>
                <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">تم حظر حسابك</h1>
                <p className="mt-4 text-slate-600 dark:text-slate-300">
                    تم حظر هذا الحساب بسبب انتهاك شروط الخدمة الخاصة بنا. لم يعد بإمكانك الوصول إلى المنصة.
                </p>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                    إذا كنت تعتقد أن هذا خطأ، يرجى التواصل مع فريق الدعم لدينا.
                </p>
                <button
                    onClick={onContactSupport}
                    className="mt-8 bg-slate-800 dark:bg-slate-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-slate-900 dark:hover:bg-slate-500 transition-transform hover:scale-105"
                >
                    تواصل مع الدعم
                </button>
            </div>
        </div>
    );
};

export default BannedUserPage;
