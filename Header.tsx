

import React, { useState, useRef, useEffect } from 'react';
import { User, Notification, Conversation, ServiceOrder, Project } from '../types';
import { PageState, Theme } from '../App';
import Logo from './icons/Logo';
import ChevronDownIcon from './icons/ChevronDownIcon';
import UserCircleIcon from './icons/UserCircleIcon';
import HomeIcon from './icons/HomeIcon';
import WalletIcon from './icons/WalletIcon';
import Cog6ToothIcon from './icons/Cog6ToothIcon';
import ArrowRightOnRectangleIcon from './icons/ArrowRightOnRectangleIcon';
import BriefcaseIcon from './icons/BriefcaseIcon';
import BellIcon from './icons/BellIcon';
import NotificationsMenu from './NotificationsMenu';
import PlusIcon from './icons/PlusIcon';
import ShieldExclamationIcon from './icons/ShieldExclamationIcon';
import CheckBadgeIcon from './icons/CheckBadgeIcon';
import EnvelopeIcon from './icons/EnvelopeIcon';
import SunIcon from './icons/SunIcon';
import MoonIcon from './icons/MoonIcon';
import PresentationChartBarIcon from './icons/PresentationChartBarIcon';

interface HeaderProps {
  onNavigate: (page: PageState) => void;
  currentUser: User | null;
  onLogout: () => void;
  notifications: Notification[];
  conversations: Conversation[];
  serviceOrders: ServiceOrder[];
  projects: Project[];
  theme: Theme;
  onThemeToggle: () => void;
}

const ThemeToggle: React.FC<{ theme: Theme, onToggle: () => void }> = ({ theme, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="p-2 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-200 transition-colors"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? <MoonIcon className="h-6 w-6" /> : <SunIcon className="h-6 w-6" />}
    </button>
  );
};

const UserMenu: React.FC<{ user: User, onNavigate: (page: PageState) => void, onLogout: () => void }> = ({ user, onNavigate, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuRef]);

  const freelancerMenuItems = [
    { label: 'الحساب الشخصي', icon: <UserCircleIcon className="w-5 h-5" />, action: () => onNavigate({ page: 'freelancerProfile', params: { id: user.id } }) },
    { label: 'لوحة التحكم', icon: <HomeIcon className="w-5 h-5" />, action: () => onNavigate({ page: 'profileSettings', params: { tab: 'dashboard' } }) },
    { label: 'الرصيد', icon: <WalletIcon className="w-5 h-5" />, action: () => onNavigate({ page: 'profileSettings', params: { tab: 'wallet' } }) },
    { label: 'الإعدادات', icon: <Cog6ToothIcon className="w-5 h-5" />, action: () => onNavigate({ page: 'profileSettings', params: { tab: 'settings' } }) },
  ];
  
  const clientMenuItems = [
    { label: 'لوحة التحكم', icon: <HomeIcon className="w-5 h-5" />, action: () => onNavigate({ page: 'dashboard' }) },
    { label: 'المشاريع الخاصة بي', icon: <BriefcaseIcon className="w-5 h-5" />, action: () => onNavigate({ page: 'dashboard' }) },
    // Settings for client can be added here in the future
  ];

  const adminMenuItems = [
    { label: 'لوحة التحكم', icon: <ShieldExclamationIcon className="w-5 h-5" />, action: () => onNavigate({ page: 'admin' }) },
  ];

  let menuItems;
  switch (user.type) {
    case 'freelancer':
      menuItems = freelancerMenuItems;
      break;
    case 'client':
      menuItems = clientMenuItems;
      break;
    case 'admin':
      menuItems = adminMenuItems;
      break;
    default:
      menuItems = [];
  }

  return (
    <div className="relative" ref={menuRef}>
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center space-x-2 rtl:space-x-reverse hover:bg-slate-100 dark:hover:bg-slate-700 p-1.5 rounded-full transition-colors">
        <img src={user.avatarUrl} alt={user.name} className="w-9 h-9 rounded-full object-cover" />
        <span className="text-slate-700 dark:text-slate-200 font-semibold hidden sm:inline">{user.name.split(' ')[0]}</span>
        <ChevronDownIcon className={`w-5 h-5 text-slate-500 dark:text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden animate-fade-in-down z-50">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <img src={user.avatarUrl} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-100 text-md truncate flex items-center">
                  {user.name}
                  {user.verificationStatus === 'approved' && <CheckBadgeIcon className="w-5 h-5 text-blue-500 mr-1" />}
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-sm">{user.email}</p>
              </div>
            </div>
          </div>
          <nav className="py-2">
            {menuItems.map(item => (
              <a
                key={item.label}
                href="#"
                onClick={(e) => { e.preventDefault(); item.action(); setIsOpen(false); }}
                className="flex items-center px-4 py-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-amber-600 dark:hover:text-amber-500 transition-colors"
              >
                <span className="ml-3 text-slate-400 dark:text-slate-500">{item.icon}</span>
                <span className="font-semibold">{item.label}</span>
              </a>
            ))}
          </nav>
          <div className="p-2 border-t border-slate-200 dark:border-slate-700">
            <button
              onClick={() => { onLogout(); setIsOpen(false); }}
              className="w-full flex items-center px-4 py-2.5 text-slate-600 dark:text-slate-300 hover:bg-red-50 dark:hover:bg-red-900/40 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors"
            >
              <span className="ml-3 text-slate-400 dark:text-slate-500"><ArrowRightOnRectangleIcon className="w-5 h-5" /></span>
              <span className="font-semibold">تسجيل الخروج</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


const Header: React.FC<HeaderProps> = ({ onNavigate, currentUser, onLogout, notifications, conversations, serviceOrders, projects, theme, onThemeToggle }) => {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const notificationsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [notificationsRef]);

  const userNotifications = currentUser 
    ? notifications.filter(n => !n.userId || n.userId === currentUser.id)
    : [];

  const totalUnreadMessages = currentUser 
    ? conversations.reduce((acc, c) => acc + (c.unreadCounts[currentUser.id] || 0), 0)
    : 0;

  const clientHasTasks = currentUser?.type === 'client' && (serviceOrders.some(o => o.clientId === currentUser.id) || projects.some(p => p.clientId === currentUser.id && p.status === 'in-progress'));
  const freelancerHasTasks = currentUser?.type === 'freelancer' && (serviceOrders.some(o => o.freelancerId === currentUser.id) || projects.some(p => p.acceptedFreelancerId === currentUser.id && p.status === 'in-progress'));

  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-sm dark:shadow-slate-800/50 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          
          <div className="flex items-center">
            <div onClick={() => onNavigate({ page: 'home' })} className="flex items-center space-x-3 rtl:space-x-reverse cursor-pointer">
              <Logo className="w-9 h-9 text-amber-500" />
              <span className="text-3xl font-bold text-slate-900 dark:text-white">مُنجِز</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-1 text-slate-600 dark:text-slate-300">
            <a href="#" onClick={(e) => {e.preventDefault(); onNavigate({ page: 'freelancers' })}} className="text-lg font-semibold px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">ابحث عن مستقلين</a>
            <a href="#" onClick={(e) => {e.preventDefault(); onNavigate({ page: 'projects' })}} className="text-lg font-semibold px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">تصفح المشاريع</a>
            <a href="#" onClick={(e) => {e.preventDefault(); onNavigate({ page: 'services' })}} className="text-lg font-semibold px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">الخدمات</a>
            <a href="#" onClick={(e) => {e.preventDefault(); onNavigate({ page: 'portfolio' })}} className="text-lg font-semibold px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">معرض الأعمال</a>
            <a href="#" onClick={(e) => {e.preventDefault(); onNavigate({ page: 'presentation' })}} className="text-lg font-semibold px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">العرض التقديمي</a>
            {clientHasTasks && (
              <a href="#" onClick={(e) => {e.preventDefault(); onNavigate({ page: 'dashboard' })}} className="text-lg font-semibold px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">مهامي</a>
            )}
            {freelancerHasTasks && (
              <a href="#" onClick={(e) => {e.preventDefault(); onNavigate({ page: 'profileSettings', params: { tab: 'tasks' } })}} className="text-lg font-semibold px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">المهام</a>
            )}
          </nav>
          
          <div className="flex items-center space-x-2">
            {currentUser ? (
              <>
                {currentUser.type === 'client' && (
                  <button 
                    onClick={() => onNavigate({ page: 'postProject' })}
                    className="bg-amber-500 text-white font-semibold px-5 py-2 rounded-lg shadow-md hover:bg-amber-600 transition-transform hover:scale-105"
                  >
                    أنشر مشروع
                  </button>
                )}
                {currentUser.type === 'freelancer' && (
                  <button
                    onClick={() => onNavigate({ page: 'profileSettings', params: { tab: 'services', action: 'add' } })}
                    className="flex items-center bg-amber-500 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-amber-600 transition-transform hover:scale-105"
                    aria-label="أضف خدمة جديدة"
                  >
                    <PlusIcon className="w-5 h-5 ml-1" />
                    <span className="hidden sm:inline">أضف خدمة</span>
                  </button>
                )}
                <button
                    onClick={() => onNavigate({ page: 'messages' })}
                    className="relative p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                    aria-label="الرسائل"
                  >
                    <EnvelopeIcon className="h-6 w-6" />
                    {totalUnreadMessages > 0 && (
                      <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500 ring-2 ring-white dark:ring-slate-800"></span>
                      </span>
                    )}
                  </button>
                <div className="relative" ref={notificationsRef}>
                  <button 
                    onClick={() => setIsNotificationsOpen(prev => !prev)}
                    className="relative p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                    aria-label="الإشعارات"
                  >
                    <BellIcon className="h-6 w-6" />
                    {userNotifications.some(n => !n.read) && (
                      <span className="absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-800" />
                    )}
                  </button>
                   {isNotificationsOpen && (
                    <NotificationsMenu 
                      notifications={userNotifications}
                      onNavigate={onNavigate} 
                      onClose={() => setIsNotificationsOpen(false)}
                    />
                  )}
                </div>
                <div className="w-px h-6 bg-slate-200 dark:bg-slate-700"></div>
                <ThemeToggle theme={theme} onToggle={onThemeToggle} />
                <UserMenu user={currentUser} onNavigate={onNavigate} onLogout={onLogout} />
              </>
            ) : (
              <>
                <ThemeToggle theme={theme} onToggle={onThemeToggle} />
                <button 
                  onClick={() => onNavigate({ page: 'auth' })}
                  className="bg-amber-500 text-white font-semibold px-5 py-2 rounded-lg shadow-md hover:bg-amber-600 transition-transform hover:scale-105"
                >
                  تسجيل الدخول
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
