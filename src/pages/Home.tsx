import React from 'react';
import { ShieldCheck, BrainCircuit, Search, Map, List, BarChart3, Info, ArrowRight, Star, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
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
              SINOARCH <span className="text-arch-primary">ATLAS</span>
            </h1>
            <p className="text-2xl md:text-3xl text-gray-200 font-medium tracking-wide font-serif">
              An interactive learning platform for understanding Chinese traditional architecture and culture.
            </p>
          </div>
          
          <div className="animate-slide-up [animation-delay:200ms] space-y-4">
             <p className="max-w-2xl mx-auto text-gray-300 text-lg md:text-xl leading-relaxed">
               Welcome, global learners! Start your journey into the structural logic and spatial aesthetics of ancient China (pre-1911).
             </p>
             <p className="text-arch-accent font-medium">HSK3+ Friendly • Expert Verified • Interactive 3D</p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-6 pt-8 animate-slide-up [animation-delay:400ms]">
            <Link 
              to="/overview" 
              className="group bg-arch-primary text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-opacity-90 transition-all flex items-center gap-3 shadow-xl hover:shadow-arch-primary/20"
            >
              Start Your Journey
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Beginner's Roadmap Section */}
      <section className="max-w-7xl mx-auto px-4 space-y-10 animate-slide-up [animation-delay:600ms]">
        <div className="text-center space-y-4">
           <div className="inline-flex items-center gap-2 px-4 py-2 bg-arch-primary/10 text-arch-primary rounded-full text-sm font-black uppercase tracking-widest">
             <Map size={16} /> Beginner's Roadmap
           </div>
           <h2 className="text-3xl md:text-4xl font-black text-gray-900 font-serif">How to Start Learning?</h2>
           <p className="text-gray-500 max-w-xl mx-auto text-lg">
             Follow this 3-step guide to build your knowledge from macro history to micro details.
           </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
           {/* Connecting Line (Desktop Only) */}
           <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-100 -z-10"></div>

           {[
             {
               step: "Step 1",
               title: "The Big Picture",
               sub: "宏观视野",
               desc: "Understand the timeline & geography.",
               icon: <Map size={32} />,
               color: "bg-blue-50 text-blue-600",
               link: "/overview",
               btn: "View Map"
             },
             {
               step: "Step 2",
               title: "Start with a Classic",
               sub: "经典入门",
               desc: "Deep dive into China's No.1 Treasure.",
               icon: <Star size={32} />,
               color: "bg-amber-50 text-amber-600",
               link: "/detail/case-001",
               btn: "Visit Foguang Temple"
             },
             {
               step: "Step 3",
               title: "Browse Collection",
               sub: "自由探索",
               desc: "Explore 15 curated masterpieces.",
               icon: <Compass size={32} />,
               color: "bg-red-50 text-arch-primary",
               link: "/list",
               btn: "Explore Library"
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
            <h2 className="text-2xl font-serif">合规声明 Compliance</h2>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4 p-4 bg-gray-50 rounded-2xl">
              <span className="text-arch-primary font-bold">Scope</span>
              <p className="text-gray-600 text-sm">仅包含 1911 年前的中国古代建筑（民居、官府、皇宫、桥梁、宗教、防御）。</p>
            </div>
            <div className="flex gap-4 p-4 bg-red-50/50 rounded-2xl border border-red-100/50">
              <span className="text-red-600 font-bold">Note</span>
              <p className="text-gray-600 text-sm">明确排除 1911 年以后的建筑及非典型历史结构。数据源自权威学术文献。</p>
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
            <h2 className="text-2xl font-serif">AI 增强学习 AI Usage</h2>
          </div>
          <p className="text-gray-400 leading-relaxed relative z-10">
            本项目深度整合通义千问 (Qwen) 大模型，辅助生成术语卡片与多语言解释。
            所有内容均通过专家级人工核实，确保学术准确性与教学适用性，完美适配 HSK3+ 学习路径。
          </p>
          <div className="pt-4 flex gap-2">
            <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-arch-accent">HSK3 Friendly</span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-arch-accent">Expert Verified</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
