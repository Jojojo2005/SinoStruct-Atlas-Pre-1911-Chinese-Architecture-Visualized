import React, { useState, useMemo } from 'react';
import casesData from '../data/cases.json';
import { BuildingCase, BuildingType } from '../types';
import CaseCard from '../components/CaseCard';
import { Search, Filter, X, Grid, Layout as LayoutIcon } from 'lucide-react';

const ListPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<BuildingType | 'All'>('All');
  const [selectedMaterial, setSelectedMaterial] = useState<string | 'All'>('All');

  const buildings = casesData as BuildingCase[];

  const types: (BuildingType | 'All')[] = ['All', '民居', '桥梁', '官府', '皇宫', '宗教', '防御'];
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
    <div className="max-w-7xl mx-auto px-4 space-y-12 animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-100 pb-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-arch-primary/10 text-arch-primary rounded-full text-xs font-black uppercase tracking-widest">
            <LayoutIcon size={14} /> Case Archive
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 font-serif">建筑案例库</h1>
          <p className="text-gray-400 text-lg font-medium max-w-xl leading-relaxed">
            深度解析 15 个精选古代建筑案例，通过结构、空间与功能的交织，探索华夏建筑之美。
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm font-bold text-gray-400">
          <span className="text-gray-900 text-2xl font-serif">{filteredBuildings.length}</span>
          <span className="uppercase tracking-widest">Selected Cases</span>
        </div>
      </header>

      {/* Filters Bar - Modern Floating Design */}
      <div className="sticky top-20 z-30 bg-white/80 backdrop-blur-xl p-4 rounded-3xl shadow-premium border border-white/50 space-y-4 animate-slide-up [animation-delay:200ms]">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="搜索名称、地域或关键词 Search cases..."
              className="w-full pl-12 pr-12 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-arch-primary/20 outline-none transition-all font-medium text-gray-700"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-200 rounded-full text-gray-400 transition-colors"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* Filters Group */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-2xl border border-transparent hover:border-gray-200 transition-all">
              <Filter size={18} className="text-arch-primary" />
              <div className="flex gap-2">
                {types.map(type => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      selectedType === type 
                      ? 'bg-arch-primary text-white shadow-lg shadow-arch-primary/20' 
                      : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-2xl border border-transparent hover:border-gray-200 transition-all">
              <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Material</span>
              <select
                value={selectedMaterial}
                onChange={(e) => setSelectedMaterial(e.target.value)}
                className="bg-transparent border-none text-xs font-bold text-gray-700 focus:ring-0 outline-none cursor-pointer"
              >
                {materials.map(m => (
                  <option key={m} value={m}>{m === 'All' ? '全部材质' : m}</option>
                ))}
              </select>
            </div>

            {(searchTerm || selectedType !== 'All' || selectedMaterial !== 'All') && (
              <button 
                onClick={() => {setSearchTerm(''); setSelectedType('All'); setSelectedMaterial('All');}}
                className="p-3 text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                title="清除所有筛选"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="space-y-8 animate-slide-up [animation-delay:400ms]">
        {filteredBuildings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredBuildings.map(b => (
              <CaseCard key={b.id} building={b} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 bg-white rounded-3xl border-2 border-dashed border-gray-100 space-y-4">
            <div className="p-6 bg-gray-50 rounded-full text-gray-300">
              <Search size={48} />
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-gray-900 font-serif">未找到相关案例</p>
              <p className="text-gray-400">尝试更换搜索词或调整筛选条件。</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListPage;
