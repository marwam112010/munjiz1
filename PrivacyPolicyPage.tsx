import React from 'react';
import Logo from './icons/Logo';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="bg-slate-50 dark:bg-slate-900 py-16">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
          <div className="text-center mb-8">
            <Logo className="w-16 h-16 text-amber-500 mb-4 mx-auto" />
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">سياسة الخصوصية</h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">آخر تحديث: 25 يوليو 2024</p>
          </div>

          <hr className="my-8 border-slate-200 dark:border-slate-700" />

          <div className="prose prose-lg max-w-none text-slate-700 dark:text-slate-300 dark:prose-invert leading-relaxed text-justify" style={{direction: 'rtl'}}>
            <p>
              تلتزم منصة "مُنجِز" ("نحن"، "لنا") بحماية خصوصيتك. توضح سياسة الخصوصية هذه كيفية جمعنا واستخدامنا والكشف عن معلوماتك الشخصية عند استخدامك لمنصتنا وخدماتنا.
            </p>

            <h2 className="font-bold text-slate-800 dark:text-slate-200">1. البيانات التي نجمعها</h2>
            <p>
              نقوم بجمع أنواع مختلفة من المعلومات، بما في ذلك:
              <ul>
                <li><strong>معلومات الحساب:</strong> مثل اسمك، وعنوان بريدك الإلكتروني، وكلمة المرور، وصورة ملفك الشخصي عند التسجيل.</li>
                <li><strong>معلومات الملف الشخصي:</strong> المعلومات الإضافية التي تقدمها في ملفك الشخصي، مثل المسمى الوظيفي، والمهارات، والنبذة التعريفية، ومعرض الأعمال.</li>
                <li><strong>بيانات المعاملات:</strong> تفاصيل المدفوعات والمعاملات المالية التي تتم عبر المنصة.</li>
                <li><strong>بيانات الاتصال:</strong> محتوى الرسائل والمحادثات التي تجريها مع المستخدمين الآخرين عبر المنصة.</li>
                <li><strong>بيانات الاستخدام:</strong> معلومات حول كيفية استخدامك للمنصة، مثل الصفحات التي تزورها والإجراءات التي تتخذها.</li>
              </ul>
            </p>

            <h2 className="font-bold text-slate-800 dark:text-slate-200">2. كيف نستخدم بياناتك</h2>
            <p>
              نستخدم المعلومات التي نجمعها للأغراض التالية:
              <ul>
                <li>لتوفير وتشغيل وصيانة خدماتنا.</li>
                <li>لتحسين وتخصيص خدماتنا.</li>
                <li>لفهم وتحليل كيفية استخدامك لخدماتنا.</li>
                <li>لتطوير منتجات وخدمات وميزات ووظائف جديدة.</li>
                <li>للتواصل معك، إما مباشرة أو من خلال أحد شركائنا، بما في ذلك خدمة العملاء، وتزويدك بالتحديثات والمعلومات الأخرى المتعلقة بالمنصة، ولأغراض التسويق والترويج.</li>
                <li>لمعالجة معاملاتك ومنع الاحتيال.</li>
              </ul>
            </p>

            <h2 className="font-bold text-slate-800 dark:text-slate-200">3. مشاركة البيانات</h2>
            <p>
              نحن لا نبيع معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك في الحالات التالية:
              <ul>
                <li>مع المستخدمين الآخرين عند الضرورة لتسهيل إنجاز المشاريع (على سبيل المثال، يتم عرض اسمك وملفك الشخصي).</li>
                <li>مع مزودي الخدمات الذين يساعدوننا في تشغيل أعمالنا (مثل بوابات الدفع).</li>
                <li>للامتثال للالتزامات القانونية أو لحماية حقوقنا وسلامتنا.</li>
              </ul>
            </p>
            
            <h2 className="font-bold text-slate-800 dark:text-slate-200">4. أمان البيانات</h2>
            <p>
              نحن نتخذ تدابير أمنية معقولة لحماية معلوماتك الشخصية من الوصول أو الاستخدام أو الكشف غير المصرح به. ومع ذلك، لا توجد طريقة نقل عبر الإنترنت أو طريقة تخزين إلكتروني آمنة بنسبة 100%.
            </p>

            <h2 className="font-bold text-slate-800 dark:text-slate-200">5. حقوقك</h2>
            <p>
              لديك الحق في الوصول إلى معلوماتك الشخصية وتصحيحها أو حذفها. يمكنك أيضًا الاعتراض على معالجة بياناتك. لممارسة هذه الحقوق، يرجى الاتصال بنا عبر مركز المساعدة.
            </p>
            
             <h2 className="font-bold text-slate-800 dark:text-slate-200">6. التغييرات على سياسة الخصوصية</h2>
             <p>
               قد نقوم بتحديث سياسة الخصوصية الخاصة بنا من وقت لآخر. سنعلمك بأي تغييرات عن طريق نشر سياسة الخصوصية الجديدة على هذه الصفحة.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;