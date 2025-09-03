import React from 'react';
import { Project, Proposal, Freelancer } from '../types';
import { PageState } from '../App';
import StarIcon from './icons/StarIcon';
import CheckBadgeIcon from './icons/CheckBadgeIcon';
import EnvelopeIcon from './icons/EnvelopeIcon';

interface ProposalListProps {
  project: Project;
  onUpdateProposalStatus: (proposalId: number, projectId: number, status: 'accepted' | 'rejected') => void;
  onNavigate: (view: PageState) => void;
  onStartConversation: (otherUserId: number) => void;
  freelancers: Freelancer[];
  isOwner: boolean;
}

const ProposalList: React.FC<ProposalListProps> = ({ project, onUpdateProposalStatus, onNavigate, onStartConversation, freelancers, isOwner }) => {
  const { proposals } = project;
  
  if (proposals.length === 0) {
    return (
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">العروض المقدمة</h2>
        <div className="bg-slate-100 dark:bg-slate-700/50 p-6 rounded-lg text-center">
            <p className="text-slate-600 dark:text-slate-300">لم يتم تقديم أي عروض لهذا المشروع بعد.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">العروض المقدمة ({proposals.length})</h2>
      <div className="space-y-6">
        {proposals.map(proposal => {
          const freelancer = freelancers.find(f => f.id === proposal.freelancerId);
          if (!freelancer) return null;

          const StatusBadge: React.FC<{status: Proposal['status']}> = ({ status }) => {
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
              return <span className={`absolute top-4 left-4 px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${styles[status]}`}>{text[status]}</span>
          };

          return (
            <div key={proposal.id} className="bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-700 rounded-xl p-6 relative transition-shadow hover:shadow-md">
                <StatusBadge status={proposal.status} />
                <div className="flex items-start">
                    <img 
                        src={freelancer.avatarUrl} 
                        alt={freelancer.name} 
                        className="w-16 h-16 rounded-full object-cover mr-4 cursor-pointer"
                        onClick={() => onNavigate({ page: 'freelancerProfile', params: { id: freelancer.id } })}
                    />
                    <div>
                        <div 
                          className="flex items-center text-lg font-bold text-slate-800 dark:text-slate-100 hover:text-amber-600 dark:hover:text-amber-500 cursor-pointer"
                          onClick={() => onNavigate({ page: 'freelancerProfile', params: { id: freelancer.id } })}
                        >
                          <h4>{freelancer.name}</h4>
                          {freelancer.verificationStatus === 'approved' && <CheckBadgeIcon className="w-5 h-5 text-blue-500 mr-1" />}
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{freelancer.title}</p>
                        <div className="flex items-center mt-1">
                            <StarIcon className="w-4 h-4 text-amber-400" />
                            <span className="text-slate-600 dark:text-slate-300 font-semibold text-sm mr-1">{freelancer.rating.toFixed(1)}</span>
                            <span className="text-slate-500 dark:text-slate-400 text-xs ml-2">({freelancer.reviewsCount} مراجعة)</span>
                        </div>
                    </div>
                </div>
                <div className="my-4 grid grid-cols-2 gap-4 text-center">
                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">المبلغ</p>
                        <p className="font-bold text-lg text-slate-800 dark:text-slate-100">{proposal.bidAmount} جنيه</p>
                    </div>
                     <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">المدة</p>
                        <p className="font-bold text-lg text-slate-800 dark:text-slate-100">{proposal.duration}</p>
                    </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 p-4 rounded-md border border-slate-200 dark:border-slate-600">"{proposal.coverLetter}"</p>
                
                {isOwner && project.status === 'open' && (
                    <div className="mt-5 flex gap-3">
                        <button 
                            onClick={() => onUpdateProposalStatus(proposal.id, project.id, 'accepted')}
                            className="flex-1 bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                        >
                            قبول العرض
                        </button>
                         <button 
                            onClick={() => onStartConversation(freelancer.id)}
                            className="flex-1 bg-white dark:bg-slate-600 border border-slate-300 dark:border-slate-500 text-slate-700 dark:text-slate-200 font-bold py-2 px-4 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-500 transition-colors flex items-center justify-center"
                        >
                            <EnvelopeIcon className="w-5 h-5 ml-2" />
                            مراسلة
                        </button>
                    </div>
                )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProposalList;
