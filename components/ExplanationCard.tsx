import React from 'react';
import { Sparkles } from 'lucide-react';

interface ExplanationCardProps {
  explanation: string;
  isLoading: boolean;
}

const ExplanationCard: React.FC<ExplanationCardProps> = ({ explanation, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 animate-pulse">
        <div className="h-4 w-1/3 bg-slate-700 rounded mb-3"></div>
        <div className="h-3 w-full bg-slate-700/50 rounded mb-2"></div>
        <div className="h-3 w-5/6 bg-slate-700/50 rounded"></div>
      </div>
    );
  }

  if (!explanation) return null;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-5 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
            <Sparkles size={64} className="text-yellow-400" />
        </div>
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="text-n8n-primary" size={20} />
        <h3 className="font-semibold text-white">AI Change Summary</h3>
      </div>
      <p className="text-slate-300 text-sm leading-relaxed">
        {explanation}
      </p>
    </div>
  );
};

export default ExplanationCard;
