import React, { useState } from 'react';
import XMarkIcon from '../icons/XMarkIcon';
import StarIcon from '../icons/StarIcon';

interface ReviewModalProps {
    freelancerName: string;
    onClose: () => void;
    onSubmit: (rating: number, comment: string) => void;
}

const ReviewModal: React.FC<ReviewModalProps> = ({ freelancerName, onClose, onSubmit }) => {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState('');

    const handleSubmit = () => {
        if (rating > 0) {
            onSubmit(rating, comment);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div 
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg p-8 animate-fade-in-down"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">تقييم تجربتك</h2>
                        <p className="text-slate-600 dark:text-slate-300 mt-1">كيف كانت تجربتك مع <span className="font-semibold">{freelancerName}</span>؟</p>
                    </div>
                    <button onClick={onClose} className="text-slate-400 dark:text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-2 -m-2 rounded-full"><XMarkIcon className="w-6 h-6"/></button>
                </div>

                <div className="my-6 text-center">
                    <p className="font-semibold text-slate-700 dark:text-slate-200 mb-3">تقييمك العام</p>
                    <div className="flex justify-center items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <StarIcon
                                key={star}
                                className={`w-10 h-10 cursor-pointer transition-colors ${
                                    (hoverRating || rating) >= star ? 'text-amber-400' : 'text-slate-300 dark:text-slate-600'
                                }`}
                                onClick={() => setRating(star)}
                                onMouseEnter={() => setHoverRating(star)}
                                onMouseLeave={() => setHoverRating(0)}
                            />
                        ))}
                    </div>
                </div>

                <div>
                    <label htmlFor="review-comment" className="block font-semibold text-slate-700 dark:text-slate-200 mb-2">اترك مراجعة (اختياري)</label>
                    <textarea
                        id="review-comment"
                        rows={5}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="صف تجربتك بالتفصيل..."
                        className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 dark:text-slate-200 focus:border-amber-500 focus:ring-amber-500 transition"
                    />
                </div>
                
                <div className="mt-6 text-right">
                    <button 
                        onClick={handleSubmit} 
                        disabled={rating === 0}
                        className="bg-amber-500 text-white font-bold py-2.5 px-8 rounded-lg shadow-md hover:bg-amber-600 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed"
                    >
                        إرسال التقييم
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ReviewModal;