
import React from 'react';
import PaintBrushIcon from './icons/PaintBrushIcon';
import CodeBracketIcon from './icons/CodeBracketIcon';
import DocumentTextIcon from './icons/DocumentTextIcon';
import MegaphoneIcon from './icons/MegaphoneIcon';
import VideoCameraIcon from './icons/VideoCameraIcon';
import ComputerDesktopIcon from './icons/ComputerDesktopIcon';

const services = [
  { name: 'تصميم شعار وهوية', icon: <PaintBrushIcon className="w-10 h-10 mx-auto" /> },
  { name: 'تطوير مواقع ويب', icon: <CodeBracketIcon className="w-10 h-10 mx-auto" /> },
  { name: 'كتابة وترجمة', icon: <DocumentTextIcon className="w-10 h-10 mx-auto" /> },
  { name: 'تسويق رقمي', icon: <MegaphoneIcon className="w-10 h-10 mx-auto" /> },
  { name: 'تصميم فيديوهات', icon: <VideoCameraIcon className="w-10 h-10 mx-auto" /> },
  { name: 'تصميم واجهات', icon: <ComputerDesktopIcon className="w-10 h-10 mx-auto" /> },
];

const PopularServices: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-800 py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">الخدمات الأكثر طلباً</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            أفضل الخدمات في مختلف المجالات لمساعدتك في نمو عملك
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {services.map((service) => (
            <div key={service.name} className="group bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl p-6 text-center hover:bg-amber-500 dark:hover:bg-amber-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
              <div className="text-amber-500 group-hover:text-white mb-4 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100 group-hover:text-white transition-colors duration-300">{service.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularServices;
