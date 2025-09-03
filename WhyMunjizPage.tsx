import React from 'react';
import ShieldCheckIcon from './icons/ShieldCheckIcon';
import SparklesIcon from './icons/SparklesIcon';
import UsersIcon from './icons/UsersIcon';
import ChatBubbleLeftRightIcon from './icons/ChatBubbleLeftRightIcon';
import BanknotesIcon from './icons/BanknotesIcon';
import LifebuoyIcon from './icons/LifebuoyIcon'; // A suitable icon for support
import Logo from './icons/Logo';

const WhyMunjizPage: React.FC = () => {
  const features = [
    {
      icon: <ShieldCheckIcon className="w-10 h-10" />,
      title: 'بيئة آمنة وموثوقة',
      description: 'نظام دفع آمن يضمن حقوق الطرفين بالكامل. يتم حجز أموال المشروع ولا يتم تحريرها إلا بعد رضا العميل التام عن العمل المستلم.'
    },
    {
      icon: <UsersIcon className="w-10 h-10" />,
      title: 'مواهب عربية متميزة',
      description: 'نجمع أفضل المستقلين المحترفين في مختلف المجالات الإبداعية والتقنية من جميع أنحاء الوطن العربي في مكان واحد.'
    },
    {
      icon: <SparklesIcon className="w-10 h-10" />,
      title: 'واجهة عصرية وسهلة',
      description: 'تم تصميم المنصة لتوفير تجربة استخدام سلسة وممتعة، مما يسهل عليك إدارة مشاريعك والتواصل بفعالية.'
    },
    {
      icon: <ChatBubbleLeftRightIcon className="w-10 h-10" />,
      title: 'أدوات تواصل متكاملة',
      description: 'مساحات عمل مخصصة لكل مشروع تتيح لك تبادل الرسائل والملفات ومتابعة تقدم العمل خطوة بخطوة بسهولة.'
    },
    {
      icon: <BanknotesIcon className="w-10 h-10" />,
      title: 'أسعار تنافسية',
      description: 'احصل على عروض متنوعة من المستقلين واختر ما يناسب ميزانيتك، مع ضمان الحصول على أفضل قيمة مقابل ما تدفعه.'
    },
    {
      icon: <LifebuoyIcon className="w-10 h-10" />,
      title: 'دعم فني متخصص',
      description: 'فريق دعم فني متواجد لمساعدتك في أي وقت وحل أي مشكلة قد تواجهك لضمان تجربة عمل سلسة وناجحة.'
    }
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-900 py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 flex flex-col items-center">
          <Logo className="w-16 h-16 text-amber-500 mb-4" />
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">لماذا تختار مُنجِز؟</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            نحن نجمع بين التصميم الاستثنائي، الأمان، وأفضل المواهب لنقدم لك منصة عمل حر متكاملة تساعدك على تحقيق أهدافك.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 text-center transform hover:-translate-y-2 transition-transform duration-300">
              <div className="text-amber-500 mb-5 inline-block bg-amber-100 dark:bg-slate-700 p-4 rounded-full">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyMunjizPage;