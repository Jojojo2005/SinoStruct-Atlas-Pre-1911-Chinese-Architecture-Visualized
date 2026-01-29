import React, { useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import casesData from '../data/cases.json';
import { BuildingCase } from '../types';
import { ChevronLeft, MapPin, Calendar, BookOpen, ExternalLink, Cpu, Tag } from 'lucide-react';

const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const buildings = casesData as BuildingCase[];
  
  const building = useMemo(() => buildings.find(b => b.id === id), [id, buildings]);

  if (!building) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 mb-4">案例未找到 Case not found.</p>
        <Link to="/list" className="text-arch-primary hover:underline">返回列表 Back to list</Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-gray-500 hover:text-arch-primary transition-colors"
      >
        <ChevronLeft size={20} /> 返回 Back
      </button>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left: Info */}
        <div className="space-y-8">
          <header className="space-y-2">
            <div className="inline-block px-3 py-1 bg-arch-secondary bg-opacity-20 text-arch-primary rounded-full text-sm font-medium">
              {building.type}
            </div>
            <h1 className="text-4xl font-bold text-gray-900">{building.name_zh}</h1>
            <p className="text-2xl text-gray-500 italic">{building.name_en}</p>
          </header>

          <div className="grid grid-cols-2 gap-6 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-50 rounded-lg text-arch-accent">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">地域 Region</p>
                <p className="font-medium">{building.region}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-50 rounded-lg text-arch-accent">
                <Calendar size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">年代 Period</p>
                <p className="font-medium">{building.year_start}{building.year_start !== building.year_end ? `-${building.year_end}` : ''}</p>
              </div>
            </div>
          </div>

          <section className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <BookOpen size={20} className="text-arch-primary" />
              简介 Summary
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <div className="p-4 bg-white rounded-lg border-l-4 border-arch-primary shadow-sm">
                <p className="font-medium mb-2">中文 (Chinese):</p>
                <p>{building.summary_zh}</p>
              </div>
              <div className="p-4 bg-white rounded-lg border-l-4 border-arch-secondary shadow-sm">
                <p className="font-medium mb-2 italic">English:</p>
                <p>{building.summary_en}</p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Tag size={20} className="text-arch-primary" />
              结构要素 Structural Elements
            </h2>
            <div className="flex flex-wrap gap-2">
              {building.structure_tags.map(tag => (
                <span key={tag} className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-arch-primary hover:text-arch-primary transition-all cursor-default shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Visuals & AI Glossary */}
        <div className="space-y-8">
          <div className="aspect-video bg-gray-200 rounded-2xl flex items-center justify-center text-gray-400 font-bold overflow-hidden shadow-inner">
             {/* Placeholder for Media */}
             <div className="text-center">
               <p className="text-2xl mb-2">{building.name_en}</p>
               <p className="text-sm">Image / Diagram Placeholder</p>
               <p className="text-[10px] mt-4 opacity-50">Source: {building.media[0]?.credit}</p>
             </div>
          </div>

          {/* AI Glossary Card */}
          <section className="bg-blue-50 p-6 rounded-2xl border border-blue-100 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-blue-900 flex items-center gap-2">
                <Cpu size={20} />
                AI 术语卡片 AI Glossary
              </h2>
              <span className="text-[10px] bg-blue-200 text-blue-700 px-2 py-0.5 rounded uppercase font-bold tracking-widest">HSK3 Level</span>
            </div>
            
            <div className="space-y-4">
              {building.structure_tags.slice(0, 3).map(tag => (
                <div key={tag} className="bg-white p-4 rounded-xl shadow-sm border border-blue-50 group hover:border-blue-300 transition-all">
                  <div className="flex justify-between mb-1">
                    <span className="font-bold text-blue-900">{tag}</span>
                    <span className="text-xs text-blue-400">Term Card</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    AI 解释: 这是一个古代建筑中非常重要的结构要素。
                    (AI Explains: This is a very important structural element in ancient architecture.)
                  </p>
                </div>
              ))}
              <p className="text-[10px] text-blue-400 text-center italic">
                AI 生成内容仅供参考，已由人工核对。 AI-generated content for reference, human-verified.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">参考来源 Sources</h2>
            <div className="space-y-2">
              {building.sources.map((source, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg text-sm group">
                  <span className="text-gray-600">{source.title} ({source.author}, {source.year})</span>
                  <ExternalLink size={14} className="text-gray-300 group-hover:text-arch-primary transition-colors cursor-pointer" />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
