import React, { useState } from 'react';
import { Freelancer, PortfolioItem } from '../../types';
import TrashIcon from '../icons/TrashIcon';
import PlusIcon from '../icons/PlusIcon';
import PhotoIcon from '../icons/PhotoIcon';
import XMarkIcon from '../icons/XMarkIcon';
import LinkIcon from '../icons/LinkIcon';

interface PortfolioTabProps {
  user: Freelancer;
  onUpdateProfile: (updatedData: Partial<Freelancer>) => void;
}

const PortfolioTab: React.FC<PortfolioTabProps> = ({ user, onUpdateProfile }) => {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(user.portfolio || []);
  
  // State for the new item form
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newSkills, setNewSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [newImageFiles, setNewImageFiles] = useState<File[]>([]);
  const [newImagePreviews, setNewImagePreviews] = useState<string[]>([]);
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [error, setError] = useState('');

  const suggestedSkills = ['مصصم مواقع الويب', 'تطوير ويب سايت', 'مصمم واجهة موقع', 'تصميم المواقع', 'انشاء صفحه ويب', 'مبرمج مواقع', 'إنشاء موقع ويب'];

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const remainingSlots = 15 - newImageFiles.length;
      if (files.length > remainingSlots) {
        setError(`يمكنك تحميل ${remainingSlots} صور إضافية فقط.`);
        return;
      }
      setError('');
      setNewImageFiles(prev => [...prev, ...files]);
      const newPreviews = files.map(file => URL.createObjectURL(file));
      setNewImagePreviews(prev => [...prev, ...newPreviews]);
    }
  };

  const removeImage = (index: number) => {
    setNewImageFiles(prev => prev.filter((_, i) => i !== index));
    setNewImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === ',' || e.key === 'Enter') && skillInput.trim()) {
      e.preventDefault();
      if (newSkills.length >= 20) {
        setError("القدر المسموح به 20 مهارة فقط.");
        return;
      }
      const newSkill = skillInput.trim();
      if (!newSkills.includes(newSkill)) {
        setNewSkills([...newSkills, newSkill]);
      }
      setSkillInput('');
    }
  };
  
  const addSuggestedSkill = (skill: string) => {
     if (newSkills.length < 20 && !newSkills.includes(skill)) {
        setNewSkills([...newSkills, skill]);
     }
  }

  const removeSkill = (skillToRemove: string) => {
    setNewSkills(newSkills.filter(skill => skill !== skillToRemove));
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDescription || newImagePreviews.length === 0) {
      setError('يرجى ملء العنوان والتفاصيل ورفع صورة واحدة على الأقل.');
      return;
    }
    setError('');

    const newItem: PortfolioItem = {
      id: Date.now(),
      title: newTitle,
      description: newDescription,
      skills: newSkills,
      images: newImagePreviews,
      videoUrl: newVideoUrl,
    };

    const updatedPortfolio = [...portfolio, newItem];
    setPortfolio(updatedPortfolio);
    onUpdateProfile({ portfolio: updatedPortfolio });

    // Reset form
    setNewTitle('');
    setNewDescription('');
    setNewSkills([]);
    setSkillInput('');
    setNewImageFiles([]);
    setNewImagePreviews([]);
    setNewVideoUrl('');
  };

  const handleDeleteItem = (id: number) => {
    const updatedPortfolio = portfolio.filter(item => item.id !== id);
    setPortfolio(updatedPortfolio);
    onUpdateProfile({ portfolio: updatedPortfolio });
  };


  return (
    <div className="space-y-8">
      {/* Add New Item Form */}
      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">إضافة عمل جديد</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 pb-6 mb-6">اعرض عملك عن طريق إضافة عناصر إلى معرض أعمالك (ستكون مرئية في ملفك الشخصي).</p>
        
        <form onSubmit={handleAddItem} className="space-y-6">
          <div>
            <label htmlFor="item-title" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">عنوان العمل</label>
            <input type="text" id="item-title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-2.5 px-4 text-slate-800 dark:text-slate-200 transition focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500" />
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">أدرج عنوانا موجزا يصف العمل بشكل دقيق.</p>
          </div>
          
          <div>
            <label htmlFor="item-description" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">تفاصيل العمل</label>
            <textarea id="item-description" rows={4} value={newDescription} onChange={(e) => setNewDescription(e.target.value)} className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-2.5 px-4 text-slate-800 dark:text-slate-200 transition focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500"></textarea>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">صف العمل الذي قمت به بالتفصيل.</p>
          </div>

          <div>
            <label htmlFor="item-skills" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">المهارات</label>
            <input type="text" id="item-skills" value={skillInput} onChange={e => setSkillInput(e.target.value)} onKeyDown={handleSkillKeyDown} placeholder="ابحث عن المهارات" className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-2.5 px-4 text-slate-800 dark:text-slate-200 transition focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500" />
             <div className="flex flex-wrap gap-2 mt-2">
                {newSkills.map(skill => (
                  <span key={skill} className="flex items-center bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 text-xs font-semibold px-2 py-1 rounded-full">
                    {skill}
                    <button type="button" onClick={() => removeSkill(skill)} className="mr-1.5 text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-200">
                      <XMarkIcon className="w-3 h-3"/>
                    </button>
                  </span>
                ))}
              </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">هل تريد ذكر أي من مهاراتك المستخدمة؟ (القدر المسموح به {20 - newSkills.length} مهارة)</p>
            <div className="mt-2">
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">اقتراحات:</p>
                <div className="flex flex-wrap gap-1">
                    {suggestedSkills.map(s => <button type="button" key={s} onClick={() => addSuggestedSkill(s)} className="text-xs bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md hover:bg-slate-300 dark:hover:bg-slate-500">{s}</button>)}
                </div>
            </div>
          </div>
          
           <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">الصور</label>
              <div className="mt-1 p-4 border-2 border-slate-300 dark:border-slate-600 border-dashed rounded-md">
                 <div className="flex flex-col items-center justify-center space-y-2 text-center h-32 bg-slate-50 dark:bg-slate-700/50 rounded-md">
                    <PhotoIcon className="h-8 w-8 text-slate-400" />
                     <p className="text-sm text-slate-600 dark:text-slate-300">ارفق صورك هنا</p>
                    <label htmlFor="file-upload" className="relative cursor-pointer bg-amber-500 text-white rounded-md text-sm font-medium py-1 px-4 hover:bg-amber-600">
                      <span>تحميل صور العمل</span>
                      <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/png, image/jpeg, image/webp" onChange={handleImageChange} multiple />
                    </label>
                    <p className="text-xs text-slate-500 dark:text-slate-400">يدعم: png , jpeg , jpg , webp (أقصى شيء 15 صور من 10 ميغابايت)</p>
                 </div>
              </div>
              {newImagePreviews.length > 0 && (
                <div className="mt-4 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                    {newImagePreviews.map((preview, index) => (
                        <div key={index} className="relative aspect-square">
                            <img src={preview} alt={`Preview ${index + 1}`} className="w-full h-full object-cover rounded-md"/>
                            <button type="button" onClick={() => removeImage(index)} className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full p-0.5">
                                <XMarkIcon className="w-3 h-3"/>
                            </button>
                        </div>
                    ))}
                </div>
              )}
          </div>
          
          <div>
             <label htmlFor="video-url" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">او رابط فيديو (يوتيوب او فيميو)</label>
             <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                    <LinkIcon className="h-5 w-5 text-slate-400" />
                </div>
                <input type="url" id="video-url" value={newVideoUrl} onChange={(e) => setNewVideoUrl(e.target.value)} placeholder="https://www.youtube.com/watch?v=..." className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-2.5 px-4 pr-10 text-slate-800 dark:text-slate-200 transition focus:bg-white dark:focus:bg-slate-600 focus:border-amber-500" />
             </div>
          </div>
          
           {error && <p className="text-red-600 text-sm">{error}</p>}
           
           <div className="text-left border-t border-slate-200 dark:border-slate-700 pt-6">
              <button type="submit" className="inline-flex items-center bg-amber-500 text-white font-bold py-2.5 px-8 rounded-lg shadow-md hover:bg-amber-600 transition-colors">
                <PlusIcon className="w-5 h-5 ml-2" />
                إضافة العمل
              </button>
           </div>
        </form>
      </div>

      {/* Portfolio Grid */}
      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700 pb-4 mb-6">أعمالي الحالية</h2>
        {portfolio.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map(item => (
              <div key={item.id} className="group relative rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
                <img src={item.images[0]} alt={item.title} className="w-full h-48 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent p-4 flex flex-col justify-end">
                  <h3 className="text-white font-bold text-lg">{item.title}</h3>
                </div>
                <button 
                  onClick={() => handleDeleteItem(item.id)}
                  className="absolute top-2 right-2 bg-red-600/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700"
                  aria-label="Delete item"
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <p className="text-slate-500 dark:text-slate-400">لم تقم بإضافة أي أعمال بعد. ابدأ الآن!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PortfolioTab;
