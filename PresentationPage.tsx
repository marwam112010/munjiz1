import React, { useState } from 'react';
import { PageState } from '../App';
import Logo from './icons/Logo';
import ShieldCheckIcon from './icons/ShieldCheckIcon';
import SparklesIcon from './icons/SparklesIcon';
import UsersIcon from './icons/UsersIcon';
import LifebuoyIcon from './icons/LifebuoyIcon';
import DownloadIcon from './icons/DownloadIcon';

// Declare global variables for libraries loaded via CDN
declare const htmlToImage: any;
declare const JSZip: any;

interface SlideProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
}

const Slide: React.FC<SlideProps> = ({ children, className, ...rest }) => (
  <section {...rest} className={`bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 relative overflow-hidden min-h-[400px] flex flex-col justify-center ${className}`}>
    <div className="absolute top-6 right-6 flex items-center space-x-2 rtl:space-x-reverse opacity-50">
        <Logo className="w-6 h-6 text-slate-400" />
        <span className="font-bold text-slate-400">مُنجِز</span>
    </div>
    <div className="w-full">
      {children}
    </div>
  </section>
);


const PresentationPage: React.FC<{ onNavigate: (page: PageState) => void }> = ({ onNavigate }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
        const zip = new JSZip();

        // Slide 1 (gradient)
        const slide1 = document.getElementById('slide-1');
        if (slide1) {
            const blob1 = await htmlToImage.toBlob(slide1);
            if (blob1) zip.file(`munjiz-slide-1.png`, blob1);
        }

        // Other slides (solid background)
        const otherSlideIds = ['slide-2', 'slide-3', 'slide-4', 'slide-5'];
        const isDark = document.documentElement.classList.contains('dark');
        const bgColor = isDark ? '#1e293b' : '#ffffff';

        for (let i = 0; i < otherSlideIds.length; i++) {
            const element = document.getElementById(otherSlideIds[i]);
            if (element) {
                const blob = await htmlToImage.toBlob(element, { backgroundColor: bgColor });
                if (blob) {
                    zip.file(`munjiz-slide-${i + 2}.png`, blob);
                }
            }
        }

        const content = await zip.generateAsync({ type: 'blob' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(content);
        link.download = 'munjiz-presentation.zip';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);

    } catch (error) {
        console.error('Oops, something went wrong!', error);
        alert('حدث خطأ أثناء محاولة تحميل العرض.');
    } finally {
        setIsDownloading(false);
    }
  };

  return (
    <div className="bg-slate-900 py-16">
      <div className="container mx-auto px-4 max-w-4xl space-y-10">

        {/* Slide 1: Title */}
        <section id="slide-1" className="bg-gradient-to-br from-amber-500 to-amber-600 p-12 rounded-2xl shadow-2xl text-center flex flex-col items-center justify-center min-h-[400px] animate-fade-in">
            <h1 className="text-6xl md:text-7xl font-extrabold text-white tracking-wider">قريباً</h1>
            <Logo className="w-20 h-20 text-white my-6" />
            <p className="mt-2 text-2xl text-amber-100 font-semibold">منصة العمل الحر التي طال انتظارها في الشرق الأوسط</p>
        </section>

        {/* Slide 2: What is Munjiz? */}
        <Slide id="slide-2">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">ما هي منصة مُنجِز؟</h2>
            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
              مُنجِز هي ليست مجرد منصة، بل هي بيئة عمل متكاملة مصممة خصيصاً للمواهب العربية وأصحاب المشاريع الطموحين. نجمع بين التصميم الاستثنائي والتكنولوجيا المتقدمة لنسهل عليك إنجاز أعمالك بثقة وإبداع.
            </p>
        </Slide>
        
        {/* Slide 3: Why Munjiz? */}
        <Slide id="slide-3">
           <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-6">لماذا تختار مُنجِز؟</h2>
           <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                    <div className="flex-shrink-0 text-amber-500 bg-amber-100 dark:bg-slate-700 p-3 rounded-full"><ShieldCheckIcon className="w-6 h-6"/></div>
                    <div>
                        <h3 className="font-bold text-slate-800 dark:text-slate-100">بيئة آمنة وموثوقة</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300">نظام دفع آمن يضمن حقوق الطرفين بالكامل. أموالك في أمان حتى رضاك التام.</p>
                    </div>
                </div>
                 <div className="flex items-start space-x-3 rtl:space-x-reverse">
                    <div className="flex-shrink-0 text-amber-500 bg-amber-100 dark:bg-slate-700 p-3 rounded-full"><UsersIcon className="w-6 h-6"/></div>
                    <div>
                        <h3 className="font-bold text-slate-800 dark:text-slate-100">مواهب عربية متميزة</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300">نخبة من أفضل المستقلين المحترفين في مختلف المجالات في مكان واحد.</p>
                    </div>
                </div>
                 <div className="flex items-start space-x-3 rtl:space-x-reverse">
                    <div className="flex-shrink-0 text-amber-500 bg-amber-100 dark:bg-slate-700 p-3 rounded-full"><SparklesIcon className="w-6 h-6"/></div>
                    <div>
                        <h3 className="font-bold text-slate-800 dark:text-slate-100">تجربة استخدام فريدة</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300">واجهة عصرية وسهلة مصممة لتجعل عملك أكثر سلاسة ومتعة.</p>
                    </div>
                </div>
                 <div className="flex items-start space-x-3 rtl:space-x-reverse">
                    <div className="flex-shrink-0 text-amber-500 bg-amber-100 dark:bg-slate-700 p-3 rounded-full"><LifebuoyIcon className="w-6 h-6"/></div>
                    <div>
                        <h3 className="font-bold text-slate-800 dark:text-slate-100">دعم فني متخصص</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300">فريق دعم جاهز لمساعدتك في كل خطوة لضمان تجربة ناجحة.</p>
                    </div>
                </div>
           </div>
        </Slide>
        
        {/* Slide 4: How it Works */}
        <Slide id="slide-4">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-6">كيف نعمل</h2>
            <div className="grid md:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-3">لأصحاب المشاريع</h3>
                    <ol className="list-decimal list-inside space-y-2 text-slate-600 dark:text-slate-300">
                        <li>انشر مشروعك مجاناً</li>
                        <li>اختر أفضل عرض</li>
                        <li>ادفع بأمان عند الرضا</li>
                    </ol>
                </div>
                 <div>
                    <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-3">للمستقلين</h3>
                     <ol className="list-decimal list-inside space-y-2 text-slate-600 dark:text-slate-300">
                        <li>أنشئ ملفك الاحترافي</li>
                        <li>قدم عرضك على المشاريع</li>
                        <li>استلم أرباحك بسرعة</li>
                    </ol>
                </div>
            </div>
        </Slide>
        
        {/* Slide 5: Stay Tuned */}
        <Slide id="slide-5" className="text-center">
            <h2 className="text-4xl font-extrabold text-slate-800 dark:text-white">ترقبوا الإنطلاق!</h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              نعمل على وضع اللمسات الأخيرة لتقديم تجربة لا مثيل لها في عالم العمل الحر. كن أول من يعلم عند الإنطلاق.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                <button 
                  onClick={() => onNavigate({ page: 'home' })}
                  className="bg-amber-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-amber-600 transition-transform hover:scale-105 w-full sm:w-auto"
                >
                  العودة للرئيسية
                </button>
                <button
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="bg-slate-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-slate-600 transition-colors disabled:bg-slate-500 disabled:cursor-wait flex items-center justify-center w-full sm:w-auto"
                >
                    {isDownloading ? (
                        <>
                           <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                           جاري التحميل...
                        </>
                    ) : (
                        <>
                           <DownloadIcon className="w-5 h-5 ml-2" />
                           تحميل العرض
                        </>
                    )}
                </button>
            </div>
        </Slide>

      </div>
    </div>
  );
};

export default PresentationPage;