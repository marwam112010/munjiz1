import React, { useState, useMemo } from 'react';
import { Freelancer, Project, Proposal, Milestone, Transaction } from '../../types';
import BanknotesIcon from '../icons/BanknotesIcon';
import LockClosedIcon from '../icons/LockClosedIcon';
import ArrowUpTrayIcon from '../icons/ArrowUpTrayIcon';
import StarIcon from '../icons/StarIcon';
import { PageState } from '../../App';

interface DashboardTabProps {
  user: Freelancer;
  projects: Project[];
  proposals: Proposal[];
  milestones: Milestone[];
  transactions: Transaction[];
  onNavigate: (page: PageState) => void;
}

const StatCard = ({ icon, title, value }: { icon: React.ReactNode, title: string, value: string }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 flex items-center space-x-4 rtl:space-x-reverse">
    <div className="bg-amber-100 dark:bg-amber-900/50 p-3 rounded-full flex-shrink-0">
      {icon}
    </div>
    <div>
      <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold">{title}</p>
      <p className="text-slate-900 dark:text-white text-2xl font-extrabold">{value}</p>
    </div>
  </div>
);

const ProgressBar: React.FC<{ percentage: number; label: string; count: number }> = ({ percentage, label, count }) => (
    <div className="flex items-center space-x-2 rtl:space-x-reverse">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300 w-16">{label}</p>
        <div className="flex-grow bg-slate-200 dark:bg-slate-600 rounded-full h-2">
            <div className="bg-amber-400 h-2 rounded-full" style={{ width: `${percentage}%` }}></div>
        </div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 w-8 text-left">({count})</p>
    </div>
);

const ProposalStatusBadge: React.FC<{status: Proposal['status']}> = ({ status }) => {
    const styles = {
        pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
        accepted: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        rejected: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
    };
    const text = {
        pending: 'قيد الانتظار',
        accepted: 'مقبول',
        rejected: 'مرفوض',
    };
    return <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${styles[status]}`}>{text[status]}</span>
};

const DashboardTab: React.FC<DashboardTabProps> = ({ user, projects, proposals, milestones, transactions, onNavigate }) => {
  const [activeRatingTab, setActiveRatingTab] = useState<'freelancer' | 'client'>('freelancer');

  const ratingCounts: { [key: number]: number } = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  (user.reviews || []).forEach(review => {
      const rating = Math.round(review.rating);
      if (rating >= 1 && rating <= 5) {
          ratingCounts[rating]++;
      }
  });

  const totalReviews = user.reviewsCount || 0;
  const userProposals = proposals.filter(p => p.freelancerId === user.id).slice(0, 5);

  const ratingData = [
    { label: "5 نجوم", count: ratingCounts[5] },
    { label: "4 نجوم", count: ratingCounts[4] },
    { label: "3 نجوم", count: ratingCounts[3] },
    { label: "2 نجوم", count: ratingCounts[2] },
    { label: "1 نجمة", count: ratingCounts[1] },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">لوحة القيادة</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<BanknotesIcon className="w-7 h-7 text-amber-600" />} title="الرصيد المتاح" value={`${user.walletBalance?.toFixed(2) || '0.00'} جنيه`} />
        <StatCard icon={<LockClosedIcon className="w-7 h-7 text-amber-600" />} title="الرصيد المحجوز" value={`${user.reservedBalance?.toFixed(2) || '0.00'} جنيه`} />
        <StatCard icon={<ArrowUpTrayIcon className="w-7 h-7 text-amber-600" />} title="الرصيد الذي تم سحبه" value="0.00 جنيه" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
           <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">عروضي الأخيرة</h3>
           <div className="space-y-3">
             {userProposals.length > 0 ? userProposals.map(proposal => {
                 const project = projects.find(p => p.id === proposal.projectId);
                 if (!project) return null;
                 return (
                     <div key={proposal.id} onClick={() => onNavigate({ page: 'projectDetails', params: { id: project.id }})} className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700">
                         <div className="flex justify-between items-center">
                            <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">{project.title}</p>
                            <ProposalStatusBadge status={proposal.status} />
                         </div>
                         <div className="flex justify-between items-center mt-1 text-xs text-slate-500 dark:text-slate-400">
                             <span>قيمة العرض: <span className="font-bold text-slate-700 dark:text-slate-300">{proposal.bidAmount} جنيه</span></span>
                             <span>المدة: <span className="font-bold text-slate-700 dark:text-slate-300">{proposal.duration}</span></span>
                         </div>
                     </div>
                 );
             }) : <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-8">لم تقم بتقديم أي عروض بعد.</p>}
           </div>
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">تقييم</h3>
            <div className="bg-slate-100 dark:bg-slate-700 p-1 rounded-lg flex text-sm">
              <button onClick={() => setActiveRatingTab('freelancer')} className={`px-3 py-1 rounded-md font-semibold transition-colors ${activeRatingTab === 'freelancer' ? 'bg-white dark:bg-slate-800 shadow-sm text-amber-600' : 'text-slate-500 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>مقدم خدمات</button>
              <button onClick={() => setActiveRatingTab('client')} className={`px-3 py-1 rounded-md font-semibold transition-colors ${activeRatingTab === 'client' ? 'bg-white dark:bg-slate-800 shadow-sm text-amber-600' : 'text-slate-500 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>عميل</button>
            </div>
          </div>

          <div className="space-y-3 mt-5">
            {ratingData.map(item => (
              <ProgressBar 
                key={item.label} 
                label={item.label} 
                count={item.count}
                percentage={totalReviews > 0 ? (item.count / totalReviews) * 100 : 0} 
              />
            ))}
          </div>
          
          <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <div className="flex items-center">
              <StarIcon className="w-6 h-6 text-amber-400" />
              <p className="text-2xl font-bold text-slate-900 dark:text-white mr-2">{user.rating.toFixed(1)}</p>
            </div>
            <p className="font-semibold text-slate-600 dark:text-slate-300">{totalReviews} تقييم</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardTab;
