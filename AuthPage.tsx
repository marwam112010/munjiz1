
import React, { useState } from 'react';
import { PageState } from '../App';
import Logo from './icons/Logo';
import EnvelopeIcon from './icons/EnvelopeIcon';
import LockClosedIcon from './icons/LockClosedIcon';
import UserIcon from './icons/UserIcon';
import BriefcaseIcon from './icons/BriefcaseIcon';
import UserGroupIcon from './icons/UserGroupIcon';

interface AuthPageProps {
  onLogin: (credentials: {email: string, password: string}) => boolean;
  onSignup: (details: {name: string, email: string, type: 'freelancer' | 'client', password: string}) => { success: boolean, message: string };
  onNavigate: (page: PageState) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin, onSignup, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');

  // Form states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [accountType, setAccountType] = useState<'freelancer' | 'client'>('freelancer');

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: {[key: string]: string} = {};
    if (!loginEmail) newErrors.loginEmail = 'البريد الإلكتروني مطلوب.';
    else if (!validateEmail(loginEmail)) newErrors.loginEmail = 'صيغة البريد الإلكتروني غير صحيحة.';
    if (!loginPassword) newErrors.loginPassword = 'كلمة المرور مطلوبة.';
    
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const success = onLogin({ email: loginEmail, password: loginPassword });
      if (!success) {
        setErrors({ general: 'البريد الإلكتروني أو كلمة المرور غير صحيحة. هل تريد إنشاء حساب جديد؟' });
      }
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: {[key: string]: string} = {};
    if (!signupName) newErrors.signupName = 'الاسم الكامل مطلوب.';
    if (!signupEmail) newErrors.signupEmail = 'البريد الإلكتروني مطلوب.';
    else if (!validateEmail(signupEmail)) newErrors.signupEmail = 'صيغة البريد الإلكتروني غير صحيحة.';
    if (!signupPassword) newErrors.signupPassword = 'كلمة المرور مطلوبة.';
    else if (signupPassword.length < 6) newErrors.signupPassword = 'يجب أن تكون كلمة المرور 6 أحرف على الأقل.';
    if (!accountType) newErrors.accountType = 'يرجى اختيار نوع الحساب.';
    
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const result = onSignup({ name: signupName, email: signupEmail, password: signupPassword, type: accountType });
      if (!result.success) {
          setErrors({ general: result.message });
      }
    }
  };


  return (
    <div className="bg-slate-50 dark:bg-slate-900 flex items-center justify-center py-12 px-4 min-h-[calc(100vh-150px)]">
      <div 
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg p-8 sm:p-10"
      >
        <div className="flex justify-center items-center space-x-3 rtl:space-x-reverse mb-8">
          <Logo className="w-10 h-10 text-amber-500" />
          <span onClick={() => onNavigate({ page: 'home' })} className="text-3xl font-bold text-slate-900 dark:text-white cursor-pointer">
            مُنجِز
          </span>
        </div>
        
        <div className="bg-slate-100 dark:bg-slate-700 p-1.5 rounded-xl flex mb-6">
          <button 
            onClick={() => { setActiveTab('login'); setErrors({}); }}
            className={`w-1/2 p-2.5 rounded-lg text-center font-semibold transition-all duration-300 ${activeTab === 'login' ? 'bg-white dark:bg-slate-800 shadow-sm text-amber-600 dark:text-amber-500' : 'text-slate-500 dark:text-slate-300'}`}
          >
            تسجيل الدخول
          </button>
          <button 
            onClick={() => { setActiveTab('signup'); setErrors({}); }}
            className={`w-1/2 p-2.5 rounded-lg text-center font-semibold transition-all duration-300 ${activeTab === 'signup' ? 'bg-white dark:bg-slate-800 shadow-sm text-amber-600 dark:text-amber-500' : 'text-slate-500 dark:text-slate-300'}`}
          >
            إنشاء حساب
          </button>
        </div>
        
        {errors.general && <div className="bg-red-100 dark:bg-red-900/40 border-l-4 border-red-500 text-red-700 dark:text-red-300 p-4 rounded-lg relative mb-4" role="alert">{errors.general}</div>}

        {activeTab === 'login' ? (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 text-center mb-1">أهلاً بعودتك!</h2>
            <p className="text-slate-500 dark:text-slate-300 text-center mb-6">سجل الدخول للمتابعة من حيث توقفت.</p>
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label htmlFor="email-login" className="sr-only">البريد الإلكتروني</label>
                <div className="relative">
                   <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                        <EnvelopeIcon className="h-5 w-5 text-slate-400" />
                    </div>
                    <input type="email" id="email-login" placeholder="البريد الإلكتروني" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} className={`w-full pl-3 pr-10 py-3 border rounded-lg transition dark:text-slate-200 ${errors.loginEmail ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:border-amber-500 focus:ring-amber-500'}`} />
                </div>
                 {errors.loginEmail && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.loginEmail}</p>}
              </div>
              <div>
                <label htmlFor="password-login" className="sr-only">كلمة المرور</label>
                <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                        <LockClosedIcon className="h-5 w-5 text-slate-400" />
                    </div>
                    <input type="password" id="password-login" placeholder="كلمة المرور" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} className={`w-full pl-3 pr-10 py-3 border rounded-lg transition dark:text-slate-200 ${errors.loginPassword ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:border-amber-500 focus:ring-amber-500'}`} />
                </div>
                {errors.loginPassword && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.loginPassword}</p>}
              </div>
              <button type="submit" className="w-full bg-amber-500 text-white font-bold py-3.5 rounded-lg hover:bg-amber-600 transition-colors shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500">
                تسجيل الدخول
              </button>
            </form>
          </div>
        ) : (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 text-center mb-1">انضم إلى مجتمعنا</h2>
            <p className="text-slate-500 dark:text-slate-300 text-center mb-6">ابدأ رحلتك في عالم العمل الحر اليوم.</p>
            <form onSubmit={handleSignupSubmit} className="space-y-4">
               <div>
                  <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                          <UserIcon className="h-5 w-5 text-slate-400" />
                      </div>
                      <input type="text" placeholder="الاسم الكامل" value={signupName} onChange={(e) => setSignupName(e.target.value)} className={`w-full pl-3 pr-10 py-3 border rounded-lg transition dark:text-slate-200 ${errors.signupName ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:border-amber-500 focus:ring-amber-500'}`} />
                  </div>
                  {errors.signupName && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.signupName}</p>}
              </div>
               <div>
                  <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                          <EnvelopeIcon className="h-5 w-5 text-slate-400" />
                      </div>
                      <input type="email" placeholder="البريد الإلكتروني" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} className={`w-full pl-3 pr-10 py-3 border rounded-lg transition dark:text-slate-200 ${errors.signupEmail ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:border-amber-500 focus:ring-amber-500'}`} />
                  </div>
                   {errors.signupEmail && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.signupEmail}</p>}
              </div>
              <div>
                  <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                          <LockClosedIcon className="h-5 w-5 text-slate-400" />
                      </div>
                      <input type="password" placeholder="كلمة المرور" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} className={`w-full pl-3 pr-10 py-3 border rounded-lg transition dark:text-slate-200 ${errors.signupPassword ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:border-amber-500 focus:ring-amber-500'}`} />
                  </div>
                  {errors.signupPassword && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.signupPassword}</p>}
              </div>
              
              <fieldset>
                <legend className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">أنا أنضم كـ:</legend>
                 <div className="grid grid-cols-2 gap-3">
                    <label className={`border rounded-xl p-4 text-center cursor-pointer transition-all duration-200 ${accountType === 'freelancer' ? 'bg-amber-50 dark:bg-amber-900/40 border-amber-500 ring-2 ring-amber-200' : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700'}`}>
                        <input type="radio" name="account-type" value="freelancer" checked={accountType === 'freelancer'} onChange={() => setAccountType('freelancer')} className="sr-only"/>
                        <BriefcaseIcon className={`w-8 h-8 mx-auto mb-2 ${accountType === 'freelancer' ? 'text-amber-600' : 'text-slate-500 dark:text-slate-400'}`}/>
                        <span className="font-semibold text-slate-800 dark:text-slate-100">مستقل</span>
                    </label>
                     <label className={`border rounded-xl p-4 text-center cursor-pointer transition-all duration-200 ${accountType === 'client' ? 'bg-amber-50 dark:bg-amber-900/40 border-amber-500 ring-2 ring-amber-200' : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700'}`}>
                        <input type="radio" name="account-type" value="client" checked={accountType === 'client'} onChange={() => setAccountType('client')} className="sr-only" />
                        <UserGroupIcon className={`w-8 h-8 mx-auto mb-2 ${accountType === 'client' ? 'text-amber-600' : 'text-slate-500 dark:text-slate-400'}`}/>
                        <span className="font-semibold text-slate-800 dark:text-slate-100">صاحب مشروع</span>
                    </label>
                 </div>
              </fieldset>

              <button type="submit" className="w-full bg-amber-500 text-white font-bold py-3.5 rounded-lg hover:bg-amber-600 transition-colors shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500">
                إنشاء حساب
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
