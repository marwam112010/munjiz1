
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import FreelancersPage from './components/FreelancersPage';
import ProjectsPage from './components/ProjectsPage';
import PostProjectPage from './components/PostProjectPage';
import FreelancerProfilePage from './components/FreelancerProfilePage';
import ProjectDetailsPage from './components/ProjectDetailsPage';
import AuthPage from './components/AuthPage';
import ClientDashboardPage from './components/DashboardPage';
import ProfileSettingsPage from './components/ProfileSettingsPage';
import AdminPage from './components/AdminPage';
import WorkspacePage from './components/WorkspacePage';
import MessagesPage from './components/MessagesPage';
import ServicesPage from './components/ServicesPage';
import PortfolioPage from './components/PortfolioPage';
import ServiceDetailsPage from './components/ServiceDetailsPage';
import ServiceWorkspacePage from './components/ServiceWorkspacePage';
import HowItWorksPage from './components/HowItWorksPage';
import WhyMunjizPage from './components/WhyMunjizPage';
import HelpCenterPage from './components/HelpCenterPage';
import TermsOfServicePage from './components/TermsOfServicePage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import SuggestionsPage from './components/SuggestionsPage';
import ContactSupportPage from './components/ContactSupportPage';
import PortfolioItemDetailsPage from './components/PortfolioItemDetailsPage';
import PresentationPage from './components/PresentationPage';
import { User, Proposal, Project, Freelancer, Service, Notification, CreditRequest, Transaction, VerificationRequest, Milestone, ProjectFile, Review, Dispute, Conversation, Message, ServicePackage, ServiceOrder, PlatformSettings, FlaggedContent, Suggestion, IssueReport, SupportTicket } from './types';
// FIX: Added `PROPOSALS` to the import list to resolve reference error.
import { USERS, FREELANCERS, PROJECTS, SERVICES, PROPOSALS, NOTIFICATIONS, CREDIT_REQUESTS, TRANSACTIONS, VERIFICATION_REQUESTS, MILESTONES, PROJECT_FILES, DISPUTES, CONVERSATIONS, MESSAGES, SERVICE_ORDERS, PLATFORM_SETTINGS, FLAGGED_CONTENT, SUGGESTIONS, ISSUE_REPORTS, SUPPORT_TICKETS } from './constants';
import { supabase } from './supabaseClient';
import { RealtimeChannel } from '@supabase/supabase-js';
import BannedUserPage from './components/BannedUserPage';


// FIX: Define AdminTab type to be used for type assertion, resolving the type mismatch error.
type AdminTab = 'dashboard' | 'users' | 'projects' | 'proposals' | 'services' | 'financials' | 'identity' | 'disputes' | 'moderation' | 'analytics' | 'settings' | 'feedback';

export interface PageState {
  page: 'home' | 'freelancers' | 'projects' | 'postProject' | 'freelancerProfile' | 'projectDetails' | 'dashboard' | 'auth' | 'profileSettings' | 'admin' | 'workspace' | 'messages' | 'services' | 'portfolio' | 'serviceDetails' | 'serviceWorkspace' | 'adminUserDetails' | 'howItWorks' | 'whyMunjiz' | 'helpCenter' | 'terms' | 'privacy' | 'suggestions' | 'contact' | 'portfolioItemDetails' | 'presentation';
  params?: { id?: number; tab?: string; action?: string; conversationId?: number; userId?: number; freelancerId?: number; portfolioItemId?: number; };
}

export type Theme = 'light' | 'dark';

const getInitialState = <T,>(key: string, defaultValue: T): T => {
  try {
    const savedItem = localStorage.getItem(key);
    return savedItem ? JSON.parse(savedItem) : defaultValue;
  } catch (e) {
    console.error(`Error reading from localStorage for key "${key}"`, e);
    return defaultValue;
  }
};


const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<PageState>({ page: 'home' });
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const savedTheme = localStorage.getItem('theme') as Theme | null;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  });

  // Data states now load from localStorage or fall back to constants
  const [users, setUsers] = useState<User[]>(() => getInitialState('munjiz_users', USERS));
  const [freelancers, setFreelancers] = useState<Freelancer[]>(() => getInitialState('munjiz_freelancers', FREELANCERS));
  const [projects, setProjects] = useState<Project[]>(() => getInitialState('munjiz_projects', PROJECTS));
  const [services, setServices] = useState<Service[]>(() => getInitialState('munjiz_services', SERVICES));
  const [proposals, setProposals] = useState<Proposal[]>(() => getInitialState('munjiz_proposals', PROPOSALS));
  const [notifications, setNotifications] = useState<Notification[]>(() => getInitialState('munjiz_notifications', NOTIFICATIONS));
  const [creditRequests, setCreditRequests] = useState<CreditRequest[]>(() => getInitialState('munjiz_creditRequests', CREDIT_REQUESTS));
  const [transactions, setTransactions] = useState<Transaction[]>(() => getInitialState('munjiz_transactions', TRANSACTIONS));
  const [verificationRequests, setVerificationRequests] = useState<VerificationRequest[]>(() => getInitialState('munjiz_verificationRequests', VERIFICATION_REQUESTS));
  const [milestones, setMilestones] = useState<Milestone[]>(() => getInitialState('munjiz_milestones', MILESTONES));
  const [files, setFiles] = useState<ProjectFile[]>(() => getInitialState('munjiz_files', PROJECT_FILES));
  const [disputes, setDisputes] = useState<Dispute[]>(() => getInitialState('munjiz_disputes', DISPUTES));
  const [conversations, setConversations] = useState<Conversation[]>(() => getInitialState('munjiz_conversations', CONVERSATIONS));
  const [messages, setMessages] = useState<Message[]>(() => getInitialState('munjiz_messages', MESSAGES));
  const [serviceOrders, setServiceOrders] = useState<ServiceOrder[]>(() => getInitialState('munjiz_serviceOrders', SERVICE_ORDERS));
  const [platformSettings, setPlatformSettings] = useState<PlatformSettings>(() => getInitialState('munjiz_platformSettings', PLATFORM_SETTINGS));
  const [flaggedContent, setFlaggedContent] = useState<FlaggedContent[]>(() => getInitialState('munjiz_flaggedContent', FLAGGED_CONTENT));
  const [suggestions, setSuggestions] = useState<Suggestion[]>(() => getInitialState('munjiz_suggestions', SUGGESTIONS));
  const [issueReports, setIssueReports] = useState<IssueReport[]>(() => getInitialState('munjiz_issueReports', ISSUE_REPORTS));
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(() => getInitialState('munjiz_supportTickets', SUPPORT_TICKETS));

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const savedUserId = getInitialState<number | null>('munjiz_currentUserId', null);
    if (savedUserId === null) {
        return null;
    }

    // Re-read from storage for initialization since state variables are not available yet
    const allUsers = getInitialState<User[]>('munjiz_users', USERS);
    const allFreelancers = getInitialState<Freelancer[]>('munjiz_freelancers', FREELANCERS);

    const user = allUsers.find(u => u.id === savedUserId);
    if (!user) return null;

    if (user.type === 'freelancer') {
        const freelancerProfile = allFreelancers.find(f => f.id === user.id);
        return freelancerProfile || user;
    }
    return user;
  });

  useEffect(() => {
    const dataToStore = {
      munjiz_users: users,
      munjiz_freelancers: freelancers,
      munjiz_projects: projects,
      munjiz_services: services,
      munjiz_proposals: proposals,
      munjiz_notifications: notifications,
      munjiz_creditRequests: creditRequests,
      munjiz_transactions: transactions,
      munjiz_verificationRequests: verificationRequests,
      munjiz_milestones: milestones,
      munjiz_files: files,
      munjiz_disputes: disputes,
      munjiz_conversations: conversations,
      munjiz_messages: messages,
      munjiz_serviceOrders: serviceOrders,
      munjiz_platformSettings: platformSettings,
      munjiz_flaggedContent: flaggedContent,
      munjiz_suggestions: suggestions,
      munjiz_issueReports: issueReports,
      munjiz_supportTickets: supportTickets
    };

    try {
      for (const [key, value] of Object.entries(dataToStore)) {
        localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (e) {
      console.error("Failed to save state to localStorage", e);
    }
  }, [
    users, freelancers, projects, services, proposals, notifications, 
    creditRequests, transactions, verificationRequests, milestones, 
    files, disputes, conversations, messages, serviceOrders, 
    platformSettings, flaggedContent, suggestions, issueReports, supportTickets
  ]);


  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      console.error('Could not save theme to localStorage.');
    }
  }, [theme]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('munjiz_currentUserId', JSON.stringify(currentUser.id));
      } else {
        localStorage.removeItem('munjiz_currentUserId');
      }
    } catch (e) {
      console.error("Failed to save current user ID to localStorage", e);
    }
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) {
        return;
    }

    const channel = supabase.channel(`user-notifications:${currentUser.id}`);

    channel
        .on('broadcast', { event: 'new-notification' }, ( { payload } ) => {
            console.log('Received notification:', payload);
            const newNotification = payload.notification as Notification;
            if (newNotification) {
                setNotifications(prev => {
                    if (prev.find(n => n.id === newNotification.id)) {
                        return prev;
                    }
                    return [newNotification, ...prev];
                });
            }
        })
        .subscribe((status) => {
            if (status === 'SUBSCRIBED') {
                console.log(`Subscribed to channel: user-notifications:${currentUser.id}`);
            }
        });
    
    return () => {
        supabase.removeChannel(channel);
    };
  }, [currentUser]);

  const handleThemeToggle = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const handleNavigate = (view: PageState) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const handleLogin = (credentials: {email: string, password: string}): boolean => {
    const user = users.find(u => u.email === credentials.email && u.password === credentials.password);
    
    if (!user) {
      return false; // User not found or password incorrect
    }
    
    setCurrentUser(user);
    if(user.type === 'admin') {
      handleNavigate({ page: 'admin' });
    } else if (user.type === 'freelancer') {
      const freelancerProfile = freelancers.find(f => f.id === user.id);
      // Make sure we set the full freelancer object
      setCurrentUser(freelancerProfile || user);
      handleNavigate({ page: 'profileSettings' });
    } else {
      handleNavigate({ page: 'dashboard' });
    }
    return true;
  };
    
  const handleSignup = (details: { name: string, email: string, type: 'freelancer' | 'client', password: string }): { success: boolean, message: string } => {
    if (users.find(u => u.email === details.email)) {
        return { success: false, message: 'هذا البريد الإلكتروني مسجل بالفعل.' };
    }

    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;

    const newUser: User = {
        id: newId,
        name: details.name,
        email: details.email,
        password: details.password,
        type: details.type,
        avatarUrl: `https://picsum.photos/seed/${details.email}/200/200`,
        status: 'active',
        createdAt: new Date().toLocaleDateString('en-CA'),
        walletBalance: 0,
        reservedBalance: 0,
        verificationStatus: 'none',
    };

    setUsers(prev => [...prev, newUser]);
    
    let userToLogin: User | Freelancer = newUser;

    if (details.type === 'freelancer') {
        const newFreelancer: Freelancer = {
            ...newUser,
            type: 'freelancer',
            title: 'مستقل جديد',
            rating: 0,
            reviewsCount: 0,
            skills: [],
            hourlyRate: 0,
            country: 'غير محدد',
            bio: '',
            portfolio: [],
            reviews: [],
        };
        setFreelancers(prev => [...prev, newFreelancer]);
        userToLogin = newFreelancer;
    }
    
    setCurrentUser(userToLogin);
    
    if (userToLogin.type === 'freelancer') {
        handleNavigate({ page: 'profileSettings' });
    } else {
        handleNavigate({ page: 'dashboard' });
    }

    return { success: true, message: 'تم إنشاء الحساب بنجاح!' };
  };

  const handleLogout = () => {
    setCurrentUser(null);
    handleNavigate({ page: 'home' });
  };
  
  const handlePostProject = (projectData: { title: string; description: string; budgetFrom: string; budgetTo: string; skills: string[]; duration: string; category: string; }, user: User): { success: boolean; message: string; newProject?: Project; } => {
    if (user.type !== 'client') {
      return { success: false, message: "فقط العملاء يمكنهم نشر المشاريع." };
    }

    const budgetTo = parseInt(projectData.budgetTo, 10);
    if ((user.walletBalance || 0) < budgetTo) {
        return { success: false, message: "رصيدك غير كافٍ لنشر مشروع بهذه الميزانية. يرجى شحن محفظتك أولاً." };
    }

    const clientProjects = projects.filter(p => p.clientId === user.id);
    const newProject: Project = {
      id: projects.length + 1,
      title: projectData.title,
      description: projectData.description,
      budgetFrom: parseInt(projectData.budgetFrom, 10),
      budgetTo: budgetTo,
      skills: projectData.skills,
      proposals: [],
      status: 'open',
      createdAt: new Date().toISOString(),
      clientId: user.id,
      client: {
        id: user.id,
        name: user.name,
        country: 'مصر',
        projectsPosted: clientProjects.length + 1,
      },
      duration: `${projectData.duration} يوم`,
      category: projectData.category,
    };
    setProjects(prev => [newProject, ...prev]);
    return { success: true, message: 'تم نشر مشروعك بنجاح!', newProject: newProject };
  };

  const handleAddNewProposal = (proposalData: { bidAmount: string, duration: string, coverLetter: string, projectId: number, freelancerId: number }) => {
    const newProposal: Proposal = {
      id: Date.now(),
      bidAmount: parseInt(proposalData.bidAmount, 10),
      duration: proposalData.duration,
      coverLetter: proposalData.coverLetter,
      projectId: proposalData.projectId,
      freelancerId: proposalData.freelancerId,
      status: 'pending'
    };
    setProjects(prevProjects => prevProjects.map(p => 
      p.id === proposalData.projectId ? { ...p, proposals: [...p.proposals, newProposal] } : p
    ));
    setProposals(prev => [...prev, newProposal]);

    const project = projects.find(p => p.id === proposalData.projectId);
    const freelancer = freelancers.find(f => f.id === proposalData.freelancerId);

    if (project && freelancer) {
        const newNotification: Notification = {
            id: Date.now() + Math.random(),
            userId: project.clientId,
            type: 'new_proposal',
            actor: freelancer.name,
            actorAvatarUrl: freelancer.avatarUrl || '',
            message: `قدم عرضاً جديداً على مشروعك "${project.title}"`,
            timestamp: new Date().toISOString(),
            read: false,
        };
        supabase.channel(`user-notifications:${project.clientId}`).send({
            type: 'broadcast',
            event: 'new-notification',
            payload: { notification: newNotification },
        });
    }
  };
  
  const handleUpdateProfile = (updatedData: Partial<Freelancer>) => {
    if (!currentUser) return;
    setFreelancers(prev => prev.map(f => f.id === currentUser.id ? { ...f, ...updatedData } : f));
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, ...updatedData } : u));
    setCurrentUser(prev => prev ? { ...prev, ...updatedData } as User : null);
  };

  const handleWalletRequest = (data: { userId: number; amount: number; fullName: string; walletNumber: string; requestType: 'deposit' | 'withdraw' }): string => {
    const transactionCode = `TRX${Date.now()}`;
    const newRequest: CreditRequest = {
        id: creditRequests.length + 1,
        userId: data.userId,
        userName: users.find(u => u.id === data.userId)?.name || 'Unknown',
        amount: data.amount,
        status: 'pending',
        walletNumber: data.walletNumber,
        fullName: data.fullName,
        requestType: data.requestType,
        transactionCode: transactionCode,
    };
    setCreditRequests(prev => [...prev, newRequest]);
    return transactionCode;
  };

  const handleUpdateClientProfile = (updatedData: Partial<User>) => {
      if (!currentUser) return;
      setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, ...updatedData } : u));
      setCurrentUser(prev => prev ? { ...prev, ...updatedData } : null);
  };

  const handleSwitchToFreelancer = () => {
      if (!currentUser || currentUser.type !== 'client') return;
      
      if (freelancers.some(f => f.id === currentUser.id)) {
          const updatedUser = { ...currentUser, type: 'freelancer' as 'freelancer' };
          setUsers(prev => prev.map(u => u.id === currentUser.id ? updatedUser : u));
          setCurrentUser(updatedUser);
      } else {
          const newFreelancer: Freelancer = {
              ...currentUser,
              type: 'freelancer',
              title: 'مستقل جديد',
              rating: 0,
              reviewsCount: 0,
              skills: [],
              hourlyRate: 0,
              country: 'غير محدد',
              bio: '',
              portfolio: [],
              reviews: [],
          };
          setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, type: 'freelancer' } : u));
          setFreelancers(prev => [...prev, newFreelancer]);
          setCurrentUser(newFreelancer);
      }
      handleNavigate({ page: 'profileSettings' });
  };

  const handleUpdateUserStatus = (userId: number, status: 'active' | 'warned' | 'banned') => {
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, status } : u));
      if(currentUser?.id === userId) {
        setCurrentUser(prev => prev ? {...prev, status} : null);
      }
  };

  const handleDeleteProject = (projectId: number) => {
      setProjects(prev => prev.filter(p => p.id !== projectId));
  };

  const handleReviewService = (serviceId: number, status: 'approved' | 'rejected', rejectionReason?: string) => {
      setServices(prev => prev.map(s => s.id === serviceId ? { ...s, status, rejectionReason: rejectionReason || null } : s));
  };

  const handleSendNotification = (userId: number, message: string) => {
      const newNotification: Notification = {
          id: Date.now() + Math.random(),
          userId,
          type: 'admin_message',
          actor: 'الإدارة',
          actorAvatarUrl: 'logo',
          message,
          timestamp: new Date().toISOString(),
          read: false,
      };
      supabase.channel(`user-notifications:${userId}`).send({
          type: 'broadcast',
          event: 'new-notification',
          payload: { notification: newNotification },
      });
  };

  const handleAddCredit = (userId: number, amount: number, reason: string) => {
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, walletBalance: (u.walletBalance || 0) + amount } : u));
      const newTransaction: Transaction = {
          id: transactions.length + 1,
          userId,
          type: amount > 0 ? 'manual_credit' : 'manual_debit',
          description: `معاملة يدوية: ${reason}`,
          amount,
          date: new Date().toISOString(),
          transactionCode: `MAN${Date.now()}`
      };
      setTransactions(prev => [newTransaction, ...prev]);
  };

  const handleApproveCreditRequest = (requestId: number, approve: boolean) => {
      const request = creditRequests.find(r => r.id === requestId);
      if (!request) return;

      setCreditRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: approve ? 'approved' : 'rejected' } : r));
      
      if (approve) {
          const amount = request.requestType === 'deposit' ? request.amount : -request.amount;
          setUsers(prev => prev.map(u => u.id === request.userId ? { ...u, walletBalance: (u.walletBalance || 0) + amount } : u));
          
          const newTransaction: Transaction = {
              id: transactions.length + 1,
              userId: request.userId,
              type: request.requestType === 'deposit' ? 'deposit' : 'withdrawal',
              description: `معاملة عبر المحفظة ${request.walletNumber}`,
              amount,
              date: new Date().toISOString(),
              transactionCode: request.transactionCode,
          };
          setTransactions(prev => [newTransaction, ...prev]);
      }
  };

  const handleReviewVerification = (requestId: number, approve: boolean, rejectionReason?: string) => {
      const request = verificationRequests.find(r => r.id === requestId);
      if (!request) return;

      const status = approve ? 'approved' : 'rejected';
      setVerificationRequests(prev => prev.map(r => r.id === requestId ? { ...r, status, rejectionReason } : r));
      setUsers(prev => prev.map(u => u.id === request.userId ? { ...u, verificationStatus: status } : u));
      setFreelancers(prev => prev.map(f => f.id === request.userId ? { ...f, verificationStatus: status } : f));
      
      if (currentUser && currentUser.id === request.userId) {
          setCurrentUser(prev => prev ? { ...prev, verificationStatus: status } : null);
      }
      
      const message = approve 
          ? 'تهانينا! تم توثيق حسابك بنجاح.' 
          : `تم رفض طلب توثيق حسابك. السبب: ${rejectionReason}`;
      const type = approve ? 'verification_approved' : 'verification_rejected';
      
      const newNotification: Notification = {
          id: Date.now() + Math.random(),
          userId: request.userId,
          type: type as any,
          actor: 'الإدارة',
          actorAvatarUrl: 'doc',
          message,
          timestamp: new Date().toISOString(),
          read: false,
      };
      supabase.channel(`user-notifications:${request.userId}`).send({
        type: 'broadcast',
        event: 'new-notification',
        payload: { notification: newNotification },
      });
  };

  const handleResolveDispute = (disputeId: number, resolution: 'client' | 'freelancer') => {
      const dispute = disputes.find(d => d.id === disputeId);
      if (!dispute) return;
      setDisputes(prev => prev.map(d => d.id === disputeId ? { ...d, status: 'resolved', resolution } : d));
      setProjects(prev => prev.map(p => p.id === dispute.projectId ? { ...p, status: 'completed' } : p));
  };

  const handleUpdatePlatformSettings = (settings: PlatformSettings) => {
      setPlatformSettings(settings);
  };

  const handleLoginAsUser = (userId: number) => {
      const userToLogin = users.find(u => u.id === userId);
      if (userToLogin) {
          setCurrentUser(userToLogin);
          if (userToLogin.type === 'freelancer') {
              handleNavigate({ page: 'profileSettings' });
          } else {
              handleNavigate({ page: 'dashboard' });
          }
      }
  };

  const handleSuggestionSubmit = (suggestion: string) => {
    const newSuggestion: Suggestion = {
      id: suggestions.length + 1,
      userId: currentUser?.id || null,
      userName: currentUser?.name || 'زائر',
      suggestion,
      createdAt: new Date().toISOString(),
    };
    setSuggestions(prev => [newSuggestion, ...prev]);
  };

  const handleIssueReportSubmit = (issue: string) => {
    const newIssueReport: IssueReport = {
      id: issueReports.length + 1,
      userId: currentUser?.id || null,
      userName: currentUser?.name || 'زائر',
      issue,
      createdAt: new Date().toISOString(),
    };
    setIssueReports(prev => [newIssueReport, ...prev]);
  };
  
  const handleSupportTicketSubmit = (details: string) => {
    const newTicket: SupportTicket = {
      id: supportTickets.length + 1,
      userId: currentUser?.id || null,
      userName: currentUser?.name || 'زائر',
      details,
      createdAt: new Date().toISOString(),
      status: 'open',
    };
    setSupportTickets(prev => [newTicket, ...prev]);
  };

  const handleAddService = (serviceData: Omit<Service, 'id' | 'status' | 'rejectionReason'>) => {
    const newService: Service = {
      ...serviceData,
      id: services.length + 1,
      status: 'pending',
      rejectionReason: null,
    };
    setServices(prev => [newService, ...prev]);
  };

  const handleDeleteService = (serviceId: number) => {
    setServices(prev => prev.filter(s => s.id !== serviceId));
  };

  const handleVerificationSubmit = (userId: number, documents: { front: string; back: string; }) => {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    const newRequest: VerificationRequest = {
      id: verificationRequests.length + 1,
      userId,
      userName: user.name,
      userAvatarUrl: user.avatarUrl,
      documents,
      status: 'pending',
    };
    setVerificationRequests(prev => [newRequest, ...prev]);
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, verificationStatus: 'pending' } : u));
    setFreelancers(prev => prev.map(f => f.id === userId ? { ...f, verificationStatus: 'pending' } : f));
    if (currentUser && currentUser.id === userId) {
        setCurrentUser(prev => prev ? { ...prev, verificationStatus: 'pending' as 'pending' } : null);
    }
  };

    const handleUpdateProjectStatus = (projectId: number, status: Project['status']) => {
        if (status === 'completed') {
            const project = projects.find(p => p.id === projectId);
            const proposal = project?.proposals.find(p => p.status === 'accepted');

            if (project && proposal && project.acceptedFreelancerId) {
                const price = proposal.bidAmount;
                const commission = price * platformSettings.commissionRate;
                const earnings = price - commission;

                setUsers(prevUsers => prevUsers.map(u => {
                    if (u.id === project.clientId) {
                        return { ...u, reservedBalance: (u.reservedBalance || 0) - price };
                    }
                    if (u.id === project.acceptedFreelancerId) {
                        return { 
                            ...u, 
                            walletBalance: (u.walletBalance || 0) + earnings,
                            reservedBalance: (u.reservedBalance || 0) - earnings,
                        };
                    }
                    return u;
                }));
                
                if (currentUser?.id === project.clientId) {
                    setCurrentUser(prev => prev ? { ...prev, reservedBalance: (prev.reservedBalance || 0) - price } : null);
                } else if (currentUser?.id === project.acceptedFreelancerId) {
                    setCurrentUser(prev => prev ? { ...prev, walletBalance: (prev.walletBalance || 0) + earnings, reservedBalance: (prev.reservedBalance || 0) - earnings } : null);
                }

                const freelancerEarningTx: Transaction = {
                    id: transactions.length + 1,
                    userId: project.acceptedFreelancerId,
                    type: 'earning',
                    description: `أرباح من مشروع "${project.title}"`,
                    amount: earnings,
                    date: new Date().toISOString(),
                    transactionCode: `EARN_P${project.id}_${Date.now()}`
                };
                const platformFeeTx: Transaction = {
                    id: transactions.length + 2,
                    userId: project.acceptedFreelancerId,
                    type: 'platform_fee',
                    description: `عمولة المنصة لمشروع "${project.title}"`,
                    amount: -commission,
                    date: new Date().toISOString(),
                    transactionCode: `FEE_P${project.id}_${Date.now()}`
                };
                setTransactions(prev => [freelancerEarningTx, platformFeeTx, ...prev]);
            }
        }
        setProjects(prev => prev.map(p => p.id === projectId ? { ...p, status } : p));
    };


  const handleAddFileToProject = (projectId: number, fileName: string) => {
    const newFile: ProjectFile = {
      id: files.length + 1,
      projectId,
      name: fileName,
      url: '#', 
      uploadedBy: currentUser!.name,
      timestamp: new Date().toISOString(),
    };
    setFiles(prev => [...prev, newFile]);
  };
  
  const handleAddFileToServiceOrder = (orderId: number, fileName: string) => {
    const newFile: ProjectFile = {
      id: Date.now(), // Using timestamp for a more unique ID
      orderId,
      name: fileName,
      url: '#', // Placeholder URL
      uploadedBy: currentUser!.name,
      timestamp: new Date().toISOString(),
    };
    setServiceOrders(prevOrders => prevOrders.map(o => 
      o.id === orderId 
        ? { ...o, files: [...o.files, newFile] } 
        : o
    ));
  };

  const handleAddProjectReview = (projectId: number, rating: number, comment: string) => {
    setProjects(prev => prev.map(p => p.id === projectId ? { ...p, review: { rating, comment } } : p));
    
    const project = projects.find(p => p.id === projectId);
    if (project && project.acceptedFreelancerId && currentUser) {
        const newReview: Review = {
            id: Date.now() + Math.random(),
            clientName: currentUser.name,
            clientAvatarUrl: currentUser.avatarUrl || '',
            rating,
            comment,
        };
        setFreelancers(prev => prev.map(f => {
            if (f.id === project.acceptedFreelancerId) {
                const existingReviews = f.reviews || [];
                const updatedReviews = [newReview, ...existingReviews];
                const newRating = updatedReviews.reduce((acc, r) => acc + r.rating, 0) / updatedReviews.length;
                return {
                    ...f,
                    reviews: updatedReviews,
                    rating: newRating,
                    reviewsCount: updatedReviews.length,
                };
            }
            return f;
        }));
    }
  };
  
   const handleAddServiceOrderReview = (orderId: number, rating: number, comment: string) => {
      const order = serviceOrders.find(o => o.id === orderId);
      if(!order || !currentUser) return;
      
      const newReview: Review = {
        id: Date.now(),
        clientName: currentUser.name,
        clientAvatarUrl: currentUser.avatarUrl || '',
        rating,
        comment
      };

      setServiceOrders(prev => prev.map(o => o.id === orderId ? { ...o, review: newReview } : o));

      setFreelancers(prev => prev.map(f => {
        if (f.id === order.freelancerId) {
            const existingReviews = f.reviews || [];
            const updatedReviews = [...existingReviews, newReview];
            const newRating = updatedReviews.reduce((acc, r) => acc + r.rating, 0) / updatedReviews.length;
            return { ...f, reviews: updatedReviews, rating: newRating, reviewsCount: updatedReviews.length };
        }
        return f;
      }));
  };

  const handleRaiseDispute = (projectId: number, reason: string) => {
    const project = projects.find(p => p.id === projectId);
    if(!project || !currentUser) return;

    const newDispute: Dispute = {
      id: disputes.length + 1,
      projectId,
      raisedBy: currentUser.id,
      reason,
      status: 'open',
      createdAt: new Date().toISOString(),
      conversationId: project.conversationId,
    };
    setDisputes(prev => [newDispute, ...prev]);
    handleUpdateProjectStatus(projectId, 'in-dispute');
  };
  
    const handleStartConversation = (otherUserId: number, contextMessage?: string) => {
    if (!currentUser) {
      handleNavigate({ page: 'auth' });
      return;
    }
    
    let conversation = conversations.find(c => 
      c.participantIds.includes(currentUser.id) && c.participantIds.includes(otherUserId)
    );

    if (!conversation) {
      conversation = {
        id: conversations.length + 1,
        participantIds: [currentUser.id, otherUserId],
        lastMessage: null,
        unreadCounts: {},
      };
      setConversations(prev => [...prev, conversation!]);
    }
    
    if (contextMessage) {
      const newMessage: Message = {
        id: Date.now(),
        conversationId: conversation.id,
        senderId: currentUser.id,
        text: contextMessage,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        read: false,
      };
      setMessages(prev => [...prev, newMessage]);
      setConversations(prev => prev.map(c => 
        c.id === conversation!.id ? { ...c, lastMessage: newMessage } : c
      ));
    }

    handleNavigate({ page: 'messages', params: { conversationId: conversation.id } });
  };


  const handleSendMessage = (conversationId: number, text: string) => {
    if (!currentUser) return;
    const newMessage: Message = {
      id: Date.now(),
      conversationId,
      senderId: currentUser.id,
      text,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      read: false,
    };
    setMessages(prev => [...prev, newMessage]);

    setConversations(prev => prev.map(c => {
      if (c.id === conversationId) {
        const otherUserId = c.participantIds.find(id => id !== currentUser.id)!;
        return {
          ...c,
          lastMessage: newMessage,
          unreadCounts: {
            ...c.unreadCounts,
            [otherUserId]: (c.unreadCounts[otherUserId] || 0) + 1
          }
        };
      }
      return c;
    }));

    const conversation = conversations.find(c => c.id === conversationId);
    if (conversation) {
        const otherUserId = conversation.participantIds.find(id => id !== currentUser.id);
        if (otherUserId) {
            const newNotification: Notification = {
                id: Date.now() + 1, 
                userId: otherUserId,
                type: 'new_message',
                actor: currentUser.name,
                actorAvatarUrl: currentUser.avatarUrl || '',
                message: `أرسل لك رسالة جديدة.`,
                timestamp: new Date().toISOString(),
                read: false,
            };
            supabase.channel(`user-notifications:${otherUserId}`).send({
                type: 'broadcast',
                event: 'new-notification',
                payload: { notification: newNotification },
            });
        }
    }
  };

const handleUpdateProposal = (proposalId: number, proposalData: { bidAmount: string, duration: string, coverLetter: string }) => {
    const updatedProposals = proposals.map(prop => 
        prop.id === proposalId 
            ? { ...prop, ...proposalData, bidAmount: parseInt(proposalData.bidAmount, 10) } 
            : prop
    );
    setProposals(updatedProposals);

    setProjects(prevProjects => prevProjects.map(p => ({
        ...p,
        proposals: p.proposals.map(prop => 
            prop.id === proposalId 
                ? { ...prop, ...proposalData, bidAmount: parseInt(proposalData.bidAmount, 10) } 
                : prop
        )
    })));
};

const handleUpdateProposalStatus = (proposalId: number, projectId: number, status: 'accepted' | 'rejected') => {
    let conversationIdForProject: number | undefined;
    let acceptedFreelancerIdForProject: number | undefined;

    if (status === 'accepted') {
        const project = projects.find(p => p.id === projectId);
        const proposal = project?.proposals.find(p => p.id === proposalId);

        if (project && proposal) {
            const client = users.find(u => u.id === project.clientId);
            if (client && (client.walletBalance ?? 0) >= proposal.bidAmount) {
                const price = proposal.bidAmount;
                const commission = price * platformSettings.commissionRate;
                const earnings = price - commission;
                
                setUsers(prev => prev.map(u => {
                    if (u.id === project.clientId) { // Client
                        return {
                            ...u,
                            walletBalance: (u.walletBalance || 0) - price,
                            reservedBalance: (u.reservedBalance || 0) + price
                        };
                    }
                    if (u.id === proposal.freelancerId) { // Freelancer
                        return { ...u, reservedBalance: (u.reservedBalance || 0) + earnings };
                    }
                    return u;
                }));

                if(currentUser && currentUser.id === project.clientId) {
                    setCurrentUser(prev => prev ? {
                        ...prev,
                        walletBalance: (prev.walletBalance || 0) - price,
                        reservedBalance: (prev.reservedBalance || 0) + price
                    } : null);
                }
            } else {
                 console.error(`Client ${client?.id} has insufficient funds.`);
            }

            const newConversation: Conversation = {
                id: Date.now(),
                participantIds: [project.clientId, proposal.freelancerId],
                projectId: project.id,
                lastMessage: null,
                unreadCounts: {},
            };
            setConversations(prev => [...prev, newConversation]);
            conversationIdForProject = newConversation.id;
            acceptedFreelancerIdForProject = proposal.freelancerId;

            const freelancer = users.find(u => u.id === proposal.freelancerId);
            if (client && freelancer) {
                const notificationMessage = `تهانينا! لقد تم قبول عرضك لمشروع "${project.title}".`;
                const newNotification: Notification = {
                    id: Date.now() + Math.random(),
                    userId: freelancer.id,
                    type: 'proposal_accepted',
                    actor: client.name,
                    actorAvatarUrl: client.avatarUrl || '',
                    message: notificationMessage,
                    timestamp: new Date().toISOString(),
                    read: false,
                };
                supabase.channel(`user-notifications:${freelancer.id}`).send({
                    type: 'broadcast',
                    event: 'new-notification',
                    payload: { notification: newNotification },
                });
            }
        }
    }
    
    setProjects(prevProjects => prevProjects.map(p => {
        if (p.id === projectId) {
            // FIX: Add explicit return type `Proposal` to the map callback to prevent type inference issues.
            const updatedProposals = p.proposals.map((prop): Proposal => {
                if (status === 'accepted') {
                    return prop.id === proposalId 
                        ? { ...prop, status: 'accepted' }
                        : { ...prop, status: 'rejected' };
                }
                return prop.id === proposalId ? { ...prop, status: 'rejected' } : prop;
            });
            
            return {
                ...p,
                status: status === 'accepted' ? 'in-progress' : p.status,
                acceptedFreelancerId: status === 'accepted' ? acceptedFreelancerIdForProject : p.acceptedFreelancerId,
                conversationId: status === 'accepted' ? conversationIdForProject : p.conversationId,
                proposals: updatedProposals
            };
        }
        return p;
    }));

    setProposals(prevProposals => prevProposals.map((prop): Proposal => {
        if (prop.projectId === projectId) {
            if (status === 'accepted') {
                return prop.id === proposalId 
                    ? { ...prop, status: 'accepted' } 
                    : { ...prop, status: 'rejected' };
            }
            return prop.id === proposalId ? { ...prop, status: 'rejected' } : prop;
        }
        return prop;
    }));
};

  const handleUpdateServiceOrderStatus = (orderId: number, status: ServiceOrder['status']) => {
    if (status === 'in-progress') {
        const order = serviceOrders.find(o => o.id === orderId);
        if (order) {
            const price = order.package.price;
            const commission = price * platformSettings.commissionRate;
            const earnings = price - commission;

            setUsers(prevUsers => prevUsers.map(u => {
                if (u.id === order.freelancerId) {
                    return { ...u, reservedBalance: (u.reservedBalance || 0) + earnings };
                }
                return u;
            }));

            if (currentUser?.id === order.freelancerId) {
                setCurrentUser(prev => prev ? { ...prev, reservedBalance: (prev.reservedBalance || 0) + earnings } : null);
            }
        }
    } else if (status === 'completed') {
        const order = serviceOrders.find(o => o.id === orderId);
        if (order) {
            const service = services.find(s => s.id === order.serviceId);
            const price = order.package.price;
            const commission = price * platformSettings.commissionRate;
            const earnings = price - commission;

            setUsers(prevUsers => prevUsers.map(u => {
                if (u.id === order.clientId) {
                    return { ...u, reservedBalance: (u.reservedBalance || 0) - price };
                }
                if (u.id === order.freelancerId) {
                    return { 
                        ...u, 
                        walletBalance: (u.walletBalance || 0) + earnings,
                        reservedBalance: (u.reservedBalance || 0) - earnings
                    };
                }
                return u;
            }));

            if (currentUser?.id === order.clientId) {
                setCurrentUser(prev => prev ? { ...prev, reservedBalance: (prev.reservedBalance || 0) - price } : null);
            } else if (currentUser?.id === order.freelancerId) {
                setCurrentUser(prev => prev ? { 
                    ...prev, 
                    walletBalance: (prev.walletBalance || 0) + earnings,
                    reservedBalance: (prev.reservedBalance || 0) - earnings
                } : null);
            }

            const freelancerEarningTx: Transaction = {
                id: transactions.length + 1,
                userId: order.freelancerId,
                type: 'earning',
                description: `أرباح من خدمة "${service?.title || 'service'}"`,
                amount: earnings,
                date: new Date().toISOString(),
                transactionCode: `EARN_S${order.id}_${Date.now()}`
            };
            const platformFeeTx: Transaction = {
                id: transactions.length + 2,
                userId: order.freelancerId,
                type: 'platform_fee',
                description: `عمولة المنصة لخدمة "${service?.title || 'service'}"`,
                amount: -commission,
                date: new Date().toISOString(),
                transactionCode: `FEE_S${order.id}_${Date.now()}`
            };
            setTransactions(prev => [freelancerEarningTx, platformFeeTx, ...prev]);
        }
    }
    setServiceOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };
  
    const handleOrderService = async (orderData: { serviceId: number; package: ServicePackage; details: string }): Promise<{ success: boolean; message: string; newOrder?: ServiceOrder }> => {
    if (!currentUser || currentUser.type !== 'client') {
      return { success: false, message: "يجب أن تكون عميلاً لطلب خدمة." };
    }
    if (!currentUser.walletBalance || currentUser.walletBalance < orderData.package.price) {
      return { success: false, message: "رصيدك غير كافٍ لإتمام الطلب." };
    }

    const service = services.find(s => s.id === orderData.serviceId);
    if (!service) return { success: false, message: "لم يتم العثور على الخدمة." };
    
    let conversation = conversations.find(c => 
        c.participantIds.includes(currentUser.id) && 
        c.participantIds.includes(service.freelancerId) &&
        !c.projectId // Ensure it's not a project conversation
    );

    let createdNewConversation = false;
    if(!conversation) {
        const newConversation: Conversation = {
            id: conversations.length + 1,
            participantIds: [currentUser.id, service.freelancerId],
            lastMessage: null,
            unreadCounts: {},
        };
        setConversations(prev => [...prev, newConversation]);
        conversation = newConversation;
        createdNewConversation = true;
    }

    const newOrder: ServiceOrder = {
      id: serviceOrders.length + 1,
      serviceId: orderData.serviceId,
      clientId: currentUser.id,
      freelancerId: service.freelancerId,
      package: orderData.package,
      requirements: orderData.details,
      status: 'pending-acceptance',
      createdAt: new Date().toISOString(),
      files: [],
      conversationId: conversation.id,
    };
    
    if (createdNewConversation) {
        setConversations(prev => prev.map(c => 
            c.id === conversation!.id ? { ...c, serviceOrderId: newOrder.id } : c
        ));
    }

    const price = orderData.package.price;
    
    setCurrentUser(prev => prev ? { ...prev, walletBalance: prev.walletBalance! - price, reservedBalance: (prev.reservedBalance || 0) + price } : null);
    
    setUsers(prev => prev.map(u => {
        if (u.id === currentUser.id) { // client
            return { ...u, walletBalance: u.walletBalance! - price, reservedBalance: (u.reservedBalance || 0) + price };
        }
        return u;
    }));
    
    setServiceOrders(prev => [newOrder, ...prev]);

    return { success: true, message: "تم إرسال طلبك بنجاح!", newOrder };
  };


  const renderPage = () => {
    if (currentUser?.status === 'banned') {
        return <BannedUserPage onContactSupport={() => handleNavigate({ page: 'contact' })} />;
    }
    switch (currentView.page) {
      case 'home':
        return <HomePage projects={projects} onNavigate={handleNavigate} />;
      case 'freelancers':
        return <FreelancersPage freelancers={freelancers} onNavigate={handleNavigate} />;
      case 'projects':
        return <ProjectsPage projects={projects} onNavigate={handleNavigate} />;
      case 'postProject':
        if (!currentUser || currentUser.type !== 'client') {
            handleNavigate({ page: 'auth' });
            return null;
        }
        return <PostProjectPage onPostProject={handlePostProject} currentUser={currentUser} onNavigate={handleNavigate} />;
      case 'freelancerProfile':
        const freelancer = freelancers.find(f => f.id === currentView.params?.id);
        const freelancerServices = services.filter(s => s.freelancerId === currentView.params?.id);
        return freelancer ? <FreelancerProfilePage freelancer={freelancer} services={freelancerServices} onNavigate={handleNavigate} onStartConversation={handleStartConversation} /> : <FreelancersPage freelancers={freelancers} onNavigate={handleNavigate} />;
      case 'projectDetails':
        const project = projects.find(p => p.id === currentView.params?.id);
        return project ? <ProjectDetailsPage 
                          project={project} 
                          onNavigate={handleNavigate} 
                          currentUser={currentUser} 
                          onAddNewProposal={handleAddNewProposal}
                          onUpdateProposal={handleUpdateProposal}
                          onUpdateProposalStatus={handleUpdateProposalStatus}
                          onStartConversation={handleStartConversation}
                          freelancers={freelancers}
                        /> : <ProjectsPage projects={projects} onNavigate={handleNavigate} />;
      case 'dashboard':
          if (!currentUser || currentUser.type !== 'client') {
              handleNavigate({ page: 'auth' });
              return null;
          }
          return <ClientDashboardPage 
                      user={currentUser}
                      projects={projects.filter(p => p.clientId === currentUser.id)}
                      proposals={proposals}
                      serviceOrders={serviceOrders.filter(so => so.clientId === currentUser.id)}
                      services={services}
                      freelancers={freelancers}
                      onNavigate={handleNavigate}
                      onWalletRequest={handleWalletRequest}
                      transactions={transactions.filter(t => t.userId === currentUser.id)}
                      creditRequests={creditRequests.filter(cr => cr.userId === currentUser.id)}
                      onUpdateClientProfile={handleUpdateClientProfile}
                      onSwitchToFreelancer={handleSwitchToFreelancer}
                  />;
       case 'auth':
        return <AuthPage onLogin={handleLogin} onSignup={handleSignup} onNavigate={handleNavigate} />;
      case 'admin':
        if (!currentUser || currentUser.type !== 'admin') {
            handleNavigate({ page: 'auth' });
            return null;
        }
        return <AdminPage 
            users={users}
            projects={projects}
            services={services}
            freelancers={freelancers}
            creditRequests={creditRequests}
            transactions={transactions}
            verificationRequests={verificationRequests}
            proposals={proposals}
            disputes={disputes}
            conversations={conversations}
            messages={messages}
            platformSettings={platformSettings}
            flaggedContent={flaggedContent}
            suggestions={suggestions}
            issueReports={issueReports}
            supportTickets={supportTickets}
            onUpdateUserStatus={handleUpdateUserStatus}
            onDeleteProject={handleDeleteProject}
            onReviewService={handleReviewService}
            onSendNotification={handleSendNotification}
            onAddCredit={handleAddCredit}
            onApproveCreditRequest={handleApproveCreditRequest}
            onReviewVerification={handleReviewVerification}
            onResolveDispute={handleResolveDispute}
            onNavigate={handleNavigate}
            onUpdatePlatformSettings={handleUpdatePlatformSettings}
            onLoginAsUser={handleLoginAsUser}
            activeTab={(currentView.params?.tab as AdminTab) || 'dashboard'}
            viewingUser={null}
        />;
      case 'adminUserDetails':
        if (!currentUser || currentUser.type !== 'admin' || !currentView.params?.userId) {
            handleNavigate({ page: 'auth' });
            return null;
        }
        const userToView = users.find(u => u.id === currentView.params!.userId);
        const freelancerToView = freelancers.find(f => f.id === currentView.params!.userId);
        const combinedUser = userToView ? { ...userToView, ...freelancerToView } : null;

        if (!combinedUser) {
            handleNavigate({ page: 'admin', params: { tab: 'users' }});
            return null;
        }
        
        return <AdminPage 
            users={users}
            projects={projects}
            services={services}
            freelancers={freelancers}
            creditRequests={creditRequests}
            transactions={transactions}
            verificationRequests={verificationRequests}
            proposals={proposals}
            disputes={disputes}
            conversations={conversations}
            messages={messages}
            platformSettings={platformSettings}
            flaggedContent={flaggedContent}
            suggestions={suggestions}
            issueReports={issueReports}
            supportTickets={supportTickets}
            onUpdateUserStatus={handleUpdateUserStatus}
            onDeleteProject={handleDeleteProject}
            onReviewService={handleReviewService}
            onSendNotification={handleSendNotification}
            onAddCredit={handleAddCredit}
            onApproveCreditRequest={handleApproveCreditRequest}
            onReviewVerification={handleReviewVerification}
            onResolveDispute={handleResolveDispute}
            onNavigate={handleNavigate}
            onUpdatePlatformSettings={handleUpdatePlatformSettings}
            onLoginAsUser={handleLoginAsUser}
            activeTab={'users'}
            viewingUser={combinedUser}
        />;
      case 'profileSettings':
        if (!currentUser || currentUser.type !== 'freelancer') {
            handleNavigate({ page: 'auth' });
            return null;
        }
        const freelancerUser = freelancers.find(f => f.id === currentUser.id);
        if(!freelancerUser) {
            handleNavigate({ page: 'home' });
            return null;
        }
        return <ProfileSettingsPage
          user={freelancerUser}
          services={services.filter(s => s.freelancerId === currentUser.id)}
          serviceOrders={serviceOrders.filter(so => so.freelancerId === currentUser.id)}
          onUpdateProfile={handleUpdateProfile}
          onNavigate={handleNavigate}
          onAddService={handleAddService}
          onDeleteService={handleDeleteService}
          onVerificationSubmit={handleVerificationSubmit}
          onWalletRequest={handleWalletRequest}
          initialTab={currentView.params?.tab}
          action={currentView.params?.action}
          users={users}
          projects={projects}
          proposals={proposals}
          milestones={milestones}
          transactions={transactions.filter(t => t.userId === currentUser.id)}
          creditRequests={creditRequests.filter(cr => cr.userId === currentUser.id)}
        />;
      case 'workspace':
        const wsProject = projects.find(p => p.id === currentView.params?.id);
        if (!wsProject || !currentUser) return <ProjectsPage projects={projects} onNavigate={handleNavigate} />;
        const opponentId = currentUser.id === wsProject.clientId ? wsProject.acceptedFreelancerId : wsProject.clientId;
        const opponent = users.find(u => u.id === opponentId);
        return <WorkspacePage
            project={wsProject}
            proposals={wsProject.proposals}
            files={files.filter(f => f.projectId === wsProject.id)}
            currentUser={currentUser}
            opponent={opponent}
            conversation={conversations.find(c => c.id === wsProject.conversationId)}
            messages={messages.filter(m => m.conversationId === wsProject.conversationId)}
            onUpdateProjectStatus={handleUpdateProjectStatus}
            onAddFile={handleAddFileToProject}
            onAddReview={handleAddProjectReview}
            onRaiseDispute={handleRaiseDispute}
            onSendMessage={handleSendMessage}
        />;
      case 'messages':
        if (!currentUser) return <AuthPage onLogin={handleLogin} onSignup={handleSignup} onNavigate={handleNavigate} />;
        return <MessagesPage 
            currentUser={currentUser}
            users={users}
            conversations={conversations}
            messages={messages}
            onSendMessage={handleSendMessage}
            onNavigate={handleNavigate}
            activeConversationId={currentView.params?.conversationId}
        />
      case 'services':
        return <ServicesPage services={services} freelancers={freelancers} onNavigate={handleNavigate} />;
      case 'portfolio':
        return <PortfolioPage freelancers={freelancers} onNavigate={handleNavigate} />;
      case 'serviceDetails':
        const service = services.find(s => s.id === currentView.params?.id);
        const serviceFreelancer = freelancers.find(f => f.id === service?.freelancerId);
        return (service && serviceFreelancer) ? <ServiceDetailsPage 
            service={service}
            freelancer={serviceFreelancer}
            currentUser={currentUser}
            onNavigate={handleNavigate}
            onStartConversation={handleStartConversation}
            onOrderService={handleOrderService}
        /> : <ServicesPage services={services} freelancers={freelancers} onNavigate={handleNavigate} />;
      case 'serviceWorkspace':
        const order = serviceOrders.find(o => o.id === currentView.params?.id);
        if (!order || !currentUser) return <HomePage projects={projects} onNavigate={handleNavigate} />;
        const serviceForWorkspace = services.find(s => s.id === order.serviceId);
        const opponentIdForService = currentUser.id === order.clientId ? order.freelancerId : order.clientId;
        const opponentForService = users.find(u => u.id === opponentIdForService);
        if(!serviceForWorkspace || !opponentForService) return <HomePage projects={projects} onNavigate={handleNavigate} />;
        return <ServiceWorkspacePage
            order={order}
            service={serviceForWorkspace}
            currentUser={currentUser}
            opponent={opponentForService}
            conversation={conversations.find(c => c.id === order.conversationId)}
            messages={messages.filter(m => m.conversationId === order.conversationId)}
            onUpdateStatus={handleUpdateServiceOrderStatus}
            onAddFile={handleAddFileToServiceOrder}
            onAddReview={handleAddServiceOrderReview}
            onSendMessage={handleSendMessage}
        />
      case 'howItWorks': return <HowItWorksPage />;
      case 'whyMunjiz': return <WhyMunjizPage />;
      case 'helpCenter': return <HelpCenterPage />;
      case 'terms': return <TermsOfServicePage />;
      case 'privacy': return <PrivacyPolicyPage />;
      case 'suggestions':
        return <SuggestionsPage 
                    currentUser={currentUser} 
                    onSuggestionSubmit={handleSuggestionSubmit} 
                    onIssueReportSubmit={handleIssueReportSubmit} 
                />;
      case 'contact':
        return <ContactSupportPage currentUser={currentUser} onSubmit={handleSupportTicketSubmit} />;
      case 'presentation':
        return <PresentationPage onNavigate={handleNavigate} />;
      case 'portfolioItemDetails':
        const freelancerForPortfolio = freelancers.find(f => f.id === currentView.params?.freelancerId);
        const portfolioItem = freelancerForPortfolio?.portfolio.find(p => p.id === currentView.params?.portfolioItemId);
        return (freelancerForPortfolio && portfolioItem) ? <PortfolioItemDetailsPage 
            item={portfolioItem}
            freelancer={freelancerForPortfolio}
            onNavigate={handleNavigate}
            onStartConversation={handleStartConversation}
        /> : <PortfolioPage freelancers={freelancers} onNavigate={handleNavigate} />;
      default:
        return <HomePage projects={projects} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-200 transition-colors duration-300">
       <Header 
        onNavigate={handleNavigate} 
        currentUser={currentUser}
        onLogout={handleLogout}
        notifications={notifications}
        conversations={conversations}
        serviceOrders={serviceOrders}
        projects={projects}
        theme={theme}
        onThemeToggle={handleThemeToggle}
      />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
