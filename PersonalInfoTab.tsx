import React, { useState, useEffect } from 'react';
import { Freelancer } from '../../types';
import CameraIcon from '../icons/CameraIcon';
import BriefcaseIcon from '../icons/BriefcaseIcon';
import TagIcon from '../icons/TagIcon';
import CalendarDaysIcon from '../icons/CalendarDaysIcon';
import MapPinIcon from '../icons/MapPinIcon';
import UserIcon from '../icons/UserIcon';
import XMarkIcon from '../icons/XMarkIcon';

interface PersonalInfoTabProps {
  user: Freelancer;
  onUpdateProfile: (updatedData: Partial<Freelancer>) => void;
}

const Input = ({ id, label, value, onChange, onKeyDown, placeholder, icon, type = 'text' }: {
  id: string,
  label: string,
  value: string,
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void,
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
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-2.5 px-4 pr-10 text-slate-800 dark:text-slate-200 transition duration-200 focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500 focus:outline-none"
      />
    </div>
  </div>
);

const Select = ({ id, label, value, onChange, children, icon }: { id: string, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void, children: React.ReactNode, icon?: React.ReactNode }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">{label}</label>
    <div className="relative">
      {icon && <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">{icon}</div>}
      <select 
        id={id} 
        value={value} 
        onChange={onChange} 
        className="w-full appearance-none bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-2.5 px-4 pr-10 text-slate-800 dark:text-slate-200 transition duration-200 focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500 focus:outline-none"
      >
        {children}
      </select>
    </div>
  </div>
);


const PersonalInfoTab: React.FC<PersonalInfoTabProps> = ({ user, onUpdateProfile }) => {
  const [name, setName] = useState(user.name);
  const [title, setTitle] = useState(user.title);
  const [bio, setBio] = useState(user.bio);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | undefined>(user.avatarUrl);
  
  const [mainSpecialty, setMainSpecialty] = useState(user.mainSpecialty || '');
  const [specialty, setSpecialty] = useState(user.specialty || '');
  const [dateOfBirth, setDateOfBirth] = useState(user.dateOfBirth || '');
  const [address, setAddress] = useState(user.address || '');
  
  const [skills, setSkills] = useState<string[]>(user.skills || []);
  const [skillInput, setSkillInput] = useState('');

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    setName(user.name);
    setTitle(user.title);
    setBio(user.bio);
    setAvatarPreview(user.avatarUrl);
    setMainSpecialty(user.mainSpecialty || '');
    setSpecialty(user.specialty || '');
    setDateOfBirth(user.dateOfBirth || '');
    setAddress(user.address || '');
    setSkills(user.skills || []);
  }, [user]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === ',' || e.key === 'Enter') && skillInput.trim()) {
      e.preventDefault();
      const newSkill = skillInput.trim();
      if (!skills.includes(newSkill)) {
        setSkills([...skills, newSkill]);
      }
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    const updatedData: Partial<Freelancer> = {
      name,
      title,
      bio,
      avatarUrl: avatarPreview,
      mainSpecialty,
      specialty,
      dateOfBirth,
      address,
      skills,
    };

    setTimeout(() => {
      onUpdateProfile(updatedData);
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Card 1: Basic Info */}
      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6">المعلومات الأساسية</h3>
        <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8 rtl:space-x-reverse">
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
          <div className="flex-grow w-full grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input id="full-name" label="الاسم الكامل" value={name} onChange={(e) => setName(e.target.value)} icon={<UserIcon className="h-5 w-5 text-slate-400" />} />
            <Input id="job-title" label="المسمى الوظيفي" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="مثال: مطور واجهات أمامية" icon={<BriefcaseIcon className="h-5 w-5 text-slate-400" />} />
          </div>
        </div>
      </div>

      {/* Card 2: Professional Details */}
      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6">التفاصيل المهنية</h3>
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select id="main-specialty" label="التخصص الرئيسي" value={mainSpecialty} onChange={e => setMainSpecialty(e.target.value)} icon={<TagIcon className="h-5 w-5 text-slate-400" />}>
                    <option value="">اختر التخصص الرئيسي</option>
                    <option>تصميم وجرافيك</option>
                    <option>تطوير وبرمجة</option>
                    <option>كتابة وترجمة</option>
                    <option>تسويق رقمي</option>
                    <option>فيديو وصوتيات</option>
                </Select>
                <Select id="specialty" label="التخصص الفرعي" value={specialty} onChange={e => setSpecialty(e.target.value)} icon={<TagIcon className="h-5 w-5 text-slate-400" />}>
                    <option value="">اختر التخصص الفرعي</option>
                    <option>تصميم واجهات UI/UX</option>
                    <option>تطوير واجهات أمامية</option>
                    <option>كتابة محتوى SEO</option>
                    <option>موشن جرافيك</option>
                </Select>
            </div>
            <div>
              <Input
                  id="skills-input"
                  label="المهارات (افصل بينها بفاصلة أو Enter)"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={handleSkillKeyDown}
                  placeholder="اكتب مهارة..."
                  icon={<TagIcon className="h-5 w-5 text-slate-400" />}
              />
               <div className="flex flex-wrap gap-2 mt-3">
                {skills.map(skill => (
                  <span key={skill} className="flex items-center bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 text-sm font-semibold px-3 py-1.5 rounded-full">
                    {skill}
                    <button type="button" onClick={() => removeSkill(skill)} className="mr-2 text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-200">
                      <XMarkIcon className="w-4 h-4"/>
                    </button>
                  </span>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="bio" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">نبذة تعريفية</label>
              <textarea
                id="bio"
                rows={5}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="تحدث عن خبراتك ومهاراتك..."
                className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-2.5 px-4 text-slate-800 dark:text-slate-200 transition duration-200 focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500 focus:outline-none"
              ></textarea>
            </div>
        </div>
      </div>
      
      {/* Card 3: More Details */}
       <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
         <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6">تفاصيل إضافية</h3>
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
                <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-lg text-slate-700 dark:text-slate-200 font-medium">مقدم خدمات</div>
            </div>
         </div>
       </div>

      {/* Save Button */}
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
  );
};

export default PersonalInfoTab;
