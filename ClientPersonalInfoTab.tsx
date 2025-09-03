import React, { useState, useEffect } from 'react';
import { User } from '../../types';
import CameraIcon from '../icons/CameraIcon';
import CalendarDaysIcon from '../icons/CalendarDaysIcon';
import MapPinIcon from '../icons/MapPinIcon';
import UserIcon from '../icons/UserIcon';
import SwitchAccountModal from '../modals/SwitchAccountModal';

interface ClientPersonalInfoTabProps {
  user: User;
  onUpdateProfile: (updatedData: Partial<User>) => void;
  onSwitchToFreelancer: () => void;
}

const Input = ({ id, label, value, onChange, placeholder, icon, type = 'text' }: {
  id: string,
  label: string,
  value: string,
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  placeholder?: string,
  icon?: React.ReactNode,
  type?: string
}) => (
  <div>
    <label htmlFor={id} className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">{label}</label>
    <div className="relative">
      {icon && <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">{icon}</div>}
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-2.5 px-4 pr-10 text-slate-800 dark:text-slate-200 transition duration-200 focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500 focus:outline-none"
      />
    </div>
  </div>
);

const ClientPersonalInfoTab: React.FC<ClientPersonalInfoTabProps> = ({ user, onUpdateProfile, onSwitchToFreelancer }) => {
  const [name, setName] = useState(user.name);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | undefined>(user.avatarUrl);
  const [dateOfBirth, setDateOfBirth] = useState(user.dateOfBirth || '');
  const [address, setAddress] = useState(user.address || '');
  const [isSwitchModalOpen, setIsSwitchModalOpen] = useState(false);

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    setName(user.name);
    setAvatarPreview(user.avatarUrl);
    setDateOfBirth(user.dateOfBirth || '');
    setAddress(user.address || '');
  }, [user]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    const updatedData: Partial<User> = {
      name,
      avatarUrl: avatarPreview,
      dateOfBirth,
      address,
    };

    setTimeout(() => {
      onUpdateProfile(updatedData);
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    }, 1000);
  };

  const handleConfirmSwitch = () => {
    onSwitchToFreelancer();
    setIsSwitchModalOpen(false);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6">المعلومات الشخصية</h3>
          
          <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8 rtl:space-x-reverse mb-6">
            <div className="relative flex-shrink-0">
              <img src={avatarPreview} alt="Avatar" className="w-28 h-28 rounded-full object-cover" />
              <label htmlFor="avatar-upload" className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center text-white opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                <CameraIcon className="w-8 h-8" />
              </label>
              <input 
                id="avatar-upload" 
                type="file" 
                accept="image/*" 
                className="sr-only" 
                onChange={handleAvatarChange}
              />
            </div>
            <div className="flex-grow w-full">
              <Input id="full-name" label="الاسم الكامل" value={name} onChange={(e) => setName(e.target.value)} icon={<UserIcon className="h-5 w-5 text-slate-400" />} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input 
                  id="dob" 
                  label="تاريخ الميلاد"
                  type="date"
                  value={dateOfBirth} 
                  onChange={(e) => setDateOfBirth(e.target.value)} 
                  icon={<CalendarDaysIcon className="h-5 w-5 text-slate-400" />} 
              />
              <Input 
                  id="address" 
                  label="العنوان" 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)} 
                  placeholder="مثال: القاهرة, مصر" 
                  icon={<MapPinIcon className="h-5 w-5 text-slate-400" />} 
              />
              <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">نوع الحساب</label>
                  <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-lg text-slate-700 dark:text-slate-200 font-medium">صاحب مشاريع</div>
              </div>
          </div>
        </div>

         <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">إجراءات الحساب</h3>
            <p className="text-slate-600 dark:text-slate-300 mt-2 mb-4">هل ترغب في تقديم خدماتك على منصة مُنجِز؟ يمكنك تحويل حسابك إلى حساب مستقل.</p>
            <button
                type="button"
                onClick={() => setIsSwitchModalOpen(true)}
                className="bg-slate-800 text-white font-bold py-2.5 px-6 rounded-lg shadow-md hover:bg-slate-900 dark:bg-slate-600 dark:hover:bg-slate-500 transition-colors"
            >
                التحويل إلى حساب مستقل
            </button>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 sticky bottom-4">
          <div className="flex justify-end items-center">
              {saveSuccess && <p className="text-green-600 font-semibold transition-opacity duration-300 mr-4 animate-fade-in">تم حفظ التغييرات بنجاح!</p>}
              <button 
                  type="submit" 
                  disabled={isSaving}
                  className="bg-amber-500 text-white font-bold py-2.5 px-8 rounded-lg shadow-md hover:bg-amber-600 transition-colors disabled:bg-slate-400 disabled:cursor-wait flex items-center"
              >
                  {isSaving && (
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  )}
                  {isSaving ? 'جاري الحفظ...' : 'حفظ التغييرات'}
              </button>
          </div>
        </div>
      </form>
      {isSwitchModalOpen && (
        <SwitchAccountModal 
          onClose={() => setIsSwitchModalOpen(false)}
          onConfirm={handleConfirmSwitch}
        />
      )}
    </>
  );
};

export default ClientPersonalInfoTab;
