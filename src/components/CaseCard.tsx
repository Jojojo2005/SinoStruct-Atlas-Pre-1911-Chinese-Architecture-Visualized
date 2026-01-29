import React from 'react';
import { Link } from 'react-router-dom';
import { BuildingCase } from '../types';
import { MapPin, Calendar, Tag } from 'lucide-react';

interface CaseCardProps {
  building: BuildingCase;
}

const CaseCard: React.FC<CaseCardProps> = ({ building }) => {
  return (
    <Link 
      to={`/detail/${building.id}`}
      className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all flex flex-col"
    >
      <div className="h-48 bg-gray-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-2 right-2 z-20">
          <span className="bg-arch-primary text-white text-xs px-2 py-1 rounded">
            {building.type}
          </span>
        </div>
        {/* Placeholder for real images */}
        <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold text-lg">
          {building.name_en}
        </div>
      </div>
      
      <div className="p-4 flex-grow space-y-3">
        <div>
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-arch-primary transition-colors">
            {building.name_zh}
          </h3>
          <p className="text-sm text-gray-500 italic">{building.name_en}</p>
        </div>

        <div className="flex flex-wrap gap-y-2 text-xs text-gray-600">
          <div className="flex items-center gap-1 w-1/2">
            <MapPin size={14} className="text-arch-accent" />
            <span>{building.region}</span>
          </div>
          <div className="flex items-center gap-1 w-1/2">
            <Calendar size={14} className="text-arch-accent" />
            <span>{building.year_start}{building.year_start !== building.year_end ? `-${building.year_end}` : ''}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {building.structure_tags.slice(0, 3).map(tag => (
            <span key={tag} className="flex items-center gap-0.5 bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-[10px]">
              <Tag size={10} /> {tag}
            </span>
          ))}
          {building.structure_tags.length > 3 && (
            <span className="text-[10px] text-gray-400 self-center">+{building.structure_tags.length - 3}</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default CaseCard;
