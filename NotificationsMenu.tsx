import React from 'react';
import { Notification } from '../types';
import { PageState } from '../App';
import Logo from './icons/Logo';
import DocumentCheckIcon from './icons/DocumentCheckIcon';

interface NotificationsMenuProps {
    notifications: Notification[];
    onNavigate: (page: PageState) => void;
    onClose: () => void;
}

const NotificationTypeHeader = ({ type }: { type: Notification['type'] }) => {
    const typeMap = {
        follow: 'متابع جديد',
        service_approval: 'التحقق من الخدمة',
        service_rejection: 'التحقق من الخدمة',
        comment: 'تعليق جديد',
        document_verification: 'التحقق من المستند',
    };
    return <span className="font-bold text-slate-800 dark:text-slate-100">{typeMap[type]}</span>;
}

const NotificationIcon = ({ actorAvatarUrl }: { actorAvatarUrl: string }) => {
    if (actorAvatarUrl === 'logo') {
        return <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center"><Logo className="w-6 h-6 text-amber-500"/></div>
    }
    if (actorAvatarUrl === 'doc') {
         return <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center"><DocumentCheckIcon className="w-6 h-6 text-slate-500"/></div>
    }
    return <img src={actorAvatarUrl} alt="actor avatar" className="w-10 h-10 rounded-full object-cover" />;
};


const NotificationsMenu: React.FC<NotificationsMenuProps> = ({ notifications, onNavigate, onClose }) => {
    
    const handleSettingsClick = () => {
        onNavigate({ page: 'profileSettings', params: { tab: 'settings' } });
        onClose();
    };

    return (
        <div className="absolute left-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden animate-fade-in-down z-50">
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">الإشعارات</h3>
                <a href="#" onClick={(e) => { e.preventDefault(); handleSettingsClick(); }} className="text-sm font-semibold text-amber-600 dark:text-amber-500 hover:underline">
                    إدارة التفضيلات
                </a>
            </div>
            
            {notifications.length === 0 ? (
                <div className="p-8 text-center">
                    <p className="font-semibold text-slate-700 dark:text-slate-200">ليس هناك جديد</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">عد لاحقًا لمشاهدة أحدث الاشعارات.</p>
                </div>
            ) : (
                <div className="max-h-96 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700">
                    {notifications.map(notification => (
                        <div key={notification.id} className={`p-4 flex items-start space-x-3 rtl:space-x-reverse hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${!notification.read ? 'bg-amber-50 dark:bg-amber-900/50' : ''}`}>
                            <div className="flex-shrink-0">
                                <NotificationIcon actorAvatarUrl={notification.actorAvatarUrl} />
                            </div>
                            <div className="flex-grow text-sm">
                                <p className="text-slate-600 dark:text-slate-300">
                                    <NotificationTypeHeader type={notification.type} />
                                    {' '}
                                    {notification.type !== 'follow' && notification.actor !== 'Munjiz' && (
                                        <span className="font-semibold text-slate-800 dark:text-slate-100">{notification.actor}</span>
                                    )}
                                    {notification.message}
                                    {notification.context && (
                                        <span className="font-semibold text-slate-700 dark:text-slate-200"> : {notification.context}</span>
                                    )}
                                </p>
                                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{notification.timestamp}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default NotificationsMenu;