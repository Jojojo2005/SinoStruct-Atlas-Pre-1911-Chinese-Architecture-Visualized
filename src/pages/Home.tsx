import React from 'react';
import { ShieldCheck, BrainCircuit, Search, Map, List, BarChart3, Info, ArrowRight } from 'lucide-react';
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
            <p className="text-2xl md:text-3xl text-gray-200 font-medium tracking-wide">
              中国古代建筑结构与空间交互可视化平台
            </p>
          </div>
          
          <p className="max-w-2xl text-gray-300 text-lg md:text-xl leading-relaxed animate-slide-up [animation-delay:200ms]">
            探索中国古代建筑（1911年以前）的结构逻辑与空间美学。
            为全球学习者设计的 HSK3+ 交互式双语学习系统。
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 pt-4 animate-slide-up [animation-delay:400ms]">
            <Link 
              to="/list" 
              className="group bg-arch-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all flex items-center gap-3 shadow-xl hover:shadow-arch-primary/20"
            >
              <Search size={22} /> 进入案例库 Explore Library
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/overview" 
              className="glass text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center gap-3 shadow-xl border-white/30"
            >
              <BarChart3 size={22} /> 统计视图 Data View
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Section - Clean, Grid-based Layout */}
      <section className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8 animate-slide-up [animation-delay:600ms]">
        {[
          {
            icon: <List size={32} />,
            title: "15个精选案例",
            desc: "涵盖民居、官府、皇宫等六大类型，中英双语深度解析。",
            color: "bg-red-50 text-arch-primary"
          },
          {
            icon: <BarChart3 size={32} />,
            title: "交互式可视化",
            desc: "通过时间轴与多维矩阵探索建筑演变与功能联系。",
            color: "bg-blue-50 text-blue-600"
          },
          {
            icon: <Info size={32} />,
            title: "智能术语系统",
            desc: "专为国际生设计的 HSK3+ 术语卡片与 AI 实时辅助。",
            color: "bg-amber-50 text-arch-accent"
          }
        ].map((item, idx) => (
          <div key={idx} className="group p-8 bg-white rounded-3xl shadow-premium hover:shadow-hover transition-all duration-500 border border-gray-100 hover:-translate-y-2">
            <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
              {item.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
            <p className="text-gray-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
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
