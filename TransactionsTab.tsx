import React from 'react';
import ArrowDownOnSquareIcon from '../icons/ArrowDownOnSquareIcon';
import ArrowUpOnSquareIcon from '../icons/ArrowUpOnSquareIcon';
import ScaleIcon from '../icons/ScaleIcon';
import { Transaction } from '../../types';

interface TransactionsTabProps {
    transactions: Transaction[];
}

const StatCard = ({ icon, title, value, colorClass }: { icon: React.ReactNode, title: string, value: string, colorClass: string }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
    <div className="flex items-center space-x-4 rtl:space-x-reverse">
      <div className={`p-3 rounded-full flex-shrink-0 ${colorClass}`}>
        {icon}
      </div>
      <div>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold">{title}</p>
        <p className="text-slate-900 dark:text-white text-2xl font-extrabold">{value}</p>
      </div>
    </div>
  </div>
);


const TransactionsTab: React.FC<TransactionsTabProps> = ({ transactions }) => {
    const totalEarned = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
    const totalSpent = transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0);
    const netBalance = totalEarned + totalSpent;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">المعاملات</h2>
      
      {/* Top Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<ArrowDownOnSquareIcon className="w-7 h-7 text-green-600" />} title="إجمالي المكتسبة" value={`${totalEarned.toFixed(2)} جنيه`} colorClass="bg-green-100 dark:bg-green-900/30" />
        <StatCard icon={<ArrowUpOnSquareIcon className="w-7 h-7 text-red-600" />} title="إجمالي الصرف" value={`${Math.abs(totalSpent).toFixed(2)} جنيه`} colorClass="bg-red-100 dark:bg-red-900/30" />
        <StatCard icon={<ScaleIcon className="w-7 h-7 text-blue-600" />} title="صافي" value={`${netBalance.toFixed(2)} جنيه`} colorClass="bg-blue-100 dark:bg-blue-900/30" />
      </div>

      {/* Account Statement */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">كشف حساب</h3>
           <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                    <thead className="bg-slate-50 dark:bg-slate-700">
                        <tr>
                            <th className="px-6 py-3 text-right text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">التاريخ</th>
                            <th className="px-6 py-3 text-right text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">التفاصيل</th>
                            <th className="px-6 py-3 text-right text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">المبلغ</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
                        {transactions.length > 0 ? (
                            transactions.map(tx => (
                                <tr key={tx.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{tx.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300">{tx.description}</td>
                                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        {tx.amount > 0 ? `+${tx.amount.toFixed(2)}` : tx.amount.toFixed(2)} جنيه
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={3} className="text-center py-10 text-slate-500 dark:text-slate-400">
                                    لا توجد معاملات لعرضها.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            <div className="flex justify-between items-center mt-4">
                <button className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold py-2 px-4 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors disabled:opacity-50" disabled>
                    السابق
                </button>
                <button className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold py-2 px-4 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors disabled:opacity-50" disabled>
                    التالي
                </button>
            </div>
      </div>
    </div>
  );
};

export default TransactionsTab;
