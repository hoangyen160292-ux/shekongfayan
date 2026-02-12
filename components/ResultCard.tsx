import React, { useState } from 'react';
import { Copy, RefreshCw, Check, Share2 } from 'lucide-react';

interface ResultCardProps {
  result: string;
  onRegenerate: () => void;
  isLoading: boolean;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, onRegenerate, isLoading }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  if (!result && !isLoading) return null;

  return (
    <div className="mt-10 animate-fade-in-up">
      <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-indigo-100 bg-white border border-slate-100 group">
        
        {/* Decorative gradient header line */}
        <div className="h-2 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

        <div className="p-1">
          <div className="bg-slate-50/50 rounded-[1.4rem] p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center gap-2">
                <span className="text-2xl">✨</span> 生成结果
              </h3>
              
              <div className="flex gap-2">
                <button
                  onClick={onRegenerate}
                  disabled={isLoading}
                  className="p-2.5 rounded-xl text-slate-500 hover:bg-white hover:text-indigo-600 hover:shadow-md transition-all duration-200 disabled:opacity-50 active:scale-95"
                  title="重新生成"
                >
                  <RefreshCw size={20} className={isLoading ? 'animate-spin' : ''} />
                </button>
              </div>
            </div>

            {isLoading ? (
              <div className="py-12 flex flex-col items-center justify-center space-y-6">
                 <div className="relative">
                    <div className="w-16 h-16 border-4 border-indigo-100 rounded-full"></div>
                    <div className="w-16 h-16 border-4 border-transparent border-t-indigo-500 rounded-full animate-spin absolute top-0 left-0"></div>
                 </div>
                <div className="flex flex-col items-center space-y-1">
                   <p className="text-slate-800 font-medium animate-pulse">正在疯狂组织语言...</p>
                   <p className="text-slate-400 text-sm">AI 正在调动所有情商细胞</p>
                </div>
              </div>
            ) : (
              <>
                <div className="relative group/text">
                  <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover/text:opacity-100 transition-opacity duration-500 blur-lg"></div>
                  <div className="relative bg-white p-6 rounded-2xl text-slate-700 text-lg leading-loose whitespace-pre-wrap font-medium shadow-sm border border-indigo-50/50">
                    {result}
                  </div>
                </div>
                
                <div className="mt-8 flex flex-col sm:flex-row justify-end gap-3">
                  <button
                    onClick={handleCopy}
                    className={`
                      relative overflow-hidden flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold transition-all duration-300 transform active:scale-95
                      ${copied 
                        ? 'bg-green-500 text-white shadow-lg shadow-green-200 ring-2 ring-green-500 ring-offset-2' 
                        : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-200 hover:shadow-2xl hover:-translate-y-1'
                      }
                    `}
                  >
                     {copied && (
                       <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                     )}
                    {copied ? (
                      <>
                        <Check size={20} />
                        <span>复制成功</span>
                      </>
                    ) : (
                      <>
                        <Copy size={20} />
                        <span>一键复制</span>
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;