import React, { useState } from 'react';
import DevicePhoneMobileIcon from '../icons/DevicePhoneMobileIcon';
import BellAlertIcon from '../icons/BellAlertIcon';

const ToggleSwitch = ({ enabled, setEnabled }: { enabled: boolean, setEnabled: (enabled: boolean) => void }) => (
  <button
    type="button"
    className={`${enabled ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-600'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800`}
    onClick={() => setEnabled(!enabled)}
  >
    <span className="sr-only">Use setting</span>
    <span
      aria-hidden="true"
      className={`${enabled ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
    />
  </button>
);

const SettingsTab: React.FC = () => {
    const [notifications, setNotifications] = useState({
        projectUpdates: { email: true, platform: true },
        financial: { email: true, platform: true },
        reminders: { email: true, platform: false },
        portfolio: { email: false, platform: true },
        services: { email: true, platform: true },
        alerts: { email: true, platform: true },
        tips: { email: true, platform: false },
        news: { email: true, platform: false },
    });

    const handleNotificationChange = (key: keyof typeof notifications, type: 'email' | 'platform') => {
        setNotifications(prev => ({
            ...prev,
            [key]: {
                ...prev[key],
                [type]: !prev[key][type]
            }
        }));
    };

    const notificationItems = [
        { key: 'projectUpdates', title: 'تحديثات المشاريع', description: 'تلقي تحديثات على أي تعليقات جديدة ورسائل خاصة وعروض ومراجعات.' },
        { key: 'financial', title: 'المعاملات المالية', description: 'ستتلقى دائمًا إشعارات حول أي معاملة مالية للمشروع.' },
        { key: 'reminders', title: 'تذكير المشاريع', description: 'تذكيرات ودية إذا كنت قد نسيت قبول عرض أو تحرير دفعة أو ترك مراجعة.' },
        { key: 'portfolio', title: 'تحديثات معرض الأعمال', description: 'تلقي التحديثات عندما يقوم شخص ما بإضافة تعليق أو إعجاب على معرض أعمالك.' },
        { key: 'services', title: 'تحديثات الخدمات', description: 'تلقي التحديثات عندما يطلب شخص ما خدمة أو عندما يتم تحديث طلب الخدمة.' },
        { key: 'alerts', title: 'تنبيهات مطلوب', description: 'بمجرد إعداد تنبيهات مطلوب الخاصة بك ، سيتم إعلامك على الفور عند نشر مشاريع تطابق متطلباتك.' },
        { key: 'tips', title: 'معلومات مفيدة', description: 'تعرف على كيفية كسب المزيد من خلال النصائح والإرشادات المفيدة.' },
        { key: 'news', title: 'التحديثات وأخر الأخبار', description: 'كن أول من يسمع عن الميزات الجديدة والتحديثات المثيرة.' },
    ];


  return (
    <div className="space-y-8">
        {/* Phone Verification */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">التحقق من رقم الجوال</h3>
            <div className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <DevicePhoneMobileIcon className="w-6 h-6 text-slate-500 dark:text-slate-400 ml-4"/>
                <div className="flex-grow">
                    <p className="font-semibold text-slate-800 dark:text-slate-100">+201127260152</p>
                    <p className="text-sm text-green-600 font-bold">تم التحقق</p>
                </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">سيبقى رقم هاتفك خاصًا ولن تتم مشاركته أو استخدامه لأغراض التسويق.</p>
        </div>
        
        {/* Notifications */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
             <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">إشعارات</h3>
             <div className="flex justify-end text-xs font-semibold text-slate-500 dark:text-slate-400 mb-4 px-4">
                 <span className="w-20 text-center">المنصة</span>
                 <span className="w-20 text-center">البريد</span>
             </div>
             <div className="divide-y divide-slate-200 dark:divide-slate-700">
                {notificationItems.map(item => (
                     <div key={item.key} className="py-4 flex items-center">
                        <div className="flex-grow">
                            <h4 className="font-semibold text-slate-800 dark:text-slate-100">{item.title}</h4>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
                        </div>
                        <div className="flex-shrink-0 flex items-center justify-end">
                            <div className="w-20 flex justify-center">
                                <ToggleSwitch 
                                    enabled={notifications[item.key as keyof typeof notifications].platform}
                                    setEnabled={() => handleNotificationChange(item.key as keyof typeof notifications, 'platform')}
                                />
                            </div>
                            <div className="w-20 flex justify-center">
                                 <ToggleSwitch 
                                    enabled={notifications[item.key as keyof typeof notifications].email}
                                    setEnabled={() => handleNotificationChange(item.key as keyof typeof notifications, 'email')}
                                />
                            </div>
                        </div>
                    </div>
                ))}
             </div>
        </div>

        {/* Project Alerts */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">تنبيهات المشاريع</h3>
            <p className="text-slate-600 dark:text-slate-300 mt-2 mb-4">سيتم إعلامك عندما يتم نشر المشاريع التي تحتوي على كلماتك الرئيسية. يمكنك اختيار كيفية تلقي الإشعارات في 'إعدادات الإشعارات'.</p>
            <div className="text-center p-6 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <BellAlertIcon className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <p className="text-slate-500 dark:text-slate-400">empty alerts</p>
                <button className="font-bold text-amber-600 dark:text-amber-500 hover:underline mt-1">قم بإنشاء تنبيهك الأول</button>
            </div>
        </div>

        {/* Change Password */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">تغيير كلمة المرور</h3>
            <form className="space-y-4 max-w-md">
                <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">كلمة المرور الحالية</label>
                    <input type="password" className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-2 px-4 focus:border-amber-500 dark:focus:border-amber-500" />
                </div>
                 <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">كلمة المرور الجديدة</label>
                    <input type="password" className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-2 px-4 focus:border-amber-500 dark:focus:border-amber-500" />
                </div>
                 <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">تأكيد كلمة المرور</label>
                    <input type="password" className="w-full bg-slate-100 dark:bg-slate-700 border-2 border-transparent dark:text-slate-200 rounded-lg py-2 px-4 focus:border-amber-500 dark:focus:border-amber-500" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">8 أحرف أو أكثر. اجمع بين الأحرف الكبيرة والصغيرة والأرقام.</p>
                 <div className="pt-2">
                    <button type="submit" className="bg-slate-800 dark:bg-slate-600 text-white font-bold py-2.5 px-6 rounded-lg shadow-md hover:bg-slate-900 dark:hover:bg-slate-500 transition-colors">حفظ التغييرات</button>
                </div>
            </form>
        </div>

        {/* Delete Account */}
         <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">حذف الحساب</h3>
            <p className="text-slate-600 dark:text-slate-300 mt-2 mb-4">سيتم حذف جميع البيانات المرتبطة بحسابك نهائياً ولا يمكن استعادتها لاحقاً.</p>
             <button className="bg-red-600 text-white font-bold py-2.5 px-6 rounded-lg shadow-md hover:bg-red-700 transition-colors">
                حذف الحساب
            </button>
        </div>

    </div>
  );
};

export default SettingsTab;
