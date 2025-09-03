



import React, { useState } from 'react';
import TagIcon from './icons/TagIcon';
import XMarkIcon from './icons/XMarkIcon';
import { User, Project } from '../types';
import { PageState } from '../App';
import CheckCircleIcon from './icons/CheckCircleIcon';
import XCircleIcon from './icons/XCircleIcon';

interface PostProjectPageProps {
    onPostProject: (projectData: { title: string; description: string; budgetFrom: string; budgetTo: string; skills: string[]; duration: string; category: string; }, user: User) => { success: boolean; message: string; newProject?: Project; };
    currentUser: User;
    onNavigate: (page: PageState) => void;
}

const FeedbackBanner: React.FC<{ type: 'success' | 'error'; message: string; onClose: () => void }> = ({ type, message, onClose }) => {
    const isSuccess = type === 'success';
    return (
        <div className={`fixed top-24 right-1/2 translate-x-1/2 z-[100] w-full max-w-md p-4 rounded-xl shadow-lg border animate-fade-in-down ${isSuccess ? 'bg-green-50 dark:bg-green-900/40 border-green-300 dark:border-green-600/50' : 'bg-red-50 dark:bg-red-900/40 border-red-300 dark:border-red-600/50'}`}>
            <div className="flex items-start">
                <div className={`flex-shrink-0 ${isSuccess ? 'text-green-500' : 'text-red-500'}`}>
                    {isSuccess ? <CheckCircleIcon className="w-6 h-6" /> : <XCircleIcon className="w-6 h-6" />}
                </div>
                <div className="mr-3 w-0 flex-1">
                    <p className={`text-sm font-semibold ${isSuccess ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'}`}>{message}</p>
                </div>
                <div className="ml-4 flex flex-shrink-0">
                    <button onClick={onClose} className={`inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 ${isSuccess ? 'text-green-500 hover:bg-green-100 dark:hover:bg-green-900/50 focus:ring-green-600 focus:ring-offset-green-50' : 'text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 focus:ring-red-600 focus:ring-offset-red-50'}`}>
                        <span className="sr-only">Dismiss</span>
                        <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" /></svg>
                    </button>
                </div>
            </div>
        </div>
    );
};


const PostProjectPage: React.FC<PostProjectPageProps> = ({ onPostProject, currentUser, onNavigate }) => {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('تصميم وجرافيك');
    const [description, setDescription] = useState('');
    const [budgetFrom, setBudgetFrom] = useState('');
    const [budgetTo, setBudgetTo] = useState('');
    const [duration, setDuration] = useState('');
    const [skills, setSkills] = useState<string[]>([]);
    const [skillInput, setSkillInput] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);

    const handleSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if ((e.key === ',' || e.key === 'Enter') && skillInput.trim()) {
            e.preventDefault();
            const newSkill = skillInput.trim();
            if (!skills.includes(newSkill) && skills.length < 10) {
                setSkills([...skills, newSkill]);
            }
            setSkillInput('');
        }
    };

    const removeSkill = (skillToRemove: string) => {
        setSkills(skills.filter(skill => skill !== skillToRemove));
    };

    const validateForm = () => {
        const newErrors: { [key: string]: string } = {};
        if (!title.trim()) newErrors.title = "عنوان المشروع مطلوب.";
        if (!description.trim()) newErrors.description = "وصف المشروع مطلوب.";
        if (skills.length === 0) newErrors.skills = "يجب إضافة مهارة واحدة على الأقل.";
        if (!budgetFrom || !budgetTo) newErrors.budget = "يرجى تحديد نطاق الميزانية.";
        else if (parseInt(budgetFrom, 10) <= 0 || parseInt(budgetTo, 10) <= 0) newErrors.budget = "الميزانية يجب ان تكون اكبر من صفر.";
        else if (parseInt(budgetFrom) > parseInt(budgetTo)) newErrors.budget = "يجب أن يكون الحد الأدنى للميزانية أقل من الحد الأقصى.";
        if (!duration || parseInt(duration, 10) <= 0) newErrors.duration = "يرجى تحديد مدة تنفيذ صالحة بالأيام.";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);
        const result = onPostProject({
            title,
            category,
            description,
            skills,
            budgetFrom,
            budgetTo,
            duration
        }, currentUser);

        
        setTimeout(() => {
            setFeedback({ type: result.success ? 'success' : 'error', message: result.message });
            setIsSubmitting(false);

            if(result.success && result.newProject) {
                setTimeout(() => {
                    onNavigate({ page: 'projectDetails', params: { id: result.newProject!.id } });
                }, 1500);
            } else {
                setTimeout(() => setFeedback(null), 5000);
            }
        }, 1000);
    };

  return (
    <>
      {feedback && <FeedbackBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />}
      <div className="bg-slate-50 dark:bg-slate-900 py-12">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-10">
              <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">أنشر مشروعك الجديد</h2>
              <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">صف ما تحتاجه بدقة لتحصل على أفضل العروض من المستقلين.</p>
          </div>
            
          <form className="space-y-8" onSubmit={handleSubmit}>
              {/* Project Title and Category Card */}
              <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                          <label htmlFor="project-title" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">عنوان المشروع</label>
                          <input 
                              type="text" 
                              id="project-title" 
                              value={title}
                              onChange={(e) => setTitle(e.target.value)}
                              placeholder="مثال: تصميم شعار وهوية بصرية لشركة ناشئة" 
                              className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-3 px-4 text-slate-800 transition duration-200 focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500 focus:outline-none"
                          />
                           {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
                      </div>
                      <div>
                          <label htmlFor="project-category" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">اختر التصنيف</label>
                          <select 
                              id="project-category" 
                              value={category}
                              onChange={(e) => setCategory(e.target.value)}
                              className="w-full appearance-none bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-3 px-4 text-slate-800 transition duration-200 focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500 focus:outline-none"
                          >
                              <option>تصميم وجرافيك</option>
                              <option>تطوير وبرمجة</option>
                              <option>كتابة وترجمة</option>
                              <option>تسويق رقمي</option>
                          </select>
                      </div>
                  </div>
              </div>

              {/* Details and Skills Card */}
              <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                  <div className="space-y-8">
                      <div>
                          <label htmlFor="project-description" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">وصف المشروع</label>
                          <textarea 
                              id="project-description" 
                              rows={6} 
                              value={description}
                              onChange={(e) => setDescription(e.target.value)}
                              placeholder="صف تفاصيل المشروع، الأهداف، والنتائج المتوقعة..." 
                              className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-3 px-4 text-slate-800 transition duration-200 focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500 focus:outline-none"
                          ></textarea>
                           {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                      </div>

                      <div>
                          <label htmlFor="project-skills" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">المهارات المطلوبة (افصل بينها بفاصلة أو Enter)</label>
                          <div className="relative">
                              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                  <TagIcon className="h-5 w-5 text-slate-400" />
                              </div>
                              <input 
                                  type="text" 
                                  id="project-skills" 
                                  value={skillInput}
                                  onChange={e => setSkillInput(e.target.value)}
                                  onKeyDown={handleSkillKeyDown}
                                  placeholder="مثال: Figma, Branding" 
                                  className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-3 px-4 pr-10 text-slate-800 transition duration-200 focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500 focus:outline-none"
                              />
                          </div>
                          <div className="flex flex-wrap gap-2 mt-3">
                              {skills.map(skill => (
                                  <span key={skill} className="flex items-center bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 text-sm font-semibold px-3 py-1.5 rounded-full">
                                      {skill}
                                      <button type="button" onClick={() => removeSkill(skill)} className="mr-2 text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-200">
                                          <XMarkIcon className="w-4 h-4"/>
                                      </button>
                                  </span>
                              ))}
                          </div>
                          {errors.skills && <p className="text-red-500 text-sm mt-1">{errors.skills}</p>}
                      </div>
                  </div>
              </div>

              {/* Budget and Duration Card */}
              <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">الميزانية التقديرية (بالجنيه المصري)</label>
                        <div className="flex items-center gap-4">
                           <input 
                                type="number" 
                                id="project-budget-from"
                                value={budgetFrom}
                                onChange={(e) => setBudgetFrom(e.target.value)}
                                placeholder="من" 
                                className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-3 px-4 text-slate-800 transition duration-200 focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500 focus:outline-none"
                            />
                            <span className="text-slate-500 dark:text-slate-400">إلى</span>
                             <input 
                                type="number" 
                                id="project-budget-to"
                                value={budgetTo}
                                onChange={(e) => setBudgetTo(e.target.value)}
                                placeholder="إلى" 
                                className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-3 px-4 text-slate-800 transition duration-200 focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500 focus:outline-none"
                            />
                        </div>
                        {errors.budget && <p className="text-red-500 text-sm mt-1">{errors.budget}</p>}
                      </div>
                      <div>
                          <label htmlFor="project-duration" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">مدة التنفيذ (بالأيام)</label>
                          <input 
                              type="number"
                              id="project-duration"
                              value={duration}
                              onChange={(e) => setDuration(e.target.value)}
                              placeholder="مثال: 14"
                              className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-3 px-4 text-slate-800 transition duration-200 focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500 focus:outline-none"
                          />
                          {errors.duration && <p className="text-red-500 text-sm mt-1">{errors.duration}</p>}
                      </div>
                  </div>
              </div>

              <div className="text-center pt-2">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="bg-amber-500 text-white font-bold py-4 px-16 text-lg rounded-lg shadow-lg hover:bg-amber-600 transition-transform hover:scale-105 disabled:bg-slate-400 disabled:cursor-wait"
                >
                  {isSubmitting ? 'جاري النشر...' : 'انشر المشروع الآن'}
                </button>
              </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default PostProjectPage;