import React, { useState } from 'react';
import { Project, User, Freelancer, Proposal } from '../types';
import { PageState } from '../App';
import MapPinIcon from './icons/MapPinIcon';
import ProposalForm from './ProposalForm';
import ProposalList from './ProposalList';

const ProjectStatusBadge: React.FC<{ status: Project['status'] }> = ({ status }) => {
  const statusStyles: { [key in Project['status']]: string } = {
    open: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
    completed: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300 font-medium',
    delivered: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
    'in-dispute': 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
  };
  const statusText = {
    open: 'مفتوح',
    'in-progress': 'قيد التنفيذ',
    completed: 'مكتمل',
    delivered: 'تم التسليم',
    'in-dispute': 'متنازع عليه'
  };

  if (!status || !statusStyles[status]) return null;

  return (
    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${statusStyles[status]}`}>
      {statusText[status]}
    </span>
  );
};

interface ProjectDetailsPageProps {
  project: Project;
  onNavigate: (view: PageState) => void;
  currentUser: User | null;
  onAddNewProposal: (proposalData: { bidAmount: string, duration: string, coverLetter: string, projectId: number, freelancerId: number }) => void;
  onUpdateProposal: (proposalId: number, proposalData: { bidAmount: string, duration: string, coverLetter: string }) => void;
  onUpdateProposalStatus: (proposalId: number, projectId: number, status: 'accepted' | 'rejected') => void;
  onStartConversation: (otherUserId: number) => void;
  freelancers: Freelancer[];
}

const ProjectDetailsPage: React.FC<ProjectDetailsPageProps> = ({ project, onNavigate, currentUser, onAddNewProposal, onUpdateProposal, onUpdateProposalStatus, onStartConversation, freelancers }) => {
  const [isProposalModalOpen, setIsProposalModalOpen] = useState(false);
  const [proposalSubmitted, setProposalSubmitted] = useState(false);

  const existingProposal = currentUser ? project.proposals.find(p => p.freelancerId === currentUser.id) : undefined;
  
  const canSubmitProposal = currentUser && currentUser.type === 'freelancer' && project.status === 'open';
  const isOwner = currentUser && currentUser.id === project.client.id;
  const isAcceptedFreelancer = currentUser && currentUser.id === project.acceptedFreelancerId;

  const handleProposalSubmit = (formData: { bidAmount: string, duration: string, coverLetter: string }) => {
    if (currentUser && canSubmitProposal) {
      if (existingProposal) {
        onUpdateProposal(existingProposal.id, formData);
      } else {
        onAddNewProposal({
          ...formData,
          projectId: project.id,
          freelancerId: currentUser.id,
        });
      }
      setProposalSubmitted(true);
      setTimeout(() => {
        setIsProposalModalOpen(false);
        setTimeout(() => setProposalSubmitted(false), 500); 
      }, 2000);
    }
  };
  
  const handleOpenProposalModal = () => {
    if (currentUser) {
      if(canSubmitProposal) {
        setIsProposalModalOpen(true);
      }
    } else {
      onNavigate({ page: 'auth' });
    }
  };

  const renderSidebarButton = () => {
    if (project.status === 'in-progress' && (isOwner || isAcceptedFreelancer)) {
      return (
        <button
          onClick={() => onNavigate({ page: 'workspace', params: { id: project.id } })}
          className="w-full bg-slate-800 dark:bg-slate-600 text-white font-bold py-3 text-lg rounded-lg shadow-md hover:bg-slate-900 dark:hover:bg-slate-500 transition-transform hover:scale-105"
        >
          اذهب إلى مساحة العمل
        </button>
      );
    }

    if (isOwner && project.status !== 'open') {
        return null;
    }

    if (!isOwner) {
        return (
          <>
            <button
              onClick={handleOpenProposalModal}
              disabled={!canSubmitProposal && !!currentUser}
              className="w-full bg-amber-500 text-white font-bold py-3 text-lg rounded-lg shadow-md hover:bg-amber-600 transition-transform hover:scale-105 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed disabled:transform-none"
            >
              {project.status !== 'open' 
                  ? 'المشروع مغلق'
                  : (currentUser && currentUser.type === 'client' ? 'أنت صاحب مشروع' : (existingProposal ? 'تعديل عرضي' : 'قدم عرضك الآن'))
              }
            </button>
            {!currentUser && <p className="text-xs text-center text-slate-500 dark:text-slate-400 mt-2">يجب عليك <button onClick={() => onNavigate({ page: 'auth' })} className="text-amber-600 dark:text-amber-500 hover:underline font-semibold">تسجيل الدخول</button> أولاً لتقديم عرض.</p>}
          </>
        );
    }

    return null;
  };

  const budgetRange: [number, number] = [project.budgetFrom, project.budgetTo];

  return (
    <>
      <div className="bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-6 py-12">
           <button 
              onClick={() => onNavigate({ page: 'projects' })}
              className="text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 mb-6 flex items-center group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 12h14" /></svg>
              العودة إلى قائمة المشاريع
            </button>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-start mb-4">
                    <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white pr-4">{project.title}</h1>
                    <ProjectStatusBadge status={project.status} />
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.skills.map(skill => <span key={skill} className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold px-4 py-2 rounded-full text-sm">{skill}</span>)}
                </div>
                <div className="prose max-w-none text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap border-t border-slate-200 dark:border-slate-700 pt-6">{project.description}</div>
              </div>

              {project.proposals.length > 0 && (
                <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                  <ProposalList
                    project={project}
                    onUpdateProposalStatus={onUpdateProposalStatus}
                    onNavigate={onNavigate}
                    onStartConversation={onStartConversation}
                    freelancers={freelancers}
                    isOwner={isOwner}
                  />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1 lg:sticky top-28 h-fit space-y-6">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center">
                        <span className="text-slate-600 dark:text-slate-400">الميزانية:</span>
                        <span className="font-bold text-lg text-slate-800 dark:text-slate-200">{budgetRange[0]} - {budgetRange[1]} جنيه</span>
                    </div>
                     <div className="flex justify-between items-center">
                        <span className="text-slate-600 dark:text-slate-400">المدة:</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">{project.duration}</span>
                    </div>
                     <div className="flex justify-between items-center">
                        <span className="text-slate-600 dark:text-slate-400">العروض:</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">{project.proposals.length}</span>
                    </div>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                  {renderSidebarButton()}
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">صاحب المشروع</h3>
                 <div className="flex items-center">
                    <img src={`https://picsum.photos/seed/client${project.client.id}/100/100`} alt={project.client.name} className="w-12 h-12 rounded-full object-cover mr-4"/>
                    <div>
                        <p className="font-bold text-slate-800 dark:text-slate-100">{project.client.name}</p>
                        <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mt-1">
                            <MapPinIcon className="w-4 h-4 ml-1"/> {project.client.country}
                        </div>
                    </div>
                </div>
                 <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 text-sm space-y-2">
                    <p className="flex justify-between"><span>مشاريع منشورة:</span> <span className="font-semibold text-slate-700 dark:text-slate-200">{project.client.projectsPosted}</span></p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
      {isProposalModalOpen && (
        <div className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setIsProposalModalOpen(false)}>
          <div onClick={e => e.stopPropagation()}>
            <ProposalForm
              projectTitle={project.title}
              budgetRange={budgetRange}
              isSubmitted={proposalSubmitted}
              existingProposal={existingProposal}
              onSubmit={handleProposalSubmit}
              onCancel={() => setIsProposalModalOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectDetailsPage;