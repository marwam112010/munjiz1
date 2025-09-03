
import React, { useState, useEffect } from 'react';
import { User, Project, Service, CreditRequest, Freelancer, Transaction, VerificationRequest, Proposal, Dispute, Conversation, Message, PlatformSettings, FlaggedContent, Suggestion, IssueReport, SupportTicket } from '../types';
import { PageState } from '../App';
import Logo from './icons/Logo';
import ChartBarIcon from './icons/ChartBarIcon';
import UsersIcon from './icons/UsersIcon';
import FolderIcon from './icons/FolderIcon';
import SparklesIcon from './icons/SparklesIcon';
import BanknotesIcon from './icons/BanknotesIcon';
import IdentificationIcon from './icons/IdentificationIcon';
import BriefcaseIcon from './icons/BriefcaseIcon';
import GavelIcon from './icons/GavelIcon';
import ShieldCheckIcon from './icons/ShieldCheckIcon';
import Cog6ToothIcon from './icons/Cog6ToothIcon';
import PresentationChartLineIcon from './icons/PresentationChartLineIcon';
import QuestionMarkCircleIcon from './icons/QuestionMarkCircleIcon';

import UsersManagementTab from './admin/UsersManagementTab';
import ProjectsManagementTab from './admin/ProjectsManagementTab';
import ServicesReviewTab from './admin/ServicesReviewTab';
import AdminFinancialsTab from './admin/AdminFinancialsTab';
import IdentityVerificationTab from './admin/IdentityVerificationTab';
import ProposalsManagementTab from './admin/ProposalsManagementTab';
import DisputesManagementTab from './admin/DisputesManagementTab';
import AdminUserDetailsPage from './admin/AdminUserDetailsPage';
import AdminModerationTab from './admin/AdminModerationTab';
import AdminAnalyticsTab from './admin/AdminAnalyticsTab';
import AdminSettingsTab from './admin/AdminSettingsTab';
import AdminDashboardTab from './admin/AdminDashboardTab';
import AdminFeedbackTab from './admin/AdminFeedbackTab';


interface AdminPageProps {
    users: User[];
    projects: Project[];
    services: Service[];
    freelancers: Freelancer[];
    creditRequests: CreditRequest[];
    transactions: Transaction[];
    verificationRequests: VerificationRequest[];
    proposals: Proposal[];
    disputes: Dispute[];
    conversations: Conversation[];
    messages: Message[];
    platformSettings: PlatformSettings;
    flaggedContent: FlaggedContent[];
    suggestions: Suggestion[];
    issueReports: IssueReport[];
    supportTickets: SupportTicket[];
    onUpdateUserStatus: (userId: number, status: 'active' | 'warned' | 'banned') => void;
    onDeleteProject: (projectId: number) => void;
    onReviewService: (serviceId: number, status: 'approved' | 'rejected', rejectionReason?: string) => void;
    onSendNotification: (userId: number, message: string) => void;
    onAddCredit: (userId: number, amount: number, reason: string) => void;
    onApproveCreditRequest: (requestId: number, approve: boolean) => void;
    onReviewVerification: (requestId: number, approve: boolean, rejectionReason?: string) => void;
    onResolveDispute: (disputeId: number, resolution: 'client' | 'freelancer') => void;
    onNavigate: (page: PageState) => void;
    onUpdatePlatformSettings: (settings: PlatformSettings) => void;
    onLoginAsUser: (userId: number) => void;
    activeTab: AdminTab;
    viewingUser: User | null;
}

type AdminTab = 'dashboard' | 'users' | 'projects' | 'proposals' | 'services' | 'financials' | 'identity' | 'disputes' | 'moderation' | 'analytics' | 'settings' | 'feedback';

const AdminPage: React.FC<AdminPageProps> = (props) => {
  const { users, projects, services, freelancers, creditRequests, transactions, verificationRequests, proposals, disputes, onUpdateUserStatus, onDeleteProject, onReviewService, onSendNotification, onAddCredit, onApproveCreditRequest, onReviewVerification, onResolveDispute, onNavigate, conversations, messages, platformSettings, onUpdatePlatformSettings, flaggedContent, onLoginAsUser, suggestions, issueReports, supportTickets, activeTab, viewingUser } = props;

  const navItems = [
    { id: 'dashboard', label: 'لوحة القيادة', icon: <ChartBarIcon className="w-5 h-5 ml-3" /> },
    { id: 'analytics', label: 'التحليلات', icon: <PresentationChartLineIcon className="w-5 h-5 ml-3" /> },
    { id: 'users', label: 'إدارة المستخدمين', icon: <UsersIcon className="w-5 h-5 ml-3" /> },
    { id: 'projects', label: 'إدارة المشاريع', icon: <FolderIcon className="w-5 h-5 ml-3" /> },
    { id: 'proposals', label: 'إدارة العروض', icon: <BriefcaseIcon className="w-5 h-5 ml-3" /> },
    { id: 'services', label: 'مراجعة الخدمات', icon: <SparklesIcon className="w-5 h-5 ml-3" /> },
    { id: 'financials', label: 'المالية', icon: <BanknotesIcon className="w-5 h-5 ml-3" /> },
    { id: 'identity', label: 'توثيق الهويات', icon: <IdentificationIcon className="w-5 h-5 ml-3" /> },
    { id: 'disputes', label: 'إدارة النزاعات', icon: <GavelIcon className="w-5 h-5 ml-3" /> },
    { id: 'moderation', label: 'الإشراف', icon: <ShieldCheckIcon className="w-5 h-5 ml-3" /> },
    { id: 'feedback', label: 'الدعم والملاحظات', icon: <QuestionMarkCircleIcon className="w-5 h-5 ml-3" /> },
    { id: 'settings', label: 'الإعدادات', icon: <Cog6ToothIcon className="w-5 h-5 ml-3" /> },
  ];

  const handleNavigateToUserDetails = (userId: number) => {
    onNavigate({ page: 'adminUserDetails', params: { userId } });
  };

  const renderContent = () => {
    if (viewingUser) {
        return <AdminUserDetailsPage 
            user={viewingUser}
            onBack={() => onNavigate({ page: 'admin', params: { tab: 'users' } })}
            projects={props.projects}
            services={props.services}
            proposals={props.proposals}
            transactions={props.transactions}
            conversations={props.conversations}
            messages={props.messages}
            users={props.users}
            onUpdateUserStatus={props.onUpdateUserStatus}
            onSendNotification={props.onSendNotification}
            onAddCredit={props.onAddCredit}
            onLoginAsUser={props.onLoginAsUser}
        />;
    }
    
    switch (activeTab) {
      case 'dashboard':
        const platformRevenue = transactions.filter(t => t.type === 'platform_fee').reduce((acc, t) => acc + Math.abs(t.amount), 0);
        return <AdminDashboardTab users={users} projects={projects} services={services} platformRevenue={platformRevenue} />;
      case 'users':
        return <UsersManagementTab users={users} onUpdateUserStatus={onUpdateUserStatus} onSendNotification={onSendNotification} onNavigateToUserDetails={handleNavigateToUserDetails} />;
      case 'projects':
        return <ProjectsManagementTab projects={projects} users={users} freelancers={freelancers} onDeleteProject={onDeleteProject} onSendNotification={onSendNotification} />;
      case 'proposals':
        return <ProposalsManagementTab proposals={proposals} projects={projects} freelancers={freelancers} onNavigate={onNavigate} />;
      case 'services':
        return <ServicesReviewTab services={services} users={users} onReviewService={onReviewService} onSendNotification={onSendNotification} />;
      case 'financials':
        const allTransactions = transactions;
        return <AdminFinancialsTab 
                  users={users}
                  freelancers={freelancers}
                  projects={projects}
                  services={services}
                  transactions={allTransactions}
                  creditRequests={creditRequests} 
                  onAddCredit={onAddCredit} 
                  onApproveCreditRequest={onApproveCreditRequest} 
                  platformSettings={platformSettings}
                  onUpdatePlatformSettings={onUpdatePlatformSettings}
                />;
      case 'identity':
        return <IdentityVerificationTab requests={verificationRequests} onReview={onReviewVerification} />;
      case 'disputes':
        return <DisputesManagementTab disputes={disputes} projects={projects} users={users} conversations={conversations} messages={messages} onResolveDispute={onResolveDispute} />;
      case 'moderation':
        return <AdminModerationTab flaggedContent={flaggedContent} users={users} conversations={conversations} messages={messages} />;
      case 'analytics':
        return <AdminAnalyticsTab projects={projects} services={services} transactions={transactions} users={users} />;
      case 'feedback':
        return <AdminFeedbackTab suggestions={suggestions} issueReports={issueReports} supportTickets={supportTickets} />;
      case 'settings':
        return <AdminSettingsTab settings={platformSettings} onUpdateSettings={onUpdatePlatformSettings} />;
      default:
        return <AdminDashboardTab users={users} projects={projects} services={services} platformRevenue={0} />;
    }
  };

  return (
    <div className="bg-slate-100 dark:bg-slate-900 min-h-screen">
        <div className="flex">
            <aside className="w-64 bg-slate-800 text-white min-h-screen p-4 flex flex-col fixed">
                 <div onClick={() => onNavigate({ page: 'home' })} className="flex items-center space-x-3 rtl:space-x-reverse cursor-pointer px-4 py-2 mb-8">
                  <Logo className="w-8 h-8 text-amber-500" />
                  <span className="text-2xl font-bold text-white">مُنجِز | تحكم</span>
                </div>
              <nav>
                <ul className="space-y-1">
                  {navItems.map(item => (
                    <li key={item.id}>
                      <button
                        onClick={() => onNavigate({ page: 'admin', params: { tab: item.id } })}
                        className={`w-full flex items-center px-4 py-2.5 text-right font-semibold rounded-lg transition-colors duration-200 text-sm ${
                          activeTab === item.id && !viewingUser
                            ? 'bg-slate-700 text-white' 
                            : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                        }`}
                      >
                        {item.icon}
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
            <main className="flex-grow p-8 mr-64">
                {renderContent()}
            </main>
        </div>
    </div>
  );
};

export default AdminPage;
