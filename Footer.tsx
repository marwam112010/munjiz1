
import React from 'react';
import { PageState } from '../App';

interface FooterProps {
  onNavigate: (page: PageState) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-800 dark:bg-slate-900 text-white">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">مُنجِز</h3>
            <p className="text-slate-300 dark:text-slate-400">منصة العمل الحر الرائدة في الشرق الأوسط.</p>
             <ul className="space-y-2 text-slate-300 dark:text-slate-400 mt-4">
              <li><button onClick={() => onNavigate({ page: 'presentation' })} className="hover:text-amber-400 text-right">العرض التقديمي</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4 text-slate-100">للمستقلين</h4>
            <ul className="space-y-2 text-slate-300 dark:text-slate-400">
              <li><button onClick={() => onNavigate({ page: 'projects' })} className="hover:text-amber-400 text-right">تصفح المشاريع</button></li>
              <li><button onClick={() => onNavigate({ page: 'howItWorks' })} className="hover:text-amber-400 text-right">كيف نعمل</button></li>
              <li><button onClick={() => onNavigate({ page: 'auth' })} className="hover:text-amber-400 text-right">إنشاء حساب</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4 text-slate-100">لأصحاب المشاريع</h4>
            <ul className="space-y-2 text-slate-300 dark:text-slate-400">
              <li><button onClick={() => onNavigate({ page: 'freelancers' })} className="hover:text-amber-400 text-right">ابحث عن مستقل</button></li>
              <li><button onClick={() => onNavigate({ page: 'postProject' })} className="hover:text-amber-400 text-right">نشر مشروع</button></li>
              <li><button onClick={() => onNavigate({ page: 'whyMunjiz' })} className="hover:text-amber-400 text-right">لماذا مُنجِز</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4 text-slate-100">الدعم</h4>
            <ul className="space-y-2 text-slate-300 dark:text-slate-400">
              <li><button onClick={() => onNavigate({ page: 'helpCenter' })} className="hover:text-amber-400 text-right">مركز المساعدة</button></li>
              <li><button onClick={() => onNavigate({ page: 'suggestions' })} className="hover:text-amber-400 text-right">اقتراحات المنصة</button></li>
              <li><button onClick={() => onNavigate({ page: 'contact' })} className="hover:text-amber-400 text-right">تواصل مع الدعم</button></li>
              <li><button onClick={() => onNavigate({ page: 'terms' })} className="hover:text-amber-400 text-right">شروط الخدمة</button></li>
              <li><button onClick={() => onNavigate({ page: 'privacy' })} className="hover:text-amber-400 text-right">سياسة الخصوصية</button></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-700 dark:border-slate-800 pt-6 text-center text-slate-400">
          <p>&copy; {new Date().getFullYear()} Munjiz. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
