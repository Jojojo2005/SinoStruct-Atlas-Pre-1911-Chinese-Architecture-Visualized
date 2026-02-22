import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Globe } from 'lucide-react';

interface LanguageToggleProps {
  className?: string;
  iconClassName?: string;
}

const LanguageToggle: React.FC<LanguageToggleProps> = ({ className = '', iconClassName = '' }) => {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  };

  return (
    <button
      onClick={toggleLanguage}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 ${className}`}
      aria-label="Toggle Language"
    >
      <Globe size={18} className={iconClassName} />
      <span className="text-xs font-bold uppercase tracking-wider">
        {language === 'zh' ? 'EN' : '中'}
      </span>
    </button>
  );
};

export default LanguageToggle;
