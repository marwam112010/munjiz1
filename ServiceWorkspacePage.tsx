import React, { useState, useRef, useEffect } from 'react';
import { ServiceOrder, Service, User, ProjectFile, Conversation, Message } from '../types';
import FolderPlusIcon from './icons/FolderPlusIcon';
import StarIcon from './icons/StarIcon';
import PaperAirplaneIcon from './icons/PaperAirplaneIcon';
import PaperClipIcon from './icons/PaperClipIcon';
import ReviewModal from './modals/ReviewModal';

interface ServiceWorkspacePageProps {
  order: ServiceOrder;
  service: Service;
  currentUser: User;
  opponent: User;
  conversation: Conversation | undefined;
  messages: Message[];
  onUpdateStatus: (orderId: number, status: ServiceOrder['status']) => void;
  onAddFile: (orderId: number, fileName: string) => void;
  onAddReview: (orderId: number, rating: number, comment: string) => void;
  onSendMessage: (conversationId: number, text: string) => void;
}

const ServiceWorkspacePage: React.FC<ServiceWorkspacePageProps> = ({ order, service, currentUser, opponent, conversation, messages, onUpdateStatus, onAddFile, onAddReview, onSendMessage }) => {
  const isClient = currentUser.type === 'client';
  const [messageText, setMessageText] = useState('');
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      onAddFile(order.id, file.name);
      e.target.value = '';
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageText.trim() && conversation) {
      onSendMessage(conversation.id, messageText);
      setMessageText('');
    }
  };

  const handleReviewSubmit = (rating: number, comment: string) => {
    onAddReview(order.id, rating, comment);
    setIsReviewModalOpen(false);
  };
  
  const serviceIsCompleted = order.status === 'completed';

  const ActionButtons: React.FC = () => {
    if (serviceIsCompleted) return null;

    if (!isClient) { // Freelancer's actions
      if (order.status === 'pending-acceptance') {
        return (
          <div className="flex gap-3">
            <button onClick={() => onUpdateStatus(order.id, 'cancelled')} className="flex-1 bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600">رفض الطلب</button>
            <button onClick={() => onUpdateStatus(order.id, 'in-progress')} className="flex-1 bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600">قبول وبدء العمل</button>
          </div>
        );
      }
      if (order.status === 'in-progress') {
        return <button onClick={() => onUpdateStatus(order.id, 'delivered')} className="w-full bg-blue-500 text-white font-bold py-3 rounded-lg hover:bg-blue-600">تسليم العمل</button>;
      }
    }
    
    if (isClient) { // Client's actions
      if (order.status === 'delivered') {
        return (
            <div className="flex gap-3">
                 <button onClick={() => onUpdateStatus(order.id, 'in-progress')} className="flex-1 bg-slate-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-slate-600">طلب تعديلات</button>
                 <button onClick={() => { onUpdateStatus(order.id, 'completed'); setIsReviewModalOpen(true); }} className="flex-1 bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600">قبول التسليم</button>
            </div>
        )
      }
    }
    return null;
  };

  const StatusTimeline: React.FC = () => {
    const statuses: ServiceOrder['status'][] = ['pending-acceptance', 'in-progress', 'delivered', 'completed'];
    const statusLabels = { 'pending-acceptance': 'قبول الطلب', 'in-progress': 'قيد التنفيذ', 'delivered': 'التسليم', 'completed': 'الاكتمال' };
    const currentIndex = statuses.indexOf(order.status);

    return (
        <div className="flex justify-between items-center text-xs text-center px-2 py-4">
            {statuses.map((status, index) => (
                <React.Fragment key={status}>
                    <div className={`flex flex-col items-center w-20 ${index <= currentIndex ? 'text-amber-600 dark:text-amber-500' : 'text-slate-400 dark:text-slate-500'}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${index <= currentIndex ? 'bg-amber-500 border-amber-500 text-white' : 'bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600'}`}>
                            {index < currentIndex ? '✓' : index + 1}
                        </div>
                        <p className="mt-1 font-semibold">{statusLabels[status]}</p>
                    </div>
                    {index < statuses.length - 1 && <div className={`flex-1 h-0.5 mx-2 ${index < currentIndex ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-600'}`}></div>}
                </React.Fragment>
            ))}
        </div>
    );
  };

  return (
    <>
      <div className="bg-slate-50 dark:bg-slate-900 min-h-[calc(100vh-80px)] text-slate-800 dark:text-slate-200">
        <div className="container mx-auto px-6 py-12">
          <div className="mb-8 p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">{service.title}</h1>
              <p className="text-slate-500 dark:text-slate-400 mt-2">طلب رقم #{order.id}</p>
              <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700"><StatusTimeline /></div>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-8">
              <main className="lg:w-2/3 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 flex flex-col h-[70vh]">
                  <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center space-x-3 rtl:space-x-reverse flex-shrink-0">
                      <img src={opponent.avatarUrl} alt={opponent.name} className="w-10 h-10 rounded-full object-cover"/>
                      <div><h3 className="font-bold text-slate-800 dark:text-slate-100">{opponent.name}</h3></div>
                  </header>
                  <div className="flex-grow p-6 overflow-y-auto bg-slate-50/50 dark:bg-slate-800/50">
                      <div className="space-y-4">
                          {messages.map(msg => {
                              const isCurrentUser = msg.senderId === currentUser.id;
                              if (msg.file) {
                                  return (
                                      <div key={msg.id} className="text-center my-4">
                                          <p className="text-xs text-slate-500 dark:text-slate-400 bg-slate-200 dark:bg-slate-700 inline-block px-3 py-1 rounded-full">
                                              <span className="font-semibold">{isCurrentUser ? 'أنت' : opponent.name}</span> قام برفع ملف: <span className="font-semibold">{msg.file.name}</span>
                                          </p>
                                      </div>
                                  );
                              }
                              return (
                                  <div key={msg.id} className={`flex items-end gap-2 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                                      {!isCurrentUser && <img src={opponent.avatarUrl} alt={opponent.name} className="w-6 h-6 rounded-full" />}
                                      <div className={`max-w-md p-3 rounded-2xl ${isCurrentUser ? 'bg-amber-500 text-white rounded-br-lg' : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 rounded-bl-lg'}`}>
                                          <p className="whitespace-pre-wrap">{msg.text}</p>
                                      </div>
                                  </div>
                              );
                          })}
                          <div ref={messagesEndRef} />
                      </div>
                  </div>
                  {!serviceIsCompleted && (
                    <footer className="p-4 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex-shrink-0">
                        <form onSubmit={handleSendMessage} className="relative flex items-center">
                            <input type="text" value={messageText} onChange={e => setMessageText(e.target.value)} placeholder="اكتب رسالتك هنا..." className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent rounded-full py-3 pl-24 pr-5 text-slate-800 dark:text-slate-200 focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500" />
                            <div className="absolute left-1 top-1/2 -translate-y-1/2 flex items-center">
                                <label htmlFor="file-input-chat" className="p-2 text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-500 cursor-pointer">
                                    <PaperClipIcon className="w-5 h-5" />
                                </label>
                                <input id="file-input-chat" type="file" onChange={handleFileUpload} className="hidden" />
                                <button type="submit" className="p-2 bg-amber-500 text-white rounded-full hover:bg-amber-600 transition-colors">
                                    <PaperAirplaneIcon className="w-5 h-5"/>
                                </button>
                            </div>
                        </form>
                    </footer>
                  )}
              </main>

              <aside className="lg:w-1/3 space-y-6">
                   <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">تفاصيل الطلب</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">الباقة:</span> <span className="font-bold text-slate-800 dark:text-slate-200">{order.package.name}</span></div>
                      <div className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">السعر:</span> <span className="font-bold text-slate-800 dark:text-slate-200">{order.package.price} جنيه</span></div>
                      <div className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">مدة التسليم:</span> <span className="font-bold text-slate-800 dark:text-slate-200">{order.package.deliveryTime} أيام</span></div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                        <ActionButtons />
                    </div>
                  </div>

                  {isClient && serviceIsCompleted && !order.review && (
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 text-center animate-fade-in">
                      <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">اكتملت الخدمة!</h2>
                      <p className="text-slate-600 dark:text-slate-300 mt-2 mb-4">يرجى تقييم تجربتك مع {opponent.name}.</p>
                      <button onClick={() => setIsReviewModalOpen(true)} className="bg-amber-500 text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-amber-600">قيم المستقل</button>
                    </div>
                  )}

                  {serviceIsCompleted && order.review && (
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">تقييمك</h3>
                      <div className="flex items-center my-2">
                        {[...Array(5)].map((_, i) => <StarIcon key={i} className={`w-5 h-5 ${i < order.review!.rating ? 'text-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />)}
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 italic">"{order.review.comment}"</p>
                    </div>
                  )}
                  
                   <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center mb-4"><FolderPlusIcon className="w-6 h-6 ml-2 text-amber-500" />ملفات الطلب</h2>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                        {order.files.map(file => (
                            <div key={file.id} className="p-2 bg-slate-50 dark:bg-slate-700/50 rounded-md text-sm flex justify-between items-center">
                                <a href={file.url} className="text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-500 truncate pr-2">{file.name}</a>
                                <span className="text-slate-400 dark:text-slate-500 text-xs flex-shrink-0">{file.uploadedBy}</span>
                            </div>
                        ))}
                        {order.files.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400 text-center">لا توجد ملفات مرفقة.</p>}
                    </div>
                  </div>
              </aside>
          </div>
        </div>
      </div>
      {isReviewModalOpen && (
        <ReviewModal
            freelancerName={opponent.name}
            onClose={() => setIsReviewModalOpen(false)}
            onSubmit={handleReviewSubmit}
        />
      )}
    </>
  );
};

export default ServiceWorkspacePage;