import React from 'react';
import { ShieldCheck, BrainCircuit, Map, Star, Compass, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Home: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section - SpaceX Inspired Immersive Design */}
      <section className="relative h-[80vh] -mt-8 -mx-4 sm:-mx-6 lg:-mx-8 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="/Image/foguangsidongdadian/1.jpg" 
            alt="Hero Background" 
            className="w-full h-full object-cover scale-110 animate-fade-in"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-arch-bg" />
        </div>

        {/* Hero Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4 space-y-8 max-w-5xl mx-auto">
          <div className="space-y-4 animate-slide-up">
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter font-serif">
              {t('home.hero.title_prefix')} <span className="text-arch-primary">{t('home.hero.title_suffix')}</span>
            </h1>
            <p className="text-2xl md:text-3xl text-gray-200 font-medium tracking-wide font-serif">
              {t('home.hero.subtitle')}
            </p>
          </div>
          
          <div className="animate-slide-up [animation-delay:200ms] space-y-4">
             <p className="max-w-2xl mx-auto text-gray-300 text-lg md:text-xl leading-relaxed">
               {t('home.hero.description')}
             </p>
             <p className="text-arch-accent font-medium">{t('home.hero.tags')}</p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-6 pt-8 animate-slide-up [animation-delay:400ms]">
            <Link 
              to="/overview" 
              className="group bg-arch-primary text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-opacity-90 transition-all flex items-center gap-3 shadow-xl hover:shadow-arch-primary/20"
            >
              {t('home.hero.start_btn')}
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Beginner's Roadmap Section */}
      <section className="max-w-7xl mx-auto px-4 space-y-10 animate-slide-up [animation-delay:600ms]">
        <div className="text-center space-y-4">
           <div className="inline-flex items-center gap-2 px-4 py-2 bg-arch-primary/10 text-arch-primary rounded-full text-sm font-black uppercase tracking-widest">
             <Map size={16} /> {t('home.roadmap.badge')}
           </div>
           <h2 className="text-3xl md:text-4xl font-black text-gray-900 font-serif">{t('home.roadmap.title')}</h2>
           <p className="text-gray-500 max-w-xl mx-auto text-lg">
             {t('home.roadmap.subtitle')}
           </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
           {/* Connecting Line (Desktop Only) */}
           <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-100 -z-10"></div>

           {[
             {
               step: t('home.roadmap.steps.1.step'),
               title: t('home.roadmap.steps.1.title'),
               sub: t('home.roadmap.steps.1.sub'),
               desc: t('home.roadmap.steps.1.desc'),
               icon: <Map size={32} />,
               color: "bg-blue-50 text-blue-600",
               link: "/overview",
               btn: t('home.roadmap.steps.1.btn')
             },
             {
               step: t('home.roadmap.steps.2.step'),
               title: t('home.roadmap.steps.2.title'),
               sub: t('home.roadmap.steps.2.sub'),
               desc: t('home.roadmap.steps.2.desc'),
               icon: <Star size={32} />,
               color: "bg-amber-50 text-amber-600",
               link: "/detail/case-001",
               btn: t('home.roadmap.steps.2.btn')
             },
             {
               step: t('home.roadmap.steps.3.step'),
               title: t('home.roadmap.steps.3.title'),
               sub: t('home.roadmap.steps.3.sub'),
               desc: t('home.roadmap.steps.3.desc'),
               icon: <Compass size={32} />,
               color: "bg-red-50 text-arch-primary",
               link: "/list",
               btn: t('home.roadmap.steps.3.btn')
             }
           ].map((item, idx) => (
             <Link key={idx} to={item.link} className="group relative bg-white p-8 rounded-3xl shadow-premium border border-gray-100 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
               <div className={`w-20 h-20 ${item.color} rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                 {item.icon}
               </div>
               <div className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">{item.step}</div>
               <h3 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h3>
               <p className="text-sm font-medium text-gray-400 mb-4">{item.sub}</p>
               <p className="text-gray-600 mb-8 flex-grow">{item.desc}</p>
               <div className="px-6 py-2 rounded-full bg-gray-50 text-gray-900 font-bold text-sm group-hover:bg-arch-primary group-hover:text-white transition-colors">
                 {item.btn}
               </div>
             </Link>
           ))}
        </div>
      </section>

      {/* Compliance & AI Section - Modern Refined Design */}
      <section className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
        <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-premium space-y-6">
          <div className="flex items-center gap-4 text-arch-primary font-black">
            <div className="p-3 bg-arch-primary/10 rounded-xl">
              <ShieldCheck size={28} />
            </div>
            <h2 className="text-2xl font-serif">{t('home.compliance.title')}</h2>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4 p-4 bg-gray-50 rounded-2xl">
              <span className="text-arch-primary font-bold">{t('home.compliance.scope_label')}</span>
              <p className="text-gray-600 text-sm">{t('home.compliance.scope_text')}</p>
            </div>
            <div className="flex gap-4 p-4 bg-red-50/50 rounded-2xl border border-red-100/50">
              <span className="text-red-600 font-bold">{t('home.compliance.note_label')}</span>
              <p className="text-gray-600 text-sm">{t('home.compliance.note_text')}</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 p-10 rounded-3xl text-white shadow-premium space-y-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform duration-1000">
            <BrainCircuit size={120} />
          </div>
          <div className="flex items-center gap-4 font-black">
            <div className="p-3 bg-white/10 rounded-xl">
              <BrainCircuit size={28} className="text-arch-accent" />
            </div>
            <h2 className="text-2xl font-serif">{t('home.ai.title')}</h2>
          </div>
          <p className="text-gray-400 leading-relaxed relative z-10">
            {t('home.ai.description')}
          </p>
          <div className="pt-4 flex gap-2">
            <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-arch-accent">{t('home.ai.tags.hsk')}</span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-arch-accent">{t('home.ai.tags.expert')}</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
