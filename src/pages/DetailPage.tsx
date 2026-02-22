import React, { useMemo, useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import casesData from '../data/cases.json';
import { BuildingCase } from '../types';
import { glossary } from '../data/glossary';
import ProvinceMap from '../components/ProvinceMap';
import { ChevronLeft, MapPin, Calendar, ExternalLink, Cpu, Tag, ChevronRight, Share2, Info, ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const TermCard: React.FC<{ term: string }> = ({ term }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { language, t } = useLanguage();
  const definition = glossary[term] || {
    zh: "这是一个古代建筑中非常重要的结构要素。",
    en: "This is a very important structural element in ancient architecture."
  };

  const primaryDef = language === 'zh' ? definition.zh : definition.en;
  const secondaryDef = language === 'zh' ? definition.en : definition.zh;

  return (
    <div 
      onClick={() => setIsExpanded(!isExpanded)}
      className={`glass-dark p-4 rounded-2xl border-white/5 group/card hover:border-arch-accent/50 transition-all cursor-pointer relative overflow-hidden ${isExpanded ? 'bg-white/10' : ''}`}
    >
      <div className="flex justify-between items-center mb-2">
        <span className="font-bold text-arch-accent text-lg">{term}</span>
        <div className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
           {isExpanded ? <Tag size={14} className="text-arch-accent" /> : <ChevronDown size={14} className="text-gray-500" />}
        </div>
      </div>
      
      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isExpanded ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="pt-2 space-y-2">
           <p className="text-sm text-gray-200 leading-relaxed font-medium">
             {primaryDef}
           </p>
           <p className="text-xs text-gray-400 leading-relaxed italic border-t border-white/10 pt-2">
             {secondaryDef}
           </p>
        </div>
      </div>
      
      {!isExpanded && (
        <p className="text-xs text-gray-500 mt-1 flex items-center gap-2">
           <span className="w-1.5 h-1.5 bg-arch-accent rounded-full animate-pulse"></span>
           {t('detail.ai_glossary.tap_to_learn')}
        </p>
      )}
    </div>
  );
};

const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const buildings = casesData as BuildingCase[];
  
  const building = useMemo(() => buildings.find(b => b.id === id), [id, buildings]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (building?.media && building.media.length > 1) {
      const timer = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % building.media.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [building]);

  if (!building) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="p-6 bg-gray-100 rounded-full text-gray-400">
          <Info size={48} />
        </div>
        <p className="text-xl font-bold text-gray-900 font-serif">{t('detail.case_not_found')}</p>
        <Link to="/list" className="text-arch-primary hover:underline font-bold">{t('detail.back_to_list')}</Link>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % building.media.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + building.media.length) % building.media.length);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pb-20 animate-fade-in space-y-12">
      {/* Top Navigation Bar */}
      <nav className="flex items-center justify-between py-6 border-b border-gray-100">
        <button 
          onClick={() => navigate('/list')}
          className="group flex items-center gap-2 text-gray-400 hover:text-arch-primary transition-colors font-bold text-sm uppercase tracking-widest"
        >
          <div className="p-2 bg-gray-50 rounded-full group-hover:bg-arch-primary/10 transition-colors">
            <ChevronLeft size={18} />
          </div>
          {t('detail.back_to_archive')}
        </button>
        <div className="flex items-center gap-4">
          <button className="p-2 bg-gray-50 rounded-full text-gray-400 hover:text-arch-primary transition-colors">
            <Share2 size={18} />
          </button>
        </div>
      </nav>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-12 gap-12">
        
        {/* Left Column: Visuals & Gallery (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="relative aspect-[4/3] bg-gray-100 rounded-[2rem] overflow-hidden shadow-premium group">
            {building.media && building.media.length > 0 ? (
              <>
                <div className="w-full h-full">
                  {building.media.map((item, index) => (
                    <img 
                      key={index}
                      src={item.url} 
                      alt={`${language === 'zh' ? building.name_zh : building.name_en} - ${index + 1}`}
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
                    />
                  ))}
                </div>
                
                {/* Immersive Controls */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {building.media.length > 1 && (
                  <>
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 flex justify-between items-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <button 
                        onClick={prevImage}
                        className="p-4 glass-dark text-white rounded-full hover:bg-white/20 transition-all active:scale-90"
                      >
                        <ChevronLeft size={24} />
                      </button>
                      <button 
                        onClick={nextImage}
                        className="p-4 glass-dark text-white rounded-full hover:bg-white/20 transition-all active:scale-90"
                      >
                        <ChevronRight size={24} />
                      </button>
                    </div>
                    
                    {/* Progress Indicator */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                      {building.media.map((_, index) => (
                        <button 
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`h-1.5 rounded-full transition-all duration-500 ${index === currentImageIndex ? 'bg-white w-8' : 'bg-white/40 w-2'}`}
                        />
                      ))}
                    </div>
                  </>
                )}
                
                <div className="absolute bottom-8 left-8 text-white z-20 font-black text-[10px] uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {language === 'zh' ? building.name_zh : building.name_en} • {t('detail.image_counter')} {currentImageIndex + 1} / {building.media.length}
                </div>
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                <Info size={48} className="mb-4" />
                <p className="text-xl font-serif">{t('detail.visual_assets_pending')}</p>
              </div>
            )}
          </div>

          {/* Tags Cloud */}
          <div className="flex flex-wrap gap-3">
            {building.structure_tags.map(tag => (
              <span key={tag} className="px-5 py-2.5 bg-white border border-gray-100 rounded-2xl text-xs font-black text-gray-500 hover:border-arch-primary hover:text-arch-primary hover:shadow-premium transition-all cursor-default uppercase tracking-widest">
                #{tag}
              </span>
            ))}
          </div>

          {/* Map Section - Minimalist Province Map */}
          {building.province && building.latitude && building.longitude && (
             <div className="w-full flex-1 min-h-[320px]">
                <ProvinceMap 
                  provinceName={building.province}
                  targetLat={building.latitude}
                  targetLng={building.longitude}
                  targetName={language === 'zh' ? building.name_zh : building.name_en}
                />
             </div>
          )}
        </div>

        {/* Right Column: Info & Text (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-10">
          <header className="space-y-4">
            <div className="inline-block px-4 py-1.5 bg-arch-primary/10 text-arch-primary rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
              {building.type}
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 font-serif leading-tight">
              {language === 'zh' ? building.name_zh : building.name_en}
            </h1>
            <p className="text-2xl text-gray-400 font-medium italic tracking-tight border-l-4 border-gray-100 pl-4">
              {language === 'zh' ? building.name_en : building.name_zh}
            </p>
          </header>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 bg-white rounded-3xl border border-gray-50 shadow-premium group hover:border-arch-primary/20 transition-colors">
              <div className="p-3 bg-arch-primary/5 text-arch-primary rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                <MapPin size={24} />
              </div>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">{t('detail.region')}</p>
              <p className="text-xl font-bold text-gray-900 font-serif">{building.region}</p>
            </div>
            <div className="p-6 bg-white rounded-3xl border border-gray-50 shadow-premium group hover:border-arch-primary/20 transition-colors">
              <div className="p-3 bg-arch-primary/5 text-arch-primary rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                <Calendar size={24} />
              </div>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">{t('detail.period')}</p>
              <p className="text-xl font-bold text-gray-900 font-serif">
                {building.year_start}{building.year_start !== building.year_end ? `-${building.year_end}` : ''}
              </p>
            </div>
          </div>

          {/* Descriptions */}
          <section className="space-y-6">
            <h2 className="text-sm font-black text-gray-900 flex items-center gap-3 uppercase tracking-[0.2em]">
              <div className="w-8 h-px bg-arch-primary" />
              {t('detail.summary')}
            </h2>
            <div className="space-y-8">
              <div className="relative group">
                <div className="absolute -left-4 top-0 bottom-0 w-1 bg-arch-primary/20 rounded-full group-hover:bg-arch-primary transition-colors" />
                <p className="text-gray-900 font-serif text-xl leading-relaxed">
                  {language === 'zh' ? building.summary_zh : building.summary_en}
                </p>
              </div>
              <div className="relative group">
                <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gray-200 rounded-full group-hover:bg-gray-400 transition-colors" />
                <p className="text-gray-500 font-medium italic text-lg leading-relaxed">
                  {language === 'zh' ? building.summary_en : building.summary_zh}
                </p>
              </div>
            </div>
          </section>

          {/* AI Glossary Card - Modernized */}
          <section className="bg-slate-900 p-8 rounded-[2rem] text-white shadow-2xl relative overflow-hidden group flex-1 flex flex-col justify-center">
            <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-125 transition-transform duration-1000">
              <Cpu size={120} />
            </div>
            <div className="relative z-10 space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-black flex items-center gap-3 uppercase tracking-widest">
                  <Cpu size={24} className="text-arch-accent" />
                  {t('detail.ai_glossary.title')}
                </h2>
                <span className="text-[10px] bg-white/10 text-arch-accent px-3 py-1 rounded-full font-black tracking-widest uppercase">{t('detail.ai_glossary.badge')}</span>
              </div>
              
              <div className="space-y-3">
                {building.structure_tags.slice(0, 3).map(tag => (
                  <TermCard key={tag} term={tag} />
                ))}
              </div>
              <p className="text-[10px] text-gray-500 text-center italic tracking-wider">
                {t('detail.ai_glossary.footer')}
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* Footer Sources */}
      <section className="pt-12 border-t border-gray-100 space-y-6">
        <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">{t('detail.references')}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {building.sources.map((source, idx) => (
            <a 
              key={idx} 
              href={source.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl group hover:bg-white hover:shadow-premium transition-all cursor-pointer border border-transparent hover:border-gray-100"
            >
              <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-900 truncate max-w-[200px]">{source.title}</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{source.author}, {source.year}</span>
              </div>
              <ExternalLink size={16} className="text-gray-300 group-hover:text-arch-primary transition-colors" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DetailPage;