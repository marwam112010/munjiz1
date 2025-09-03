import React, { useState } from 'react';
import { User, Proposal, Project, ServiceOrder, Service, Freelancer, Transaction, CreditRequest } from '../types';
import { PageState } from '../App';
import WalletTab from './tabs/WalletTab';
import TransactionsTab from './tabs/TransactionsTab';
import ClientPersonalInfoTab from './tabs/ClientPersonalInfoTab';
import WalletActionForm from './freelancer/WalletActionForm';
import HomeIcon from './icons/HomeIcon';
import WalletIcon from './icons/WalletIcon';
import ReceiptRefundIcon from './icons/ReceiptRefundIcon';
import UserCircleIcon from './icons/UserCircleIcon';
import FolderIcon from './icons/FolderIcon';
import ShoppingBagIcon from './icons/ShoppingBagIcon';


interface ClientDashboardPageProps {
  user: User;
  projects: Project[];
  proposals: Proposal[];
  serviceOrders: ServiceOrder[];
  services: Service[];
  freelancers: Freelancer[];
  onNavigate: (page: PageState) => void;
  onWalletRequest: (data: { userId: number; amount: number; fullName: string; walletNumber: string; requestType: 'deposit' | 'withdraw' }) => string;
  transactions: Transaction[];
  creditRequests: CreditRequest[];
  onUpdateClientProfile: (updatedData: Partial<User>) => void;
  onSwitchToFreelancer: () => void;
}

type Tab = 'dashboard' | 'wallet' | 'transactions' | 'personalInfo';

const DashboardCard: React.FC<{ title: string; count: number; icon: React.ReactNode; children: React.ReactNode }> = ({ title, count, icon, children }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{title} ({count})</h2>
            <div className="text-amber-500 dark:text-amber-400">{icon}</div>
        </div>
        <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
            {children}
        </div>
    </div>
);


const ClientDashboardPage: React.FC<ClientDashboardPageProps> = ({ user, projects, serviceOrders, services, onNavigate, onWalletRequest, transactions, creditRequests, onUpdateClientProfile, onSwitchToFreelancer }) => {
    const [activeTab, setActiveTab] = useState<Tab>('dashboard');
    const [walletView, setWalletView] = useState<'main' | 'deposit' | 'withdraw'>('main');

    const navItems: { id: Tab, label: string, icon: React.ReactNode }[] = [
        { id: 'dashboard', label: 'لوحة القيادة', icon: <HomeIcon className="w-6 h-6 ml-3" /> },
        { id: 'wallet', label: 'المحفظة', icon: <WalletIcon className="w-6 h-6 ml-3" /> },
        { id: 'transactions', label: 'المعاملات', icon: <ReceiptRefundIcon className="w-6 h-6 ml-3" /> },
        { id: 'personalInfo', label: 'المعلومات الشخصية', icon: <UserCircleIcon className="w-6 h-6 ml-3" /> },
    ];

    const renderDashboardContent = () => {
        const clientProjects = projects.filter(p => p.clientId === user.id);
        const inProgressProjects = clientProjects.filter(p => p.status === 'in-progress' || p.status === 'delivered');
        const openProjects = clientProjects.filter(p => p.status === 'open');
        const clientServiceOrders = serviceOrders.filter(o => o.clientId === user.id);

        const getProjectStatusInfo = (status: Project['status']) => {
            const map = { 
                'open': { text: 'مفتوح', style: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' }, 
                'in-progress': { text: 'قيد التنفيذ', style: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300' }, 
                'delivered': { text: 'تم التسليم', style: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300' }, 
                'completed': { text: 'مكتمل', style: 'bg-gray-100 text-gray-800 dark:bg-slate-700 dark:text-slate-300' }, 
                'in-dispute': { text: 'متنازع عليه', style: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300' } 
            };
            return map[status] || { text: status, style: 'bg-gray-100 text-gray-800 dark:bg-slate-700 dark:text-slate-300' };
        };

        return (
             <div className="space-y-8">
                 <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">أهلاً بك مجدداً, <span className="text-amber-500 dark:text-amber-400">{user.name}</span></h1>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <DashboardCard title="مشاريعي قيد التنفيذ" count={inProgressProjects.length} icon={<FolderIcon className="w-8 h-8"/>}>
                       {inProgressProjects.length > 0 ? inProgressProjects.map(p => (
                           <div key={p.id} onClick={() => onNavigate({ page: 'workspace', params: { id: p.id }})} className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700">
                               <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">{p.title}</p>
                               <div className="flex justify-between items-center mt-1">
                                    <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${getProjectStatusInfo(p.status).style}`}>{getProjectStatusInfo(p.status).text}</span>
                                    <span className="text-xs text-slate-500 dark:text-slate-400">{p.proposals.length} عروض</span>
                               </div>
                           </div>
                       )) : <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-8">لا توجد مشاريع قيد التنفيذ حالياً.</p>}
                    </DashboardCard>
                    <DashboardCard title="مشاريعي المفتوحة" count={openProjects.length} icon={<FolderIcon className="w-8 h-8"/>}>
                        {openProjects.length > 0 ? openProjects.map(p => (
                           <div key={p.id} onClick={() => onNavigate({ page: 'projectDetails', params: { id: p.id }})} className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700">
                               <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">{p.title}</p>
                               <div className="flex justify-between items-center mt-1">
                                    <span className="text-xs text-slate-500 dark:text-slate-400">{new Date(p.createdAt).toLocaleDateString()}</span>
                                    <span className="text-xs text-slate-500 dark:text-slate-400">{p.proposals.length} عروض</span>
                               </div>
                           </div>
                       )) : <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-8">ليس لديك مشاريع مفتوحة.</p>}
                    </DashboardCard>
                    <DashboardCard title="طلبات الخدمات" count={clientServiceOrders.length} icon={<ShoppingBagIcon className="w-8 h-8"/>}>
                       {clientServiceOrders.length > 0 ? clientServiceOrders.map(o => {
                           const service = services.find(s => s.id === o.serviceId);
                           return (
                                <div key={o.id} onClick={() => onNavigate({ page: 'serviceWorkspace', params: { id: o.id }})} className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700">
                                    <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">{service?.title || `خدمة #${o.serviceId}`}</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">الحالة: {o.status}</p>
                                </div>
                           )
                       }) : <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-8">ليس لديك طلبات خدمات حالياً.</p>}
                    </DashboardCard>
                </div>
            </div>
        );
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return renderDashboardContent();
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
                return <TransactionsTab transactions={transactions} />;
            case 'personalInfo':
                return <ClientPersonalInfoTab user={user} onUpdateProfile={onUpdateClientProfile} onSwitchToFreelancer={onSwitchToFreelancer} />;
            default:
                return renderDashboardContent();
        }
    };

    return (
        <div className="bg-slate-50 dark:bg-slate-900 min-h-[calc(100vh-150px)] text-slate-800 dark:text-slate-200">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    <aside className="lg:col-span-1">
                        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 sticky top-28">
                            <div className="text-center p-4 border-b border-slate-200 dark:border-slate-700">
                                <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 rounded-full mx-auto mb-3" />
                                <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100">{user.name}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">صاحب مشاريع</p>
                            </div>
                            <nav className="py-2">
                                <ul className="space-y-1">
                                {navItems.map(item => (
                                    <li key={item.id}>
                                    <button
                                        onClick={() => {
                                            setActiveTab(item.id);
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

                    <main className="lg:col-span-3">
                        {renderContent()}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default ClientDashboardPage;