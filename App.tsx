import React, { useState, useRef } from 'react';
import { Sparkles, MessageSquareQuote, Send } from 'lucide-react';
import { SCENARIOS, STYLES } from './constants';
import OptionSelector from './components/OptionSelector';
import ResultCard from './components/ResultCard';
import { generateSpeech } from './services/geminiService';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [selectedScenario, setSelectedScenario] = useState(SCENARIOS[0].id);
  const [selectedStyle, setSelectedStyle] = useState(STYLES[0].id);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const resultRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async () => {
    if (!inputText.trim()) {
      setError('请输入您想表达的真实内容');
      return;
    }
    
    setError(null);
    setLoading(true);
    setResult(''); 
    
    setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);

    try {
      const scenarioLabel = SCENARIOS.find(s => s.id === selectedScenario)?.label || '通用';
      const styleLabel = STYLES.find(s => s.id === selectedStyle)?.label || '通用';
      
      const generatedText = await generateSpeech({
        content: inputText,
        scenario: scenarioLabel,
        style: styleLabel
      });
      
      setResult(generatedText);
    } catch (e: any) {
      setError(e.message || '发生未知错误，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 relative overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-white/70 backdrop-blur-md border-b border-white/50 sticky top-0">
        <div className="max-w-4xl mx-auto px-4 py-4 md:py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2.5 rounded-xl text-white shadow-lg shadow-indigo-200 transform transition-transform hover:rotate-6">
              <MessageSquareQuote size={26} />
            </div>
            <div>
               <h1 className="text-xl md:text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                社恐发言发生器
              </h1>
              <p className="text-xs text-slate-500 font-medium hidden md:block">拯救社交焦虑，一键生成高情商回复</p>
            </div>
          </div>
          <div className="text-xs font-bold px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full border border-indigo-100">
            v2.0
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto px-4 py-8 md:py-12 flex flex-col gap-8">
        
        {/* Intro & Input Section Group */}
        <section className="animate-fade-in-up" style={{ animationDelay: '0ms' }}>
          <div className="glass-card rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-200/50">
            
            <label htmlFor="content" className="block text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🤫</span> 你的真实想法
            </label>
            
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl opacity-0 group-focus-within:opacity-20 transition duration-500 blur"></div>
              <textarea
                id="content"
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="在此输入你内心真实的想法...
例如：
“老板我想涨工资”
“不想去参加这个无聊的聚餐”
“看到朋友发了好看的照片想夸一下”"
                className="relative w-full h-40 p-5 rounded-2xl bg-slate-50/50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-0 transition-all resize-none text-slate-700 placeholder-slate-400 text-lg leading-relaxed shadow-inner"
              />
              {inputText.length > 0 && (
                  <button 
                      onClick={() => setInputText('')}
                      className="absolute top-4 right-4 text-xs font-medium text-slate-400 hover:text-red-500 hover:bg-red-50 px-2 py-1 rounded-md transition-colors"
                  >
                      清空
                  </button>
              )}
            </div>
            {error && (
              <div className="mt-3 text-red-500 text-sm font-medium flex items-center gap-1.5 animate-pulse bg-red-50 p-2 rounded-lg inline-flex">
                 ⚠️ {error}
              </div>
            )}
          </div>
        </section>

        {/* Options Section */}
        <section>
          <OptionSelector
            title="选择应用场景"
            options={SCENARIOS}
            selectedId={selectedScenario}
            onSelect={setSelectedScenario}
            delay={100}
          />
          
          <OptionSelector
            title="选择表达风格"
            options={STYLES}
            selectedId={selectedStyle}
            onSelect={setSelectedStyle}
            delay={200}
          />
        </section>

        {/* Action Button */}
        <div className="flex justify-center mt-2 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className={`
              relative group overflow-hidden w-full md:w-2/3 py-5 rounded-2xl font-black text-xl text-white shadow-2xl
              transition-all duration-300 transform hover:-translate-y-1 hover:shadow-indigo-500/30 active:translate-y-0
              ${loading ? 'bg-slate-300 cursor-not-allowed' : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-[length:200%_auto] hover:bg-right'}
            `}
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
            <div className="flex items-center justify-center gap-3 relative z-10">
              {loading ? (
                <>
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  <span className="tracking-widest">生成中...</span>
                </>
              ) : (
                <>
                  <Sparkles size={24} className="animate-bounce-slow" />
                  <span>立即生成高情商发言</span>
                  <Send size={24} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </div>
          </button>
        </div>

        {/* Output Section */}
        <div ref={resultRef} className="pb-12">
          {(result || loading) && (
            <ResultCard
              result={result}
              isLoading={loading}
              onRegenerate={handleGenerate}
            />
          )}
        </div>

      </main>

        <footer className="relative z-10 text-center text-slate-400 text-sm py-8 border-t border-slate-200/60 bg-white/30 backdrop-blur-sm">
        <p>© {new Date().getFullYear()} 社恐发言发生器 - 让每一次开口都充满自信</p>
      </footer>
    </div>
  );
};

export default App;