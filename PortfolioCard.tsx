import React from 'react';
import { PortfolioItem, Freelancer } from '../types';
import { PageState } from '../App';

interface PortfolioCardProps {
    item: PortfolioItem;
    freelancer: Freelancer;
    onNavigate: (view: PageState) => void;
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({ item, freelancer, onNavigate }) => {
    return (
        <div 
            className="group relative rounded-xl overflow-hidden shadow-lg cursor-pointer transform hover:-translate-y-1 transition-all duration-300"
            onClick={() => onNavigate({ page: 'portfolioItemDetails', params: { freelancerId: freelancer.id, portfolioItemId: item.id } })}
        >
            <img 
                src={item.images[0] || `https://picsum.photos/seed/portfolio${item.id}/600/400`}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 p-4 w-full">
                    <h3 className="text-white font-bold text-lg truncate">{item.title}</h3>
                    <div className="flex items-center mt-2">
                        <img src={freelancer.avatarUrl} alt={freelancer.name} className="w-8 h-8 rounded-full object-cover border-2 border-white"/>
                        <p className="text-white text-sm font-semibold mr-2">{freelancer.name}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PortfolioCard;