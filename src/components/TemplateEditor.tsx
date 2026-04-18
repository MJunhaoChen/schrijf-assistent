import React, { useState, useEffect, useMemo } from 'react';
import { Template } from '../types/templates';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Copy, Check, RefreshCw, Eye, PenLine } from 'lucide-react';
import { toast } from 'sonner';

const TemplateEditor = ({ template }: { template: Template }) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  // Extraheer alle placeholders tussen [ ]
  const placeholders = useMemo(() => {
    const matches = template.content.match(/\[(.*?)\]/g) || [];
    return Array.from(new Set(matches.map(m => m.slice(1, -1))));
  }, [template]);

  // Reset waarden als de template verandert
  useEffect(() => {
    const initialValues: Record<string, string> = {};
    placeholders.forEach(p => {
      initialValues[p] = '';
    });
    setValues(initialValues);
    setCopied(false);
  }, [template, placeholders]);

  // Genereer de uiteindelijke tekst
  const finalContent = useMemo(() => {
    let text = template.content;
    Object.entries(values).forEach(([key, value]) => {
      const displayValue = value.trim() || `[${key}]`;
      // We vervangen de placeholder inclusief de haakjes
      text = text.split(`[${key}]`).join(value.trim() || `[${key}]`);
    });
    return text;
  }, [template.content, values]);

  const handleCopy = () => {
    // Bij kopiëren willen we de tekst ZONDER de overgebleven haakjes als ze niet zijn ingevuld
    let copyText = template.content;
    Object.entries(values).forEach(([key, value]) => {
      copyText = copyText.split(`[${key}]`).join(value.trim() || "");
    });
    
    navigator.clipboard.writeText(copyText.trim());
    setCopied(true);
    toast.success("Tekst gekopieerd zonder haakjes!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{template.title}</h2>
            <p className="text-sm text-slate-500">{template.description}</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setValues({})} className="gap-2">
            <RefreshCw size={14} /> Wis velden
          </Button>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-2 mb-4 text-blue-600">
            <PenLine size={18} />
            <h3 className="text-sm font-bold uppercase tracking-wider">Vul de details in</h3>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {placeholders.length > 0 ? (
              placeholders.map((placeholder) => (
                <div key={placeholder} className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-500 ml-1">
                    {placeholder.charAt(0).toUpperCase() + placeholder.slice(1)}
                  </label>
                  <Input
                    placeholder={`Bijv: ${placeholder}...`}
                    value={values[placeholder] || ''}
                    onChange={(e) => setValues(prev => ({ ...prev, [placeholder]: e.target.value }))}
                    className="bg-slate-50 border-slate-200 focus-visible:ring-blue-500 h-11"
                  />
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-400 italic">Deze template heeft geen variabele velden.</p>
            )}
          </div>
        </div>
      </div>

      {/* Preview & Copy Section */}
      <div className="bg-slate-900 rounded-2xl shadow-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-2 text-slate-400">
            <Eye size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">Resultaat Preview</span>
          </div>
          <Button 
            onClick={handleCopy} 
            className="gap-2 bg-blue-600 hover:bg-blue-700 text-white border-none h-9 px-4"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Gekopieerd!' : 'Kopieer tekst'}
          </Button>
        </div>
        <div className="p-8">
          <pre className="text-lg leading-relaxed font-medium text-slate-200 whitespace-pre-wrap font-sans">
            {finalContent}
          </pre>
        </div>
        <div className="px-6 py-3 bg-slate-800/50 text-[10px] text-slate-500 text-center uppercase tracking-widest">
          De tekst wordt gekopieerd zonder de resterende haakjes
        </div>
      </div>
    </div>
  );
};

export default TemplateEditor;