import React, { useState, useEffect } from 'react';
import { Template } from '../types/templates';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Copy, Check, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

const TemplateEditor = ({ template }: { template: Template }) => {
  const [content, setContent] = useState(template.content);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setContent(template.content);
    setCopied(false);
  }, [template]);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    toast.success("Gekopieerd naar klembord!");
    setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => {
    setContent(template.content);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{template.title}</h2>
          <p className="text-sm text-slate-500">{template.description}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} className="gap-2">
            <RefreshCw size={14} /> Reset
          </Button>
          <Button onClick={handleCopy} className="gap-2 bg-blue-600 hover:bg-blue-700">
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Gekopieerd' : 'Kopieer tekst'}
          </Button>
        </div>
      </div>
      <div className="p-6">
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Pas de tekst aan (vul de [haken] in)
        </label>
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="min-h-[200px] text-lg leading-relaxed font-medium text-slate-700 border-none focus-visible:ring-0 p-0 resize-none"
          placeholder="Begin hier met schrijven..."
        />
      </div>
      <div className="px-6 py-4 bg-blue-50/50 border-t border-blue-100">
        <p className="text-xs text-blue-600 font-medium flex items-center gap-2">
          <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
          Tip: Vervang de tekst tussen de haakjes door jouw specifieke situatie.
        </p>
      </div>
    </div>
  );
};

export default TemplateEditor;