import React from 'react';
import { Freelancer } from '../../types';
import { AVAILABLE_CERTIFICATIONS } from '../../constants';
import ShieldCheckIcon from '../icons/ShieldCheckIcon';

interface CertificationsTabProps {
  user: Freelancer;
}

const CertificationsTab: React.FC<CertificationsTabProps> = ({ user }) => {
  const earnedCertificationIds = user.certifications?.map(c => c.id) || [];
  const availableCertifications = AVAILABLE_CERTIFICATIONS.filter(cert => !earnedCertificationIds.includes(cert.id));

  return (
    <div className="space-y-8">
      {/* Earned Certifications */}
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center">
          <ShieldCheckIcon className="w-7 h-7 text-amber-500 ml-3" />
          شهاداتك المعتمدة
        </h2>
        {user.certifications && user.certifications.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {user.certifications.map(cert => (
              <div key={cert.id} className="flex items-center bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg border border-slate-200 dark:border-slate-600">
                <img src={cert.badgeUrl} alt={`${cert.skillName} badge`} className="w-16 h-16 mr-4 object-contain"/>
                <div>
                  <p className="font-bold text-lg text-slate-800 dark:text-slate-100">{cert.skillName}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Provider: {cert.provider}</p>
                  <span className="mt-2 inline-block px-2 py-0.5 text-xs font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">
                    مكتسبة
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <p className="text-slate-500 dark:text-slate-400">لم تحصل على أي شهادات بعد.</p>
          </div>
        )}
      </div>

      {/* Available Certifications */}
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">الشهادات المتاحة</h2>
        {availableCertifications.length > 0 ? (
          <div className="space-y-4">
            {availableCertifications.map(cert => (
              <div key={cert.id} className="flex items-center justify-between bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg border border-slate-200 dark:border-slate-600">
                <div className="flex items-center">
                    <img src={cert.badgeUrl} alt={`${cert.skillName} badge`} className="w-12 h-12 mr-4 object-contain"/>
                    <div>
                        <p className="font-bold text-slate-800 dark:text-slate-100">{cert.skillName}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Provider: {cert.provider}</p>
                    </div>
                </div>
                <button className="bg-slate-800 dark:bg-slate-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-slate-900 dark:hover:bg-slate-500 transition-colors">
                  ابدأ الاختبار
                </button>
              </div>
            ))}
          </div>
        ) : (
           <div className="text-center py-10 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <p className="text-slate-500 dark:text-slate-400">لقد حصلت على جميع الشهادات المتاحة حالياً. تهانينا!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CertificationsTab;
