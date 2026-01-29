import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, List, BarChart3, Info } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '首页 Home', icon: <Home size={20} /> },
    { path: '/list', label: '案例库 Library', icon: <List size={20} /> },
    { path: '/overview', label: '可视化 Overview', icon: <BarChart3 size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation */}
      <nav className="bg-arch-primary text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold tracking-wider">SinoArch Atlas</span>
              <span className="text-xs bg-arch-accent px-2 py-1 rounded">MVP v0.1</span>
            </div>
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-1 hover:text-arch-secondary transition-colors ${
                    location.pathname === item.path ? 'text-arch-secondary border-b-2 border-arch-secondary' : ''
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© 2026 SinoArch Atlas - 中国古代建筑交互可视化学习平台</p>
          <p className="mt-1">Designed for International Students (HSK3+)</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
