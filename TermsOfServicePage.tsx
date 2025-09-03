import React from 'react';
import Logo from './icons/Logo';

const TermsOfServicePage: React.FC = () => {
  return (
    <div className="bg-slate-50 dark:bg-slate-900 py-16">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
          <div className="text-center mb-8">
            <Logo className="w-16 h-16 text-amber-500 mb-4 mx-auto" />
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">شروط الخدمة</h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">آخر تحديث: 25 يوليو 2024</p>
          </div>

          <hr className="my-8 border-slate-200 dark:border-slate-700" />

          <div className="prose prose-lg max-w-none text-slate-700 dark:text-slate-300 dark:prose-invert leading-relaxed text-justify" style={{direction: 'rtl'}}>
            <h2 className="font-bold text-slate-800 dark:text-slate-200">1. مقدمة</h2>
            <p>
              مرحبًا بك في منصة "مُنجِز". هذه الشروط والأحكام ("الشروط") تحكم استخدامك لمنصتنا وخدماتنا. من خلال الوصول إلى المنصة أو استخدامها، فإنك توافق على الالتزام بهذه الشروط. إذا كنت لا توافق على هذه الشروط، فلا يجوز لك استخدام المنصة.
            </p>

            <h2 className="font-bold text-slate-800 dark:text-slate-200">2. استخدام الخدمة</h2>
            <p>
              يجب أن يكون عمرك 18 عامًا على الأقل لاستخدام منصة مُنجِز. أنت مسؤول عن الحفاظ على سرية حسابك وكلمة المرور الخاصة بك وعن جميع الأنشطة التي تحدث تحت حسابك.
            </p>
            <p>
              يُمنع استخدام المنصة لأي غرض غير قانوني أو غير مصرح به. كما يُمنع منعًا باتًا تبادل وسائل الاتصال الخارجية (مثل أرقام الهواتف أو البريد الإلكتروني) بهدف التعامل خارج المنصة. سيؤدي أي انتهاك لهذه القاعدة إلى تعليق الحساب أو حظره.
            </p>

            <h2 className="font-bold text-slate-800 dark:text-slate-200">3. التزامات المستخدم</h2>
            <p>
              <strong>لأصحاب المشاريع (العملاء):</strong> أنت توافق على تقديم وصف واضح ودقيق للمشاريع التي تنشرها، والرد على المستقلين بطريقة مهنية، ودفع المبالغ المستحقة عند اكتمال العمل بما يرضيك.
            </p>
            <p>
              <strong>للمستقلين:</strong> أنت توافق على تقديم عروض دقيقة وصادقة، وإنجاز العمل المتفق عليه بأعلى جودة وفي الوقت المحدد، والتواصل بفعالية مع العميل طوال مدة المشروع.
            </p>
            
            <h2 className="font-bold text-slate-800 dark:text-slate-200">4. المدفوعات والرسوم</h2>
            <p>
              تستخدم منصة مُنجِز نظام دفع آمن لحماية كل من العميل والمستقل. عند قبول عرض، يتم حجز مبلغ المشروع من رصيد العميل. لا يتم الإفراج عن هذا المبلغ للمستقل إلا بعد تسليم العمل وموافقة العميل عليه.
            </p>
            <p>
              تتقاضى المنصة عمولة ("رسوم الخدمة") على جميع المشاريع المكتملة. سيتم عرض هذه الرسوم بوضوح قبل إتمام أي معاملة.
            </p>

            <h2 className="font-bold text-slate-800 dark:text-slate-200">5. حل النزاعات</h2>
            <p>
              في حالة وجود خلاف بين العميل والمستقل، تشجع المنصة الطرفين على حله وديًا. إذا لم يتم التوصل إلى حل، يمكن لأي من الطرفين رفع نزاع. سيقوم فريق دعم مُنجِز بمراجعة النزاع، بما في ذلك المحادثات والملفات المتبادلة، واتخاذ قرار نهائي وملزم للطرفين.
            </p>
            
             <h2 className="font-bold text-slate-800 dark:text-slate-200">6. إنهاء الخدمة</h2>
             <p>
              تحتفظ منصة مُنجِز بالحق في تعليق أو إنهاء حسابك في أي وقت ولأي سبب، بما في ذلك، على سبيل المثال لا الحصر، انتهاك هذه الشروط.
             </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfServicePage;