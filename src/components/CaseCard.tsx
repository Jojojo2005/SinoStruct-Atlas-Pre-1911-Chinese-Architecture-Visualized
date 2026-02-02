import React from 'react';
import { Link } from 'react-router-dom';
import { BuildingCase } from '../types';
import { MapPin, Calendar, Tag, ArrowUpRight } from 'lucide-react';

interface CaseCardProps {
  building: BuildingCase;
}

const CaseCard: React.FC<CaseCardProps> = ({ building }) => {
  return (
    <Link 
      to={`/detail/${building.id}`}
      className="group bg-white rounded-3xl shadow-premium overflow-hidden hover:shadow-hover transition-all duration-500 flex flex-col border border-gray-100/50 hover:-translate-y-2"
    >
      <div className="h-56 bg-gray-100 relative overflow-hidden">
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 z-10 transition-colors duration-500" />
        
        {/* Type Badge */}
        <div className="absolute top-4 right-4 z-20">
          <span className="glass-dark text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">
            {building.type}
          </span>
        </div>

        {/* Explore Icon */}
        <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="p-4 bg-white rounded-full text-arch-primary shadow-xl scale-50 group-hover:scale-100 transition-transform duration-500">
            <ArrowUpRight size={24} />
          </div>
        </div>

        {building.media && building.media.length > 0 ? (
          <img 
            src={building.media[0].url} 
            alt={building.name_zh}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold text-lg font-serif">
            {building.name_en}
          </div>
        )}
      </div>
      
      <div className="p-6 flex-grow space-y-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-arch-primary transition-colors font-serif mb-1">
            {building.name_zh}
          </h3>
          <p className="text-sm text-gray-400 font-medium tracking-tight italic uppercase">{building.name_en}</p>
        </div>

        <div className="flex items-center gap-4 text-xs font-bold text-gray-500 border-t border-gray-50 pt-4">
          <div className="flex items-center gap-1.5">
            <MapPin size={14} className="text-arch-primary" />
            <span>{building.region}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-arch-primary" />
            <span>{building.year_start}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {building.structure_tags.slice(0, 3).map(tag => (
            <span key={tag} className="bg-gray-50 text-gray-500 px-3 py-1 rounded-lg text-[10px] font-bold group-hover:bg-arch-primary/5 group-hover:text-arch-primary transition-colors">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default CaseCard;
