import React, { useState } from 'react';
import { User } from '../types';
import LifebuoyIcon from './icons/LifebuoyIcon';
import CheckCircleIcon from './icons/CheckCircleIcon';

interface ContactSupportPageProps {
    currentUser: User | null;
    onSubmit: (details: string) => void;
}

const ContactSupportPage: React.FC<ContactSupportPageProps> = ({ currentUser, onSubmit }) => {
    const [details, setDetails] = useState('');
    const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (details.trim()) {
            onSubmit(details);
            setDetails('');
            setFeedbackMessage('تم إرسال رسالتك بنجاح. سيقوم فريق الدعم بالرد عليك في أقرب وقت ممكن.');
            setTimeout(() => setFeedbackMessage(null), 4000);
        }
    };

    return (
        <div className="bg-slate-50 dark:bg-slate-900 py-16">
            <div className="container mx-auto px-6 max-w-3xl">
                <div className="text-center mb-12">
                    <LifebuoyIcon className="w-16 h-16 text-amber-500 mx-auto mb-4" />
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">تواصل مع الدعم الفني</h1>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
                        هل لديك سؤال أو تواجه مشكلة؟ فريقنا مستعد لمساعدتك.
                    </p>
                </div>

                <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <form onSubmit={handleSubmit}>
                        <div className="space-y-6">
                             <div>
                                <label htmlFor="userName" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">اسمك</label>
                                <input
                                    type="text"
                                    id="userName"
                                    value={currentUser?.name || 'زائر'}
                                    disabled
                                    className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-lg py-3 px-4 text-slate-500 dark:text-slate-400"
                                />
                            </div>
                             <div>
                                <label htmlFor="details" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">كيف يمكننا مساعدتك؟</label>
                                <textarea
                                    id="details"
                                    value={details}
                                    onChange={(e) => setDetails(e.target.value)}
                                    rows={8}
                                    placeholder="يرجى وصف مشكلتك بالتفصيل..."
                                    className="w-full bg-slate-50 dark:bg-slate-700/50 border-2 border-slate-200 dark:border-slate-600 rounded-lg py-3 px-4 text-slate-800 dark:text-slate-200 transition focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500"
                                ></textarea>
                            </div>
                        </div>
                         <div className="text-right mt-6">
                            <button type="submit" disabled={!details.trim()} className="bg-amber-500 text-white font-bold py-3 px-10 rounded-lg shadow-md hover:bg-amber-600 disabled:bg-slate-400">
                                إرسال الرسالة
                            </button>
                        </div>
                    </form>
                </div>

                {feedbackMessage && (
                    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg flex items-center animate-fade-in-up">
                        <CheckCircleIcon className="w-5 h-5 text-green-400 ml-2" />
                        {feedbackMessage}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ContactSupportPage;