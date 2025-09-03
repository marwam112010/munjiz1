import React from 'react';
import FolderPlusIcon from './icons/FolderPlusIcon';
import ChatBubbleLeftRightIcon from './icons/ChatBubbleLeftRightIcon';
import CreditCardIcon from './icons/CreditCardIcon';
import UserCircleIcon from './icons/UserCircleIcon';
import MagnifyingGlassIcon from './icons/MagnifyingGlassIcon';
import BanknotesIcon from './icons/BanknotesIcon';
import CheckCircleIcon from './icons/CheckCircleIcon';
import Logo from './icons/Logo';

const HowItWorksPage: React.FC = () => {
  const clientSteps = [
    { icon: <FolderPlusIcon className="w-10 h-10" />, title: 'انشر مشروعك', description: 'صف مشروعك بالتفصيل، حدد الميزانية والمهارات المطلوبة. نشر المشاريع مجاني تماماً.' },
    { icon: <ChatBubbleLeftRightIcon className="w-10 h-10" />, title: 'تلق العروض', description: 'ابدأ في تلقي العروض من أفضل المستقلين المهتمين بمشروعك، وقارن بين ملفاتهم الشخصية وأعمالهم السابقة.' },
    { icon: <CheckCircleIcon className="w-10 h-10" />, title: 'اختر المستقل الأنسب', description: 'تواصل مع المستقلين، ناقش التفاصيل، ثم اختر العرض الأفضل لك. سيتم حجز المبلغ في حساب آمن.' },
    { icon: <CreditCardIcon className="w-10 h-10" />, title: 'ادفع بأمان', description: 'تابع تقدم العمل، استلم مشروعك، وبعد التأكد من رضاك التام، قم بتحرير المبلغ المحجوز للمستقل.' },
  ];
  
  const freelancerSteps = [
    { icon: <UserCircleIcon className="w-10 h-10" />, title: 'أكمل ملفك الشخصي', description: 'أنشئ ملفاً شخصياً احترافياً يعرض مهاراتك، خبراتك، وأفضل أعمالك لجذب أصحاب المشاريع.' },
    { icon: <MagnifyingGlassIcon className="w-10 h-10" />, title: 'ابحث عن مشاريع', description: 'تصفح مئات المشاريع المضافة يومياً في مختلف المجالات واختر ما يناسب خبراتك.' },
    { icon: <ChatBubbleLeftRightIcon className="w-10 h-10" />, title: 'قدم عرضك', description: 'اكتب عرضاً مخصصاً ومقنعاً يوضح كيف يمكنك مساعدة صاحب المشروع في تحقيق أهدافه.' },
    { icon: <BanknotesIcon className="w-10 h-10" />, title: 'احصل على مستحقاتك', description: 'بعد إنجاز العمل وتسليمه، سيتم تحويل مستحقاتك إلى حسابك في المنصة بأمان وسرعة.' },
  ];

  const StepCard: React.FC<{ icon: React.ReactNode, title: string, description: string, stepNumber: number }> = ({ icon, title, description, stepNumber }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 flex items-start space-x-4 rtl:space-x-reverse">
      <div className="flex-shrink-0 text-amber-500 bg-amber-100 dark:bg-slate-700 dark:text-amber-500 rounded-full w-16 h-16 flex items-center justify-center font-bold text-2xl">
        {stepNumber}
      </div>
      <div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">{title}</h3>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{description}</p>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-50 dark:bg-slate-900 py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 flex flex-col items-center">
          <Logo className="w-16 h-16 text-amber-500 mb-4" />
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">كيف تعمل منصة مُنجِز</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            خطوات بسيطة ومباشرة لإنجاز أعمالك أو العثور على فرصتك القادمة.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* For Clients */}
          <section>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-8 text-center">لأصحاب المشاريع</h2>
            <div className="space-y-8">
              {clientSteps.map((step, index) => (
                <StepCard key={index} {...step} stepNumber={index + 1} />
              ))}
            </div>
          </section>

          {/* For Freelancers */}
          <section>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-8 text-center">للمستقلين</h2>
             <div className="space-y-8">
              {freelancerSteps.map((step, index) => (
                <StepCard key={index} {...step} stepNumber={index + 1} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default HowItWorksPage;