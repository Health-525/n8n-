import React, { useState, useCallback } from 'react';
import { Settings, Play, RefreshCw, AlertCircle, ArrowRight } from 'lucide-react';
import EditorPane from './components/EditorPane';
import ExplanationCard from './components/ExplanationCard';
import { optimizeN8nNode } from './services/geminiService';
import { DEFAULT_N8N_JSON, DEFAULT_PROMPT } from './constants';

const App: React.FC = () => {
  const [inputJson, setInputJson] = useState(DEFAULT_N8N_JSON);
  const [userPrompt, setUserPrompt] = useState(DEFAULT_PROMPT);
  const [outputJson, setOutputJson] = useState('');
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOptimize = useCallback(async () => {
    if (!inputJson.trim()) {
      setError("Please provide input JSON.");
      return;
    }
    
    setLoading(true);
    setError(null);
    setExplanation('');
    setOutputJson('');

    try {
      const result = await optimizeN8nNode(inputJson, userPrompt);
      setOutputJson(result.updatedJson);
      setExplanation(result.explanation);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [inputJson, userPrompt]);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-n8n-primary selection:text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-n8n-primary flex items-center justify-center shadow-lg shadow-n8n-primary/20">
              <Settings className="text-white w-5 h-5" />
            </div>
            <h1 className="font-bold text-xl tracking-tight">
              n8n <span className="text-n8n-primary">Optimizer</span>
            </h1>
          </div>
          <div className="text-xs font-mono text-gray-500 bg-gray-900 px-2 py-1 rounded border border-gray-800">
            Powered by Gemini 2.5 Flash
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Requirement Input Section */}
        <section className="mb-8">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-2xl">
            <label className="block text-sm font-medium text-gray-400 mb-2">
              What would you like to change about this node?
            </label>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  value={userPrompt}
                  onChange={(e) => setUserPrompt(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-n8n-primary/50 transition-all font-mono text-sm"
                  placeholder="e.g., Download best quality video and audio separately..."
                />
              </div>
              <button
                onClick={handleOptimize}
                disabled={loading}
                className={`
                  inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-white transition-all
                  ${loading 
                    ? 'bg-gray-700 cursor-not-allowed opacity-70' 
                    : 'bg-n8n-primary hover:bg-n8n-hover hover:shadow-lg hover:shadow-n8n-primary/30 active:transform active:scale-95'}
                `}
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Processing
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 fill-current" />
                    Generate
                  </>
                )}
              </button>
            </div>
            {error && (
              <div className="mt-4 flex items-center gap-2 text-red-400 text-sm bg-red-900/10 p-3 rounded-lg border border-red-900/30">
                <AlertCircle size={16} />
                {error}
              </div>
            )}
          </div>
        </section>

        {/* Editor Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px]">
          
          {/* Left: Input */}
          <div className="flex flex-col gap-4 h-full">
            <EditorPane 
              title="Input Node JSON" 
              value={inputJson} 
              onChange={setInputJson}
              language="json"
            />
          </div>

          {/* Right: Output */}
          <div className="flex flex-col gap-4 h-full">
            {outputJson ? (
              <>
                 <EditorPane 
                    title="Optimized Node JSON" 
                    value={outputJson} 
                    readOnly 
                    language="json"
                    action={<span className="text-xs text-green-400 font-mono flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span>Ready</span>}
                 />
                 <ExplanationCard explanation={explanation} isLoading={false} />
              </>
            ) : (
               <div className="h-full bg-gray-900/30 border-2 border-dashed border-gray-800 rounded-xl flex flex-col items-center justify-center text-gray-600 gap-4">
                  {loading ? (
                      <div className="flex flex-col items-center gap-3 animate-pulse">
                         <div className="w-12 h-12 rounded-full bg-gray-800"></div>
                         <p>Analyzing yt-dlp parameters...</p>
                      </div>
                  ) : (
                    <>
                        <ArrowRight className="w-12 h-12 opacity-20" />
                        <p className="text-sm">Modified JSON will appear here</p>
                    </>
                  )}
               </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
