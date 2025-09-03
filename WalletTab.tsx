import React from 'react';
import { User, CreditRequest } from '../../types';
import BanknotesIcon from '../icons/BanknotesIcon';
import LockClosedIcon from '../icons/LockClosedIcon';
import CreditCardIcon from '../icons/CreditCardIcon';
import ArrowLeftIcon from '../icons/ArrowLeftIcon';
import ClockIconAnimated from '../icons/ClockIconAnimated';

interface WalletTabProps {
    user: User;
    onSetView: (view: 'deposit' | 'withdraw') => void;
    pendingRequest?: CreditRequest | null;
}

const StatCard = ({ icon, title, value }: { icon: React.ReactNode, title: string, value: string }) => (
    <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 text-center">
      <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-500 rounded-full flex items-center justify-center mx-auto mb-3">
        {icon}
      </div>
      <p className="text-slate-500 dark:text-slate-400 font-semibold">{title}</p>
      <p className="text-slate-900 dark:text-white text-3xl font-extrabold">{value}</p>
    </div>
  );

const PendingRequestInfo: React.FC<{ request: CreditRequest }> = ({ request }) => (
    <div className="text-center p-8 bg-amber-50 dark:bg-amber-900/40 border-2 border-dashed border-amber-300 dark:border-amber-600/50 rounded-xl">
        <ClockIconAnimated className="w-16 h-16 text-amber-500 mx-auto" />
        <h3 className="text-xl font-bold text-amber-800 dark:text-amber-200 mt-4">لديك طلب قيد المراجعة</h3>
        <p className="text-amber-700 dark:text-amber-300 mt-1">لا يمكنك إجراء طلبات جديدة حتى تتم معالجة طلبك الحالي.</p>
        <div className="mt-4 p-3 bg-white dark:bg-slate-700 rounded-lg inline-block">
            <p className="text-sm text-slate-600 dark:text-slate-300">كود المعاملة: <span className="font-mono font-bold text-slate-800 dark:text-slate-100">{request.transactionCode}</span></p>
            <p className="text-sm text-slate-600 dark:text-slate-300">النوع: <span className="font-semibold">{request.requestType === 'deposit' ? 'إيداع' : 'سحب'}</span></p>
            <p className="text-sm text-slate-600 dark:text-slate-300">المبلغ: <span className="font-semibold">{request.amount.toFixed(2)} جنيه</span></p>
        </div>
    </div>
);


const WalletTab: React.FC<WalletTabProps> = ({ user, onSetView, pendingRequest }) => {
    const totalBalance = (user.walletBalance || 0) + (user.reservedBalance || 0);

    return (
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">المحفظة</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 pb-6 mb-6">هنا يمكنك شحن محفظة مُنجِز الخاصة بك ، سحب الأرباح ، والعثور على آخر المعاملات التي تم إجراؤها.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard icon={<BanknotesIcon className="w-7 h-7" />} title="الرصيد الكلي" value={`${totalBalance.toFixed(2)} جنيه`} />
                <StatCard icon={<CreditCardIcon className="w-7 h-7" />} title="الرصيد المتاح" value={`${user.walletBalance?.toFixed(2) || '0.00'} جنيه`} />
                <StatCard icon={<LockClosedIcon className="w-7 h-7" />} title="الرصيد المحجوز" value={`${user.reservedBalance?.toFixed(2) || '0.00'} جنيه`} />
            </div>
            
            {pendingRequest ? (
                <PendingRequestInfo request={pendingRequest} />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">شحن الرصيد</h3>
                        <p className="text-slate-600 dark:text-slate-300 my-2">اشحن رصيدك الأن.</p>
                        <button onClick={() => onSetView('deposit')} className="font-bold text-amber-600 dark:text-amber-500 hover:text-amber-700 dark:hover:text-amber-400 flex items-center group">
                            <span>اشحن الآن</span>
                            <ArrowLeftIcon className="w-4 h-4 mr-2 transform group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">سحب الرصيد</h3>
                        <p className="text-slate-600 dark:text-slate-300 my-2">قم بتحويل رصيدك إلى حسابك.</p>
                        <button onClick={() => onSetView('withdraw')} className="font-bold text-amber-600 dark:text-amber-500 hover:text-amber-700 dark:hover:text-amber-400 flex items-center group">
                            <span>اسحب الآن</span>
                            <ArrowLeftIcon className="w-4 h-4 mr-2 transform group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WalletTab;
