import React, { useState } from 'react';
import { Service, ServicePackage } from '../../types';
import PlusIcon from '../icons/PlusIcon';
import PhotoIcon from '../icons/PhotoIcon';
import XMarkIcon from '../icons/XMarkIcon';
import TrashIcon from '../icons/TrashIcon';
import PencilIcon from '../icons/PencilIcon';
import EyeIcon from '../icons/EyeIcon';
import MapPinIcon from '../icons/MapPinIcon';
import CreditCardIcon from '../icons/CreditCardIcon';

interface ServicesTabProps {
  freelancerId: number;
  services: Service[];
  onAddService: (service: Omit<Service, 'id' | 'status' | 'rejectionReason'>) => void;
  onDeleteService: (serviceId: number) => void;
  showFormInitially?: boolean;
}

interface PackageFormData {
  name: 'أساسية' | 'متوسطة' | 'متقدمة';
  details: string;
  price: string;
  deliveryTime: string;
}

const ServicesTab: React.FC<ServicesTabProps> = ({ freelancerId, services, onAddService, onDeleteService, showFormInitially = false }) => {
  const [showForm, setShowForm] = useState(showFormInitially);
  
  // Form State
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [packages, setPackages] = useState<PackageFormData[]>([
    { name: 'أساسية', details: '', price: '', deliveryTime: '' },
  ]);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [error, setError] = useState('');

  const resetForm = () => {
    setTitle('');
    setDetails('');
    setCategory('');
    setLocation('');
    setPaymentMethod('');
    setImageFiles([]);
    setImagePreviews([]);
    setPackages([{ name: 'أساسية', details: '', price: '', deliveryTime: '' }]);
    setTags([]);
    setTagInput('');
    setError('');
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const remainingSlots = 10 - imageFiles.length;
      if (files.length > remainingSlots) {
        setError(`يمكنك تحميل ${remainingSlots} صور إضافية فقط.`);
        return;
      }
      setError('');
      setImageFiles(prev => [...prev, ...files]);
      const newPreviews = files.map(file => URL.createObjectURL(file));
      setImagePreviews(prev => [...prev, ...newPreviews]);
    }
  };

  const removeImage = (index: number) => {
    setImageFiles(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };
  
  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === ',' || e.key === 'Enter') && tagInput.trim()) {
      e.preventDefault();
      if (tags.length >= 4) {
        setError("أقصى حد هو 4 علامات.");
        return;
      }
      const newTag = tagInput.trim();
      if (!tags.includes(newTag)) {
        setTags([...tags, newTag]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handlePackageChange = (index: number, field: keyof Omit<PackageFormData, 'name'>, value: string) => {
    const updatedPackages = [...packages];
    updatedPackages[index] = { ...updatedPackages[index], [field]: value };
    setPackages(updatedPackages);
  };

  const addPackage = () => {
    if (packages.length < 3) {
      setPackages(prev => {
        const nextPackageName = prev.length === 1 ? 'متوسطة' : 'متقدمة';
        return [...prev, { name: nextPackageName, details: '', price: '', deliveryTime: '' }];
      });
    }
  };

  const removePackage = (index: number) => {
    setPackages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isAnyPackageInvalid = packages.some(p => !p.details || !p.price || !p.deliveryTime);
    if (!title || !details || !category || isAnyPackageInvalid || !location || !paymentMethod) {
      setError('يرجى ملء جميع الحقول المطلوبة في الخدمة وكل الباقات.');
      return;
    }
    setError('');

    const formattedPackages: ServicePackage[] = packages.map(p => ({
      name: p.name,
      details: p.details,
      price: parseFloat(p.price) || 0,
      deliveryTime: parseInt(p.deliveryTime, 10) || 0,
    }));

    const newService: Omit<Service, 'id' | 'status' | 'rejectionReason'> = {
      freelancerId,
      title,
      details,
      category,
      location,
      paymentMethod,
      images: imagePreviews,
      packages: formattedPackages,
      tags,
    };
    
    onAddService(newService);
    
    resetForm();
    setShowForm(false);
  };

  const StatusBadge: React.FC<{status: Service['status']}> = ({ status }) => {
    const styles = {
        pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
        approved: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        rejected: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
    };
    const text = {
        pending: 'قيد المراجعة',
        approved: 'مقبول',
        rejected: 'مرفوض',
    };
    return <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${styles[status]}`}>{text[status]}</span>
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
        <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700 pb-4 mb-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">الخدمات</h2>
            {!showForm && (
                <button onClick={() => setShowForm(true)} className="inline-flex items-center bg-amber-500 text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-amber-600 transition-colors">
                    <PlusIcon className="w-5 h-5 ml-2" />
                    أضف خدمة
                </button>
            )}
        </div>

        {showForm && (
          <div className="mb-8 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 animate-fade-in">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">أنشئ خدمة</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div>
                <label htmlFor="service-title" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">عنوان الخدمة</label>
                <input type="text" id="service-title" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-white dark:bg-slate-700 dark:text-slate-200 border-2 border-slate-200 dark:border-slate-600 rounded-lg py-2 px-4 focus:border-amber-500" />
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">اختر عنوانًا مختصرًا وواضحًا يعكس ما ستقدمه بالتحديد في خدمتك.</p>
              </div>

              {/* Details */}
              <div>
                <label htmlFor="service-details" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">التفاصيل</label>
                <textarea id="service-details" rows={4} value={details} onChange={e => setDetails(e.target.value)} className="w-full bg-white dark:bg-slate-700 dark:text-slate-200 border-2 border-slate-200 dark:border-slate-600 rounded-lg py-2 px-4 focus:border-amber-500"></textarea>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">أضف مزيدًا من التفاصيل حول خدمتك. يمنع وضع البريد الالكتروني، رقم الهاتف أو أي معلومات اتصال أخرى.</p>
              </div>

              {/* Category */}
              <div>
                <label htmlFor="service-category" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">الفئة</label>
                <select id="service-category" value={category} onChange={e => setCategory(e.target.value)} className="w-full bg-white dark:bg-slate-700 dark:text-slate-200 border-2 border-slate-200 dark:border-slate-600 rounded-lg py-2 px-4 focus:border-amber-500">
                  <option value="">اختر الفئة</option>
                  <option>تصميم وجرافيك</option>
                  <option>تطوير وبرمجة</option>
                  <option>كتابة وترجمة</option>
                </select>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">حدد فئة ذات صلة لمساعدة العملاء في العثور على خدمتك.</p>
              </div>

              {/* Location */}
              <div>
                <label htmlFor="service-location" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">الموقع</label>
                <div className="relative">
                   <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                        <MapPinIcon className="h-5 w-5 text-slate-400" />
                    </div>
                    <select id="service-location" value={location} onChange={e => setLocation(e.target.value)} className="w-full appearance-none bg-white dark:bg-slate-700 dark:text-slate-200 border-2 border-slate-200 dark:border-slate-600 rounded-lg py-2.5 px-4 pr-10 focus:border-amber-500">
                      <option value="">اختر المكان الذي ستقدم فيه هذه الخدمة</option>
                      <option value="remote">عن بعد</option>
                      <option value="on-site">في موقع العميل</option>
                      <option value="both">كلاهما</option>
                    </select>
                </div>
              </div>
              
              {/* Payment Method */}
              <div>
                <label htmlFor="service-payment" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">طريقة الدفع</label>
                 <div className="relative">
                   <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                        <CreditCardIcon className="h-5 w-5 text-slate-400" />
                    </div>
                    <select id="service-payment" value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)} className="w-full appearance-none bg-white dark:bg-slate-700 dark:text-slate-200 border-2 border-slate-200 dark:border-slate-600 rounded-lg py-2.5 px-4 pr-10 focus:border-amber-500">
                      <option value="">كيف تريد أن يدفع لك</option>
                      <option value="wallet">المحفظة</option>
                      <option value="bank">تحويل بنكي</option>
                    </select>
                </div>
              </div>

              {/* Images */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">الصور</label>
                <div className="mt-1 p-4 border-2 border-slate-300 dark:border-slate-600 border-dashed rounded-md">
                    <div className="flex flex-col items-center justify-center space-y-2 text-center h-32 bg-slate-100 dark:bg-slate-700/50 rounded-md">
                        <PhotoIcon className="h-8 w-8 text-slate-400" />
                        <label htmlFor="service-images" className="relative cursor-pointer bg-amber-500 text-white rounded-md text-sm font-medium py-1 px-4 hover:bg-amber-600">
                            <span>ارفق صورك هنا</span>
                            <input id="service-images" type="file" className="sr-only" accept="image/png, image/jpeg, image/webp" onChange={handleImageChange} multiple />
                        </label>
                        <p className="text-xs text-slate-500 dark:text-slate-400">يدعم: png, jpeg, webp (أقصى شيء 10 صور من 10 ميغابايت)</p>
                    </div>
                </div>
                {imagePreviews.length > 0 && (
                    <div className="mt-4 grid grid-cols-4 sm:grid-cols-5 gap-2">
                        {imagePreviews.map((p, i) => (
                            <div key={i} className="relative aspect-square">
                                <img src={p} alt={`Preview ${i}`} className="w-full h-full object-cover rounded-md"/>
                                <button type="button" onClick={() => removeImage(i)} className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full p-0.5"><XMarkIcon className="w-3 h-3"/></button>
                            </div>
                        ))}
                    </div>
                )}
              </div>
              
              {/* Packages */}
              <div>
                {packages.map((pkg, index) => (
                    <div key={index} className="p-4 bg-amber-50 dark:bg-amber-900/30 rounded-lg border border-amber-200 dark:border-amber-700/50 mb-4">
                        <div className="flex justify-between items-center mb-3">
                            <h4 className="font-semibold text-slate-800 dark:text-slate-100">{`الباقة ${pkg.name}`}</h4>
                            {index > 0 && (
                                <button
                                    type="button"
                                    onClick={() => removePackage(index)}
                                    className="p-1 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full"
                                    aria-label={`حذف الباقة ${pkg.name}`}
                                >
                                    <TrashIcon className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                        <div className="space-y-4">
                            <textarea
                                placeholder="تفاصيل الباقة"
                                value={pkg.details}
                                onChange={e => handlePackageChange(index, 'details', e.target.value)}
                                rows={3}
                                className="w-full bg-white dark:bg-slate-700 dark:text-slate-200 border-2 border-slate-200 dark:border-slate-600 rounded-lg py-2 px-4 focus:border-amber-500"
                            ></textarea>
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    type="number"
                                    placeholder="السعر (جنيه)"
                                    value={pkg.price}
                                    onChange={e => handlePackageChange(index, 'price', e.target.value)}
                                    className="w-full bg-white dark:bg-slate-700 dark:text-slate-200 border-2 border-slate-200 dark:border-slate-600 rounded-lg py-2 px-4 focus:border-amber-500"
                                />
                                <input
                                    type="number"
                                    placeholder="مدة التسليم (يوم)"
                                    value={pkg.deliveryTime}
                                    onChange={e => handlePackageChange(index, 'deliveryTime', e.target.value)}
                                    className="w-full bg-white dark:bg-slate-700 dark:text-slate-200 border-2 border-slate-200 dark:border-slate-600 rounded-lg py-2 px-4 focus:border-amber-500"
                                />
                            </div>
                        </div>
                    </div>
                ))}
                {packages.length < 3 && (
                    <button
                        type="button"
                        onClick={addPackage}
                        className="w-full mt-2 text-sm text-center font-semibold text-amber-600 bg-amber-100 dark:bg-amber-900/50 dark:text-amber-400 rounded-lg py-2 hover:bg-amber-200 dark:hover:bg-amber-900 transition"
                    >
                        أضف باقة أخرى
                    </button>
                )}
              </div>
              
               {/* Tags */}
              <div>
                <label htmlFor="service-tags" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">علامات البحث</label>
                <input type="text" id="service-tags" value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={handleTagKeyDown} placeholder="مثال : برمجة ، ترجمة ، توصيل إلخ..." className="w-full bg-white dark:bg-slate-700 dark:text-slate-200 border-2 border-slate-200 dark:border-slate-600 rounded-lg py-2 px-4 focus:border-amber-500" />
                 <div className="flex flex-wrap gap-2 mt-2">
                    {tags.map(t => (
                      <span key={t} className="flex items-center bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-semibold px-2 py-1 rounded-full">
                        {t}
                        <button type="button" onClick={() => removeTag(t)} className="mr-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-slate-100"><XMarkIcon className="w-3 h-3"/></button>
                      </span>
                    ))}
                  </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">تساعد العلامات العملاء في العثور على خدمتك (أقصى حد {4 - tags.length} علامات)</p>
              </div>

              {error && <p className="text-red-600 text-sm">{error}</p>}
              
              {/* Actions */}
              <div className="flex justify-end items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                <button type="button" onClick={() => {setShowForm(false); resetForm();}} className="font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white">إلغاء</button>
                <button type="submit" className="bg-amber-500 text-white font-bold py-2.5 px-8 rounded-lg shadow-md hover:bg-amber-600 transition-colors">حفظ</button>
              </div>
            </form>
          </div>
        )}
        
        {/* Services Grid */}
        <div>
            {services.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map(service => (
                        <div key={service.id} className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden shadow-sm relative bg-white dark:bg-slate-800">
                            <img src={service.images[0] || 'https://picsum.photos/seed/service/400/300'} alt={service.title} className="w-full h-40 object-cover" />
                             <div className="absolute top-2 right-2">
                                <StatusBadge status={service.status} />
                             </div>
                            <div className="p-4">
                                <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate hover:text-amber-600 dark:hover:text-amber-500 cursor-pointer">{service.title}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{service.category}</p>
                                <div className="mt-3 text-right">
                                    <span className="text-lg font-bold text-slate-900 dark:text-white">تبدأ من {service.packages[0]?.price || 0} جنيه</span>
                                </div>
                            </div>
                            <div className="p-2 bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-2">
                                <button className="p-2 text-slate-500 hover:text-amber-600 dark:hover:text-amber-500"><EyeIcon className="w-5 h-5"/></button>
                                <button className="p-2 text-slate-500 hover:text-blue-600 dark:hover:text-blue-500"><PencilIcon className="w-5 h-5"/></button>
                                <button onClick={() => onDeleteService(service.id)} className="p-2 text-slate-500 hover:text-red-600 dark:hover:text-red-500"><TrashIcon className="w-5 h-5"/></button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                !showForm && <div className="text-center py-10 bg-slate-50 dark:bg-slate-700/50 rounded-lg"><p className="text-slate-500 dark:text-slate-400">لم تقم بإضافة أي خدمات بعد. ابدأ الآن!</p></div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ServicesTab;
