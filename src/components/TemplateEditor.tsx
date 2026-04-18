"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Template } from '../types/templates';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Copy, Check, RefreshCw, Eye, PenLine, CheckCircle2, MessageSquare, Mail } from 'lucide-react';
import { toast } from 'sonner';

const TemplateEditor = ({ template }: { template: Template }) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [format, setFormat] = useState<'chat' | 'email'>('chat');

  const placeholders = useMemo(() => {
    const matches = template.content.match(/\[(.*?)\]/g) || [];
    return Array.from(new Set(matches.map(m => m.slice(1, -1))));
  }, [template]);

  useEffect(() => {
    const initialValues: Record<string, string> = {};
    placeholders.forEach(p => {
      initialValues[p] = '';
    });
    setValues(initialValues);
    setCopied(false);
  }, [template, placeholders]);

  const finalContent = useMemo(() => {
    let text = template.content;
    Object.entries(values).forEach(([key, value]) => {
      text = text.split(`[${key}]`).join(value.trim() || `[${key}]`);
    });

    if (format === 'email') {
      const subject = `Onderwerp: ${template.title}\n\n`;
      const greeting = "Beste collega,\n\n";
      const closing = "\n\nMet vriendelijke groet,\n[Jouw Naam]";
      return subject + greeting + text + closing;
    }

    return text;
  }, [template.content, values, format, template.title]);

  const handleCopy = () => {
    let copyText = finalContent;
    // Verwijder resterende placeholders die niet zijn ingevuld
    placeholders.forEach(p => {
      copyText = copyText.split(`[${p}]`).join("");
    });
    
    navigator.clipboard.writeText(copyText.trim());
    setCopied(true);
    toast.success(`${format === 'email' ? 'E-mail' : 'Chat'} gekopieerd!`);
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
          <div className="flex gap-2">
            <div className="bg-slate-100 p-1 rounded-lg flex gap-1">
              <Button 
                variant={format === 'chat' ? 'white' : 'ghost'} 
                size="sm" 
                onClick={() => setFormat('chat')}
                className={`h-8 px-3 gap-2 ${format === 'chat' ? 'shadow-sm' : 'text-slate-500'}`}
              >
                <MessageSquare size={14} /> Chat
              </Button>
              <Button 
                variant={format === 'email' ? 'white' : 'ghost'} 
                size="sm" 
                onClick={() => setFormat('email')}
                className={`h-8 px-3 gap-2 ${format === 'email' ? 'shadow-sm' : 'text-slate-500'}`}
              >
                <Mail size={14} /> E-mail
              </Button>
            </div>
            <Button variant="outline" size="sm" onClick={() => setValues({})} className="h-10 w-10 p-0">
              <RefreshCw size={14} />
            </Button>
          </div>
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

      <div className="bg-slate-900 rounded-2xl shadow-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-slate-400">
              <Eye size={16} />
              <span className="text-xs font-bold uppercase tracking-widest">Preview ({format})</span>
            </div>
            <div className="h-4 w-[1px] bg-slate-700" />
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
              {finalContent.length} tekens
            </span>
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
        
        <div className="px-6 py-4 bg-slate-800/30 border-t border-slate-800">
          <div className="flex flex-wrap gap-4 justify-center">
            <CheckItem label="Doel helder?" />
            <CheckItem label="Concreet?" />
            <CheckItem label="Actieve taal?" />
            <CheckItem label="Kort genoeg?" />
          </div>
        </div>
      </div>
    </div>
  );
};

const CheckItem = ({ label }: { label: string }) => (
  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
    <CheckCircle2 size={12} className="text-slate-600" />
    {label}
  </div>
);

export default TemplateEditor;