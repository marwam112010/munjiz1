import React, { useState } from 'react';
import { User } from '../../types';
import CheckCircleIcon from '../icons/CheckCircleIcon';
import XCircleIcon from '../icons/XCircleIcon';
import ClockIcon from '../icons/ClockIcon';

interface DocumentsTabProps {
  user: User;
  onVerificationSubmit: (userId: number, documents: { front: string; back: string; }) => void;
}

const FileUploadBox = ({ label, required, onChange, previewUrl, fileName }: { 
  label: string; 
  required?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  previewUrl: string | null;
  fileName: string | null;
}) => (
  <div>
    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="mt-1">
      <div className="flex items-center justify-center w-full">
        <label htmlFor={`file-upload-${label}`} className="flex flex-col items-center justify-center w-full h-48 border-2 border-slate-300 dark:border-slate-600 border-dashed rounded-lg cursor-pointer bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700">
          {previewUrl ? (
            <img src={previewUrl} alt="Preview" className="h-full w-full object-contain rounded-lg p-1" />
          ) : (
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <svg className="w-8 h-8 mb-4 text-slate-500 dark:text-slate-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/></svg>
              <p className="mb-2 text-sm text-slate-500 dark:text-slate-400"><span className="font-semibold">انقر للتحميل</span> أو اسحب وأفلت</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">PNG, JPG (MAX. 800x400px)</p>
            </div>
          )}
          <input id={`file-upload-${label}`} type="file" className="hidden" onChange={onChange} accept="image/png, image/jpeg" />
        </label>
      </div>
       {fileName && <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">الملف المحدد: {fileName}</p>}
    </div>
  </div>
);

const DocumentsTab: React.FC<DocumentsTabProps> = ({ user, onVerificationSubmit }) => {
  const [idFront, setIdFront] = useState<{ file: File | null, preview: string | null }>({ file: null, preview: null });
  const [idBack, setIdBack] = useState<{ file: File | null, preview: string | null }>({ file: null, preview: null });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'front' | 'back') => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const preview = URL.createObjectURL(file);
      if (type === 'front') {
        setIdFront({ file, preview });
      } else {
        setIdBack({ file, preview });
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(idFront.preview && idBack.preview) {
        onVerificationSubmit(user.id, { front: idFront.preview, back: idBack.preview });
    }
  };

  const renderStatus = () => {
    switch(user.verificationStatus) {
        case 'approved':
            return (
                <div className="p-6 text-center bg-green-50 dark:bg-green-900/40 border-2 border-green-200 dark:border-green-700/50 rounded-xl">
                    <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto" />
                    <h3 className="text-xl font-bold text-green-800 dark:text-green-200 mt-4">حسابك موثق</h3>
                    <p className="text-green-700 dark:text-green-300 mt-1">لقد تم التحقق من هويتك بنجاح. تظهر الآن علامة التوثيق بجانب اسمك.</p>
                </div>
            );
        case 'pending':
             return (
                <div className="p-6 text-center bg-yellow-50 dark:bg-yellow-900/40 border-2 border-yellow-200 dark:border-yellow-700/50 rounded-xl">
                    <ClockIcon className="w-16 h-16 text-yellow-500 mx-auto" />
                    <h3 className="text-xl font-bold text-yellow-800 dark:text-yellow-200 mt-4">الطلب قيد المراجعة</h3>
                    <p className="text-yellow-700 dark:text-yellow-300 mt-1">لقد استلمنا وثائقك وهي الآن قيد المراجعة من قبل فريقنا. سيصلك إشعار بالنتيجة قريباً.</p>
                </div>
            );
        case 'rejected':
             return (
                <div className="p-6 text-center bg-red-50 dark:bg-red-900/40 border-2 border-red-200 dark:border-red-700/50 rounded-xl">
                    <XCircleIcon className="w-16 h-16 text-red-500 mx-auto" />
                    <h3 className="text-xl font-bold text-red-800 dark:text-red-200 mt-4">تم رفض الطلب</h3>
                    <p className="text-red-700 dark:text-red-300 mt-1">للأسف، لم نتمكن من توثيق حسابك. يمكنك المحاولة مرة أخرى بوثائق واضحة.</p>
                </div>
            );
        case 'none':
        default:
            return (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FileUploadBox label="وجه البطاقة (الهوية أو الاقامة )" required onChange={(e) => handleFileChange(e, 'front')} previewUrl={idFront.preview} fileName={idFront.file?.name || null} />
                        <FileUploadBox label="ظهر البطاقة (الهوية أو الاقامة )" required onChange={(e) => handleFileChange(e, 'back')} previewUrl={idBack.preview} fileName={idBack.file?.name || null} />
                    </div>
                     <div className="mt-8 border-t border-slate-200 dark:border-slate-700 pt-6 text-left">
                        <button type="submit" disabled={!idFront.file || !idBack.file} className="bg-amber-500 text-white font-bold py-2.5 px-8 rounded-lg shadow-md hover:bg-amber-600 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed">
                            إرسال الوثائق للمراجعة
                        </button>
                    </div>
                </form>
            );
    }
  };


  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">التحقق من الوثائق</h2>
      <p className="mt-2 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 pb-6 mb-6">
        التحقق من هويتك أمر بالغ الأهمية في بناء الثقة داخل مجتمع مُنجِز.
        سيتم الاحتفاظ بجميع البيانات التي يتم تحميلها كجزء من هذه العملية بسرية تامة.
      </p>
      {renderStatus()}
    </div>
  );
};

export default DocumentsTab;
