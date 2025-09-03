import React from 'react';
import { Service, Freelancer } from '../types';
import { PageState } from '../App';
import StarIcon from './icons/StarIcon';

interface ServiceCardProps {
    service: Service;
    freelancer: Freelancer | undefined;
    onNavigate: (view: PageState) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, freelancer, onNavigate }) => {
    if (!freelancer) {
        return null; // Or some fallback UI
    }

    return (
        <div 
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
            onClick={() => onNavigate({ page: 'serviceDetails', params: { id: service.id } })}
        >
            <img 
                src={service.images[0] || `https://picsum.photos/seed/service${service.id}/400/300`} 
                alt={service.title}
                className="w-full h-48 object-cover"
            />
            <div className="p-4 flex flex-col flex-grow">
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{service.category}</p>
                <h3 
                    className="text-md font-bold text-slate-800 dark:text-slate-100 hover:text-amber-600 dark:hover:text-amber-500 flex-grow"
                >
                    {service.title}
                </h3>
                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                     <div 
                        className="flex items-center"
                    >
                        <img src={freelancer.avatarUrl} alt={freelancer.name} className="w-8 h-8 rounded-full object-cover mr-2"/>
                        <div>
                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{freelancer.name}</p>
                            <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                                <StarIcon className="w-3 h-3 text-amber-400" />
                                <span className="mr-1">{freelancer.rating.toFixed(1)}</span>
                                <span>({freelancer.reviewsCount})</span>
                            </div>
                        </div>
                    </div>
                     <div className="text-left">
                        <p className="text-xs text-slate-500 dark:text-slate-400">تبدأ من</p>
                        <p className="font-bold text-lg text-slate-800 dark:text-slate-100">{service.packages[0]?.price || 'N/A'} جنيه</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceCard;