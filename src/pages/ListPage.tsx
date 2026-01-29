import React, { useState, useMemo } from 'react';
import casesData from '../data/cases.json';
import { BuildingCase, BuildingType } from '../types';
import CaseCard from '../components/CaseCard';
import { Search, Filter, X } from 'lucide-react';

const ListPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<BuildingType | 'All'>('All');
  const [selectedMaterial, setSelectedMaterial] = useState<string | 'All'>('All');

  const buildings = casesData as BuildingCase[];

  const types: (BuildingType | 'All')[] = ['All', '民居', '桥梁', '官府', '皇宫'];
  const materials = useMemo(() => {
    const all = buildings.flatMap(b => b.material_tags);
    return ['All', ...Array.from(new Set(all))];
  }, [buildings]);

  const filteredBuildings = useMemo(() => {
    return buildings.filter(b => {
      const matchesSearch = 
        b.name_zh.includes(searchTerm) || 
        b.name_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.region.includes(searchTerm);
      
      const matchesType = selectedType === 'All' || b.type === selectedType;
      const matchesMaterial = selectedMaterial === 'All' || b.material_tags.includes(selectedMaterial);

      return matchesSearch && matchesType && matchesMaterial;
    });
  }, [searchTerm, selectedType, selectedMaterial, buildings]);

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">建筑案例库 Case Library</h1>
        <p className="text-gray-500">探索 15 个精选古代建筑案例。 Explore 15 selected ancient building cases.</p>
      </header>

      {/* Filters */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="搜索名称或地域 Search by name or region..."
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-arch-primary focus:border-transparent outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-6 items-center">
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-arch-primary" />
            <span className="text-sm font-medium text-gray-700">建筑类型 Type:</span>
            <div className="flex flex-wrap gap-2">
              {types.map(type => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-3 py-1 rounded-full text-xs transition-all ${
                    selectedType === type 
                    ? 'bg-arch-primary text-white shadow-sm' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">主要材料 Material:</span>
            <select
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              className="bg-gray-100 border-none rounded-lg text-xs py-1 px-2 focus:ring-2 focus:ring-arch-primary outline-none"
            >
              {materials.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span>找到 {filteredBuildings.length} 个结果 Found {filteredBuildings.length} results</span>
          { (searchTerm || selectedType !== 'All' || selectedMaterial !== 'All') && (
            <button 
              onClick={() => {setSearchTerm(''); setSelectedType('All'); setSelectedMaterial('All');}}
              className="text-arch-primary hover:underline flex items-center gap-1"
            >
              清除所有筛选 Clear All
            </button>
          )}
        </div>

        {filteredBuildings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBuildings.map(b => (
              <CaseCard key={b.id} building={b} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
            <p className="text-gray-400">没有找到匹配的案例。 No cases found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListPage;
