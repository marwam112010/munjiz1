import React, { useState } from 'react';
import ChevronDownIcon from './icons/ChevronDownIcon';
import Logo from './icons/Logo';

const AccordionItem: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 dark:border-slate-700">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-right py-5 px-6 font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50"
      >
        <span>{title}</span>
        <ChevronDownIcon className={`w-5 h-5 text-slate-500 dark:text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="px-6 pb-5 text-slate-600 dark:text-slate-300 leading-relaxed animate-fade-in-down">
          {children}
        </div>
      )}
    </div>
  );
};

const HelpCenterPage: React.FC = () => {
  const faqs = {
    "الحساب": [
      { q: "كيف أقوم بإنشاء حساب جديد؟", a: "يمكنك إنشاء حساب جديد بالضغط على زر 'تسجيل الدخول' في أعلى الصفحة، ثم اختيار 'إنشاء حساب'. ستحتاج إلى إدخال اسمك وبريدك الإلكتروني واختيار كلمة مرور ونوع الحساب (مستقل أو صاحب مشروع)." },
      { q: "كيف يمكنني توثيق حسابي؟", a: "لتوثيق حسابك، اذهب إلى لوحة التحكم ثم تبويب 'الوثائق'. ستحتاج إلى رفع صورة واضحة لوجه وظهر بطاقة الهوية أو الإقامة. سيقوم فريقنا بمراجعة الطلب والرد عليك." },
      { q: "هل يمكنني تحويل حسابي من عميل إلى مستقل؟", a: "نعم، يمكنك تحويل حسابك من 'صاحب مشاريع' إلى 'مستقل' من خلال صفحة 'المعلومات الشخصية' في لوحة التحكم. يرجى ملاحظة أن هذا الإجراء نهائي ولا يمكن التراجع عنه." },
    ],
    "المدفوعات": [
      { q: "كيف يعمل نظام الدفع الآمن؟", a: "عندما تقبل عرضًا لمشروع، يتم حجز مبلغ المشروع من محفظتك ويبقى في حساب آمن. لا يتم تحويل المبلغ للمستقل إلا بعد أن تستلم المشروع وتوافق على اكتماله." },
      { q: "ما هي طرق شحن الرصيد المتاحة؟", a: "حاليًا، ندعم شحن الرصيد عبر التحويل إلى محفظة فودافون كاش. يمكنك العثور على التفاصيل وتقديم طلب الشحن من خلال صفحة 'المحفظة' في لوحة التحكم." },
      { q: "كم تبلغ عمولة المنصة؟", a: "تبلغ عمولة منصة مُنجِز 30% من قيمة كل مشروع مكتمل. يتم خصم العمولة تلقائيًا عند تحويل المبلغ للمستقل." },
    ],
    "المشاريع": [
        { q: "كيف أنشر مشروعاً جديداً؟", a: "بعد تسجيل الدخول كصاحب مشروع، اضغط على زر 'أنشر مشروع'. قم بملء النموذج بوصف واضح للمشروع، وحدد الميزانية والمهارات المطلوبة. كلما كانت التفاصيل أوضح، حصلت على عروض أفضل." },
        { q: "ماذا أفعل إذا لم أكن راضيًا عن العمل المسلم؟", a: "إذا لم تكن راضيًا عن العمل الذي سلمه المستقل، يمكنك طلب تعديلات من خلال مساحة عمل المشروع. إذا استمرت المشكلة، يمكنك رفع نزاع ليقوم فريق الدعم لدينا بمراجعة الأمر والمساعدة في حله." },
    ]
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 py-16">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12 flex flex-col items-center">
          <Logo className="w-16 h-16 text-amber-500 mb-4" />
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">مركز المساعدة</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            أهلاً بك في مركز المساعدة. كيف يمكننا مساعدتك اليوم؟
          </p>
        </div>

        <div className="space-y-10">
          {Object.entries(faqs).map(([category, items]) => (
            <section key={category}>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">{category}</h2>
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                {items.map((item, index) => (
                  <AccordionItem key={index} title={item.q}>
                    <p>{item.a}</p>
                  </AccordionItem>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HelpCenterPage;