import React from 'react';
import { ShieldCheck, BrainCircuit, Search, Map, List, BarChart3, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="space-y-12 animate-fade-in">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12 bg-white rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          SinoArch Atlas
          <span className="block text-2xl md:text-3xl text-arch-primary mt-2">
            中国古代建筑结构与空间交互可视化平台
          </span>
        </h1>
        <p className="max-w-2xl mx-auto text-gray-600 text-lg">
          Explore the interaction between structure and space in ancient Chinese architecture (pre-1911). 
          Designed for international students to learn architectural terms and history.
        </p>
        <div className="flex justify-center gap-4">
          <Link 
            to="/list" 
            className="bg-arch-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-all flex items-center gap-2"
          >
            <Search size={20} /> 进入案例库 Browse Cases
          </Link>
          <Link 
            to="/overview" 
            className="border-2 border-arch-primary text-arch-primary px-8 py-3 rounded-lg font-medium hover:bg-arch-primary hover:text-white transition-all flex items-center gap-2"
          >
            <Map size={20} /> 统计视图 Overview
          </Link>
        </div>
      </section>

      {/* Compliance & AI Statement */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-red-50 p-6 rounded-xl border border-red-100">
          <div className="flex items-center gap-2 text-red-700 font-bold mb-4">
            <ShieldCheck size={24} />
            <h2>合规声明 Compliance Statement</h2>
          </div>
          <ul className="space-y-2 text-red-800 text-sm">
            <li>• <strong>范围 Scope:</strong> 仅包含 1911 年前的中国古代建筑（民居、官府、皇宫、桥梁）。</li>
            <li>• <strong>排除项 Exclusions:</strong> 明确排除庙宇（Temples）与宝塔（Pagodas）。</li>
            <li>• <strong>数据来源 Sources:</strong> 所有数据均来源于公开学术资料及历史文献。</li>
          </ul>
        </div>

        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
          <div className="flex items-center gap-2 text-blue-700 font-bold mb-4">
            <BrainCircuit size={24} />
            <h2>AI 使用说明 AI Usage</h2>
          </div>
          <p className="text-blue-800 text-sm leading-relaxed">
            本项目利用 AI 辅助生成术语卡片的初稿及双语解释。所有 AI 生成内容均经过人工复核，
            并提供可追溯的学术来源，以确保准确性与教学适用性（适配 HSK3 水平）。
          </p>
        </div>
      </div>

      {/* Feature Section */}
      <section className="grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 text-center">
          <div className="w-12 h-12 bg-arch-secondary bg-opacity-20 text-arch-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <List size={24} />
          </div>
          <h3 className="font-bold mb-2">15个精选案例</h3>
          <p className="text-sm text-gray-500">涵盖三大建筑类型，中英双语深度解析。</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 text-center">
          <div className="w-12 h-12 bg-arch-secondary bg-opacity-20 text-arch-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 size={24} />
          </div>
          <h3 className="font-bold mb-2">交互式可视化</h3>
          <p className="text-sm text-gray-500">通过时间轴与矩阵图探索结构与功能的联系。</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 text-center">
          <div className="w-12 h-12 bg-arch-secondary bg-opacity-20 text-arch-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <Info size={24} />
          </div>
          <h3 className="font-bold mb-2">双语术语卡片</h3>
          <p className="text-sm text-gray-500">专为国际生设计的 HSK3+ 术语学习系统。</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
