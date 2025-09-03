import React, { useState, useEffect } from 'react';
import { Freelancer, Service, ServiceOrder, User, Project, Proposal, Milestone, Transaction, CreditRequest } from '../types';
import { PageState } from '../App';
import HomeIcon from './icons/HomeIcon';
import UserCircleIcon from './icons/UserCircleIcon';
import RectangleGroupIcon from './icons/RectangleGroupIcon';
import SparklesIcon from './icons/SparklesIcon';
import WalletIcon from './icons/WalletIcon';
import ReceiptRefundIcon from './icons/ReceiptRefundIcon';
import DocumentDuplicateIcon from './icons/DocumentDuplicateIcon';
import Cog6ToothIcon from './icons/Cog6ToothIcon';
import PersonalInfoTab from './tabs/PersonalInfoTab';
import PortfolioTab from './tabs/PortfolioTab';
import ServicesTab from './tabs/ServicesTab';
import WalletTab from './tabs/WalletTab';
import TransactionsTab from './tabs/TransactionsTab';
import DocumentsTab from './tabs/DocumentsTab';
import SettingsTab from './tabs/SettingsTab';
import DashboardTab from './tabs/DashboardTab';
import TasksTab from './tabs/ServiceOrdersTab';
import ClipboardDocumentListIcon from './icons/ClipboardDocumentListIcon';
import WalletActionForm from './freelancer/WalletActionForm';
import AcademicCapIcon from './icons/AcademicCapIcon';
import CertificationsTab from './tabs/CertificationsTab';


interface ProfileSettingsPageProps {
  user: Freelancer;
  services: Service[];
  serviceOrders: ServiceOrder[];
  onUpdateProfile: (updatedData: Partial<Freelancer>) => void;
  onNavigate: (page: PageState) => void;
  onAddService: (service: Omit<Service, 'id' | 'status' | 'rejectionReason'>) => void;
  onDeleteService: (serviceId: number) => void;
  onVerificationSubmit: (userId: number, documents: { front: string; back: string; }) => void;
  onWalletRequest: (data: { userId: number; amount: number; fullName: string; walletNumber: string; requestType: 'deposit' | 'withdraw' }) => string;
  initialTab?: string;
  action?: string;
  users: User[];
  projects: Project[];
  proposals: Proposal[];
  milestones: Milestone[];
  transactions: Transaction[];
  creditRequests: CreditRequest[];
}

type Tab = 'dashboard' | 'personalInfo' | 'portfolio' | 'services' | 'tasks' | 'wallet' | 'transactions' | 'documents' | 'certifications' | 'settings';

const ProfileSettingsPage: React.FC<ProfileSettingsPageProps> = ({ user, services, serviceOrders, onUpdateProfile, onNavigate, onAddService, onDeleteService, onVerificationSubmit, onWalletRequest, initialTab, action, users, projects, proposals, milestones, transactions, creditRequests }) => {
  const [activeTab, setActiveTab] = useState<Tab>((initialTab as Tab) || 'dashboard');
  const [walletView, setWalletView] = useState<'main' | 'deposit' | 'withdraw'>('main');


  useEffect(() => {
    if (initialTab && initialTab !== activeTab) {
      setActiveTab(initialTab as Tab);
    }
  }, [initialTab]);

  const navItems = [
    { id: 'dashboard', label: 'لوحة القيادة', icon: <HomeIcon className="w-6 h-6 ml-3" /> },
    { id: 'personalInfo', label: 'معلومات شخصية', icon: <UserCircleIcon className="w-6 h-6 ml-3" /> },
    { id: 'portfolio', label: 'معرض الأعمال', icon: <RectangleGroupIcon className="w-6 h-6 ml-3" /> },
    { id: 'services', label: 'الخدمات', icon: <SparklesIcon className="w-6 h-6 ml-3" /> },
    { id: 'certifications', label: 'الشهادات المعتمدة', icon: <AcademicCapIcon className="w-6 h-6 ml-3" /> },
    { id: 'tasks', label: 'المهام', icon: <ClipboardDocumentListIcon className="w-6 h-6 ml-3" /> },
    { id: 'wallet', label: 'المحفظة', icon: <WalletIcon className="w-6 h-6 ml-3" /> },
    { id: 'transactions', label: 'المعاملات', icon: <ReceiptRefundIcon className="w-6 h-6 ml-3" /> },
    { id: 'documents', label: 'الوثائق', icon: <DocumentDuplicateIcon className="w-6 h-6 ml-3" /> },
    { id: 'settings', label: 'إعدادات', icon: <Cog6ToothIcon className="w-6 h-6 ml-3" /> },
  ];

  const renderContent = () => {
    const userTransactions = transactions.filter(t => t.userId === user.id);
    switch (activeTab) {
      case 'dashboard':
        return <DashboardTab user={user} projects={projects} proposals={proposals} milestones={milestones} transactions={userTransactions} onNavigate={onNavigate} />;
      case 'personalInfo':
        return <PersonalInfoTab user={user} onUpdateProfile={onUpdateProfile} />;
      case 'portfolio':
        return <PortfolioTab user={user} onUpdateProfile={onUpdateProfile} />;
      case 'services':
        return <ServicesTab 
                  freelancerId={user.id}
                  services={services} 
                  onAddService={onAddService}
                  onDeleteService={onDeleteService}
                  showFormInitially={action === 'add' && activeTab === 'services'} 
                />;
      case 'certifications':
        return <CertificationsTab user={user} />;
      case 'tasks':
        const freelancerProjects = projects.filter(p => p.acceptedFreelancerId === user.id && p.status === 'in-progress');
        return <TasksTab 
                    serviceOrders={serviceOrders} 
                    projects={freelancerProjects}
                    proposals={proposals}
                    services={services} 
                    users={users} 
                    onNavigate={onNavigate} 
                />;
      case 'wallet':
        const pendingRequest = creditRequests.find(r => r.userId === user.id && r.status === 'pending');
        if (walletView === 'deposit' || walletView === 'withdraw') {
          return <WalletActionForm 
                    actionType={walletView}
                    user={user}
                    onBack={() => setWalletView('main')}
                    onSubmitRequest={onWalletRequest}
                  />;
        }
        return <WalletTab user={user} onSetView={setWalletView} pendingRequest={pendingRequest} />;
      case 'transactions':
        return <TransactionsTab transactions={userTransactions} />;
      case 'documents':
        return <DocumentsTab user={user} onVerificationSubmit={onVerificationSubmit} />;
      case 'settings':
        return <SettingsTab />;
      default:
        return <DashboardTab user={user} projects={projects} proposals={proposals} milestones={milestones} transactions={userTransactions} onNavigate={onNavigate} />;
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-[calc(100vh-150px)] text-slate-800 dark:text-slate-200">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 sticky top-28">
              <div className="text-center p-4 border-b border-slate-200 dark:border-slate-700">
                <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 rounded-full mx-auto mb-3" />
                <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100">{user.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{user.title}</p>
              </div>
              <nav className="py-2">
                <ul className="space-y-1">
                  {navItems.map(item => (
                    <li key={item.id}>
                      <button
                        onClick={() => {
                          setActiveTab(item.id as Tab);
                          if (item.id !== 'wallet') setWalletView('main');
                        }}
                        className={`w-full flex items-center px-4 py-3 text-right font-semibold rounded-lg transition-colors duration-200 ${
                          activeTab === item.id 
                            ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400' 
                            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700'
                        }`}
                      >
                        {item.icon}
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettingsPage;
