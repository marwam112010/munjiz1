import React, { useState } from 'react';
import { User } from '../types';
import LightBulbIcon from './icons/LightBulbIcon';
import ExclamationTriangleIcon from './icons/ExclamationTriangleIcon';
import CheckCircleIcon from './icons/CheckCircleIcon';

interface SuggestionsPageProps {
    currentUser: User | null;
    onSuggestionSubmit: (suggestion: string) => void;
    onIssueReportSubmit: (issue: string) => void;
}

const SuggestionsPage: React.FC<SuggestionsPageProps> = ({ currentUser, onSuggestionSubmit, onIssueReportSubmit }) => {
    const [suggestion, setSuggestion] = useState('');
    const [issue, setIssue] = useState('');
    const [activeForm, setActiveForm] = useState<'suggestion' | 'issue'>('suggestion');
    const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

    const handleSuggestionSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (suggestion.trim()) {
            onSuggestionSubmit(suggestion);
            setSuggestion('');
            setFeedbackMessage('شكراً لك! تم إرسال اقتراحك بنجاح.');
            setTimeout(() => setFeedbackMessage(null), 3000);
        }
    };

    const handleIssueSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (issue.trim()) {
            onIssueReportSubmit(issue);
            setIssue('');
            setFeedbackMessage('شكراً لك! تم إرسال بلاغك وسيقوم فريقنا بمراجعته.');
            setTimeout(() => setFeedbackMessage(null), 3000);
        }
    };

    return (
        <div className="bg-slate-50 dark:bg-slate-900 py-16">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">ملاحظاتك تهمنا</h1>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                        ساعدنا في تطوير منصة مُنجِز من خلال مشاركة اقتراحاتك أو الإبلاغ عن أي مشاكل تواجهك.
                    </p>
                </div>

                <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <div className="bg-slate-100 dark:bg-slate-900/50 p-1.5 rounded-xl flex mb-8">
                        <button onClick={() => setActiveForm('suggestion')} className={`w-1/2 p-2.5 rounded-lg text-center font-semibold transition-all duration-300 flex items-center justify-center ${activeForm === 'suggestion' ? 'bg-white dark:bg-slate-800 shadow-sm text-amber-600 dark:text-amber-500' : 'text-slate-500 dark:text-slate-300'}`}>
                            <LightBulbIcon className="w-5 h-5 ml-2" />
                            اقترح ميزة جديدة
                        </button>
                        <button onClick={() => setActiveForm('issue')} className={`w-1/2 p-2.5 rounded-lg text-center font-semibold transition-all duration-300 flex items-center justify-center ${activeForm === 'issue' ? 'bg-white dark:bg-slate-800 shadow-sm text-amber-600 dark:text-amber-500' : 'text-slate-500 dark:text-slate-300'}`}>
                            <ExclamationTriangleIcon className="w-5 h-5 ml-2" />
                            الإبلاغ عن مشكلة
                        </button>
                    </div>

                    {activeForm === 'suggestion' ? (
                        <form onSubmit={handleSuggestionSubmit} className="animate-fade-in">
                            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">اقتراح ميزة جديدة</h2>
                            <textarea
                                value={suggestion}
                                onChange={(e) => setSuggestion(e.target.value)}
                                rows={6}
                                placeholder="صف فكرتك أو الميزة التي تود رؤيتها في المنصة..."
                                className="w-full bg-slate-50 dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-lg py-3 px-4 text-slate-800 dark:text-slate-200 transition focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500"
                            ></textarea>
                            <div className="text-right mt-4">
                                <button type="submit" disabled={!suggestion.trim()} className="bg-amber-500 text-white font-bold py-2.5 px-8 rounded-lg shadow-md hover:bg-amber-600 disabled:bg-slate-400">
                                    إرسال الاقتراح
                                </button>
                            </div>
                        </form>
                    ) : (
                        <form onSubmit={handleIssueSubmit} className="animate-fade-in">
                            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">الإبلاغ عن مشكلة</h2>
                            <textarea
                                value={issue}
                                onChange={(e) => setIssue(e.target.value)}
                                rows={6}
                                placeholder="صف المشكلة التي واجهتها بالتفصيل. يمكنك ذكر الصفحة التي كنت بها والخطوات التي قمت بها..."
                                className="w-full bg-slate-50 dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-lg py-3 px-4 text-slate-800 dark:text-slate-200 transition focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500"
                            ></textarea>
                            <div className="text-right mt-4">
                                <button type="submit" disabled={!issue.trim()} className="bg-amber-500 text-white font-bold py-2.5 px-8 rounded-lg shadow-md hover:bg-amber-600 disabled:bg-slate-400">
                                    إرسال البلاغ
                                </button>
                            </div>
                        </form>
                    )}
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

export default SuggestionsPage;