
import React from 'react';

type Page = 'home' | 'freelancers' | 'projects' | 'postProject';

interface HeroSectionProps {
  onNavigate: (page: Page) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white dark:bg-slate-900">
      <div className="container mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
          المكان الذي يلتقي فيه <span className="text-amber-500">الإبداع</span> بالفرص
        </h1>
        <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          مُنجِز هي منصة العمل الحر المصممة للمواهب العربية وأصحاب المشاريع الطموحين. إنجز مشاريعك بجودة استثنائية وبكل سهولة.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <button 
            onClick={() => onNavigate('projects')}
            className="bg-amber-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-amber-600 transition-transform hover:scale-105 w-full sm:w-auto"
          >
            تصفح المشاريع
          </button>
          <button 
            onClick={() => onNavigate('freelancers')}
            className="bg-slate-800 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 transition-transform hover:scale-105 w-full sm:w-auto"
          >
            ابحث عن موهبة
          </button>
        </div>
      </div>
      <div className="bg-slate-50 dark:bg-slate-900 py-16">
        <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-slate-800 dark:text-white mb-12">لماذا تختار مُنجِز؟</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg dark:shadow-slate-950/50 text-center">
                    <div className="text-amber-500 mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">تصميم استثنائي</h3>
                    <p className="text-slate-600 dark:text-slate-300">واجهة عصرية وتجربة استخدام سلسة تبرز جودة أعمالك.</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg dark:shadow-slate-950/50 text-center">
                    <div className="text-amber-500 mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">بيئة آمنة وموثوقة</h3>
                    <p className="text-slate-600 dark:text-slate-300">نظام دفع آمن يضمن حقوق الطرفين حتى اكتمال المشروع.</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg dark:shadow-slate-950/50 text-center">
                    <div className="text-amber-500 mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2V4a2 2 0 012-2h8a2 2 0 012 2v4z" /></svg>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">تواصل سهل ومباشر</h3>
                    <p className="text-slate-600 dark:text-slate-300">أدوات تواصل متكاملة لمتابعة المشاريع خطوة بخطوة.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
