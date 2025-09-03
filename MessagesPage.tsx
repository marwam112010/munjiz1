import React, { useState, useEffect, useRef } from 'react';
import { User, Conversation, Message } from '../types';
import { PageState } from '../App';
import PaperAirplaneIcon from './icons/PaperAirplaneIcon';
import ChatBubbleLeftRightIcon from './icons/ChatBubbleLeftRightIcon';

interface MessagesPageProps {
    currentUser: User;
    users: User[];
    conversations: Conversation[];
    messages: Message[];
    onSendMessage: (conversationId: number, text: string) => void;
    onNavigate: (page: PageState) => void;
    activeConversationId?: number;
}

const MessagesPage: React.FC<MessagesPageProps> = ({ currentUser, users, conversations, messages, onSendMessage, onNavigate, activeConversationId }) => {
    const [selectedConversationId, setSelectedConversationId] = useState<number | null>(activeConversationId || null);
    const [messageText, setMessageText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (activeConversationId) {
            setSelectedConversationId(activeConversationId);
        }
    }, [activeConversationId]);

     useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, selectedConversationId]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (messageText.trim() && selectedConversationId) {
            onSendMessage(selectedConversationId, messageText);
            setMessageText('');
        }
    };
    
    const userConversations = conversations
        .filter(c => c.participantIds.includes(currentUser.id) && !c.projectId && !c.serviceOrderId)
        .sort((a, b) => {
            const timeA = a.lastMessage ? new Date(a.lastMessage.id).getTime() : 0;
            const timeB = b.lastMessage ? new Date(b.lastMessage.id).getTime() : 0;
            return timeB - timeA;
        });

    const selectedConversation = conversations.find(c => c.id === selectedConversationId);
    const conversationMessages = selectedConversation ? messages.filter(m => m.conversationId === selectedConversation.id) : [];
    const otherUser = selectedConversation ? users.find(u => u.id === selectedConversation.participantIds.find(id => id !== currentUser.id)) : null;

    return (
        <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
            <div className="container mx-auto h-[calc(100vh-80px)] flex">
                {/* Conversations List (Sidebar) */}
                <aside className="w-1/3 border-l border-slate-200 dark:border-r dark:border-l-0 dark:border-slate-700 h-full flex flex-col">
                    <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex-shrink-0">
                        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">الرسائل</h2>
                    </div>
                    <div className="overflow-y-auto flex-grow">
                        {userConversations.map(conv => {
                            const participant = users.find(u => u.id === conv.participantIds.find(id => id !== currentUser.id));
                            if (!participant) return null;
                            const isSelected = selectedConversationId === conv.id;
                            const unreadCount = conv.unreadCounts[currentUser.id] || 0;
                            return (
                                <div
                                    key={conv.id}
                                    onClick={() => onNavigate({ page: 'messages', params: { conversationId: conv.id }})}
                                    className={`p-4 flex items-center space-x-3 rtl:space-x-reverse cursor-pointer border-b border-slate-100 dark:border-slate-800 ${isSelected ? 'bg-amber-50 dark:bg-amber-900/50' : 'hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                                >
                                    <div className="relative flex-shrink-0">
                                        <img src={participant.avatarUrl} alt={participant.name} className="w-12 h-12 rounded-full object-cover"/>
                                        {unreadCount > 0 && (
                                            <span className="absolute top-0 right-0 block h-3 w-3 rounded-full bg-amber-500 ring-2 ring-white dark:ring-slate-900" />
                                        )}
                                    </div>
                                    <div className="flex-grow overflow-hidden">
                                        <div className="flex justify-between items-center">
                                            <h3 className="font-semibold text-slate-800 dark:text-slate-100 truncate">{participant.name}</h3>
                                            <p className="text-xs text-slate-400 dark:text-slate-500 flex-shrink-0">{conv.lastMessage?.timestamp}</p>
                                        </div>
                                        <p className={`text-sm truncate ${unreadCount > 0 ? 'text-slate-800 dark:text-slate-200 font-semibold' : 'text-slate-500 dark:text-slate-400'}`}>
                                            {conv.lastMessage ? (conv.lastMessage.senderId === currentUser.id ? `أنت: ${conv.lastMessage.text}` : conv.lastMessage.text) : 'ابدأ المحادثة'}
                                        </p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </aside>

                {/* Chat Window */}
                <main className="w-2/3 h-full flex flex-col">
                    {selectedConversation && otherUser ? (
                        <>
                            <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center space-x-3 rtl:space-x-reverse flex-shrink-0">
                                <img src={otherUser.avatarUrl} alt={otherUser.name} className="w-10 h-10 rounded-full object-cover"/>
                                <div>
                                    <h3 className="font-bold text-slate-800 dark:text-slate-100">{otherUser.name}</h3>
                                </div>
                            </header>
                            <div className="flex-grow p-6 overflow-y-auto bg-slate-50 dark:bg-slate-800">
                                <div className="space-y-4">
                                     {conversationMessages.map(msg => {
                                        const isCurrentUser = msg.senderId === currentUser.id;
                                        return (
                                            <div key={msg.id} className={`flex items-end gap-2 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                                                {!isCurrentUser && <img src={otherUser.avatarUrl} alt={otherUser.name} className="w-6 h-6 rounded-full" />}
                                                <div className={`max-w-md p-3 rounded-2xl ${isCurrentUser ? 'bg-amber-500 text-white rounded-br-lg' : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 rounded-bl-lg'}`}>
                                                    <p>{msg.text}</p>
                                                </div>
                                            </div>
                                        )
                                     })}
                                     <div ref={messagesEndRef} />
                                </div>
                            </div>
                            <footer className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 flex-shrink-0">
                                <form onSubmit={handleSendMessage} className="relative">
                                    <input
                                        type="text"
                                        value={messageText}
                                        onChange={e => setMessageText(e.target.value)}
                                        placeholder="اكتب رسالتك هنا..."
                                        className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent rounded-full py-3 px-5 pr-12 text-slate-800 dark:text-slate-200 focus:bg-white dark:focus:bg-slate-800 focus:border-amber-500"
                                    />
                                    <button type="submit" className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-amber-500 text-white rounded-full hover:bg-amber-600 transition-colors">
                                        <PaperAirplaneIcon className="w-5 h-5"/>
                                    </button>
                                </form>
                            </footer>
                        </>
                    ) : (
                        <div className="flex-grow flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800 text-center p-8">
                            <ChatBubbleLeftRightIcon className="w-24 h-24 text-slate-300 dark:text-slate-600" />
                            <h2 className="mt-4 text-2xl font-bold text-slate-800 dark:text-slate-100">مرحباً بك في رسائل مُنجِز</h2>
                            <p className="mt-2 text-slate-500 dark:text-slate-400 max-w-sm">اختر محادثة من القائمة على اليمين لبدء الدردشة، أو تواصل مع مستقل جديد من خلال صفحته الشخصية.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default MessagesPage;
