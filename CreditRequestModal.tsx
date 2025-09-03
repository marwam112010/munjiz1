import React, { useState } from 'react';
import XMarkIcon from '../icons/XMarkIcon';

interface CreditRequestModalProps {
    onClose: () => void;
    onSubmit: (data: { amount: number; fullName: string; walletNumber: string }) => void;
}

const CreditRequestModal: React.FC<CreditRequestModalProps> = ({ onClose, onSubmit }) => {
    const [amount, setAmount] = useState('');
    const [fullName, setFullName] = useState('');
    const [walletNumber, setWalletNumber] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = () => {
        if (!amount || !fullName || !walletNumber) {
            setError('يرجى ملء جميع الحقول.');
            return;
        }
        setError('');
        onSubmit({
            amount: parseFloat(amount),
            fullName,
            walletNumber
        });
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div 
                className="bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-fade-in-down"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 border-b border-slate-200 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-slate-900">طلب شحن رصيد</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2 -m-2 rounded-full"><XMarkIcon className="w-6 h-6"/></button>
                </div>
                
                <div className="p-6 space-y-4">
                    <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200">
                        يرجى تحويل المبلغ المطلوب إلى رقم المحفظة التالي: <strong className="text-slate-800">01012345678</strong>. ثم قم بملء النموذج أدناه لتأكيد عملية التحويل.
                    </p>
                    
                    <div>
                        <label htmlFor="amount" className="block font-semibold text-slate-700 mb-2 text-sm">المبلغ المحول (بالجنيه)</label>
                        <input type="number" id="amount" value={amount} onChange={e => setAmount(e.target.value)} className="w-full p-3 border border-slate-300 rounded-lg bg-slate-50 focus:border-amber-500" />
                    </div>
                    
                     <div>
                        <label htmlFor="fullName" className="block font-semibold text-slate-700 mb-2 text-sm">اسمك الكامل</label>
                        <input type="text" id="fullName" value={fullName} onChange={e => setFullName(e.target.value)} className="w-full p-3 border border-slate-300 rounded-lg bg-slate-50 focus:border-amber-500" />
                    </div>

                    <div>
                        <label htmlFor="walletNumber" className="block font-semibold text-slate-700 mb-2 text-sm">رقم المحفظة التي حولت منها</label>
                        <input type="text" id="walletNumber" value={walletNumber} onChange={e => setWalletNumber(e.target.value)} className="w-full p-3 border border-slate-300 rounded-lg bg-slate-50 focus:border-amber-500" />
                    </div>
                    
                    {error && <p className="text-red-600 text-sm">{error}</p>}
                </div>
                
                <div className="px-6 pb-6 pt-4 bg-slate-50/50 border-t border-slate-200 flex justify-end gap-3">
                     <button onClick={onClose} className="bg-white border border-slate-300 text-slate-800 font-bold py-2.5 px-6 rounded-lg hover:bg-slate-100">إلغاء</button>
                    <button onClick={handleSubmit} className="bg-amber-500 text-white font-bold py-2.5 px-6 rounded-lg shadow-md hover:bg-amber-600">إرسال الطلب</button>
                </div>
            </div>
        </div>
    );
};

export default CreditRequestModal;
