import React, { useState } from 'react';
import { User } from '../../types';
import AnimatedFeedback from '../shared/AnimatedFeedback';

interface WalletActionFormProps {
  actionType: 'deposit' | 'withdraw';
  user: User;
  onBack: () => void;
  onSubmitRequest: (data: { userId: number; amount: number; fullName: string; walletNumber: string; requestType: 'deposit' | 'withdraw' }) => string;
}

const WalletActionForm: React.FC<WalletActionFormProps> = ({ actionType, user, onBack, onSubmitRequest }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [transactionCode, setTransactionCode] = useState<string | null>(null);
  const [amount, setAmount] = useState('');
  const [fullName, setFullName] = useState('');
  const [walletNumber, setWalletNumber] = useState('');
  const [error, setError] = useState('');

  const isDeposit = actionType === 'deposit';
  const title = isDeposit ? 'شحن الرصيد' : 'سحب الرصيد';
  const instructions = isDeposit
    ? 'يرجى تحويل المبلغ المطلوب إلى رقم فودافون كاش التالي: 01012345678. ثم قم بملء النموذج أدناه لتأكيد عملية التحويل.'
    : 'سيتم تحويل المبلغ إلى رقم المحفظة المسجل أدناه. قد تستغرق العملية حتى 48 ساعة.';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !fullName || !walletNumber) {
      setError('يرجى ملء جميع الحقول.');
      return;
    }
    setError('');
    
    const code = onSubmitRequest({
      userId: user.id,
      amount: parseFloat(amount),
      fullName,
      walletNumber,
      requestType: actionType,
    });
    
    setTransactionCode(code);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <AnimatedFeedback
        title="طلبك قيد المراجعة"
        message={`شكرًا لك. لقد استلمنا طلب ${title} الخاص بك وسيقوم فريقنا بمراجعته في أقرب وقت ممكن. سيصلك إشعار عند اكتمال العملية.`}
        transactionCode={transactionCode}
      />
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 animate-fade-in">
       <button onClick={onBack} className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white mb-4 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 12h14" /></svg>
            العودة إلى المحفظة
        </button>
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{title}</h2>
      <p className="mt-2 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 pb-6 mb-6">
          {instructions}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-lg mx-auto">
        <div>
            <label htmlFor="amount" className="block font-semibold text-slate-700 dark:text-slate-200 mb-2 text-sm">المبلغ (بالجنيه)</label>
            <input type="number" id="amount" value={amount} onChange={e => setAmount(e.target.value)} className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 dark:text-slate-200 focus:border-amber-500" />
        </div>
        
        <div>
            <label htmlFor="fullName" className="block font-semibold text-slate-700 dark:text-slate-200 mb-2 text-sm">اسمك الكامل</label>
            <input type="text" id="fullName" value={fullName} onChange={e => setFullName(e.target.value)} className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 dark:text-slate-200 focus:border-amber-500" />
        </div>

        <div>
            <label htmlFor="walletNumber" className="block font-semibold text-slate-700 dark:text-slate-200 mb-2 text-sm">
                {isDeposit ? 'رقم المحفظة التي حولت منها' : 'رقم محفظتك (للاستلام)'}
            </label>
            <input type="text" id="walletNumber" value={walletNumber} onChange={e => setWalletNumber(e.target.value)} className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 dark:text-slate-200 focus:border-amber-500" />
        </div>
        
        {error && <p className="text-red-600 text-sm">{error}</p>}
        
        <div className="pt-4 text-right">
            <button type="submit" className="bg-amber-500 text-white font-bold py-2.5 px-8 rounded-lg shadow-md hover:bg-amber-600">
                إرسال الطلب
            </button>
        </div>
      </form>
    </div>
  );
};

export default WalletActionForm;
