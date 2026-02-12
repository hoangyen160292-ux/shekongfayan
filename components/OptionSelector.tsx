import React from 'react';
import { OptionItem } from '../types';

interface OptionSelectorProps {
  title: string;
  options: OptionItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  delay?: number;
}

const OptionSelector: React.FC<OptionSelectorProps> = ({ title, options, selectedId, onSelect, delay = 0 }) => {
  return (
    <div 
      className="mb-8 opacity-0 animate-fade-in-up" 
      style={{ animationDelay: `${delay}ms` }}
    >
      <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2 pl-1">
        <span className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full inline-block"></span>
        {title}
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelect(option.id)}
            className={`
              group relative p-4 rounded-2xl text-left transition-all duration-300 flex flex-col gap-3 h-full
              backdrop-blur-sm border
              hover:-translate-y-1 hover:shadow-lg
              focus:outline-none focus-visible:ring-2 focus-visible:ring-primary
              ${selectedId === option.id 
                ? 'border-indigo-500/30 bg-white/80 shadow-md shadow-indigo-100 ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-50' 
                : 'border-white/40 bg-white/40 hover:bg-white/60 hover:border-indigo-200 text-slate-600'
              }
            `}
          >
            <div className="flex justify-between items-start">
              <div className={`
                w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300
                ${selectedId === option.id 
                  ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-200' 
                  : 'bg-white text-slate-400 group-hover:text-indigo-500 group-hover:bg-indigo-50'
                }
              `}>
                {option.icon}
              </div>
              
              {selectedId === option.id && (
                <span className="flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                </span>
              )}
            </div>
            
            <div>
              <div className={`font-bold text-base mb-1 ${selectedId === option.id ? 'text-indigo-900' : 'text-slate-700'}`}>
                {option.label}
              </div>
              <div className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                {option.description}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default OptionSelector;