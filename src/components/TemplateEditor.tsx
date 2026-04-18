"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Template } from '../types/templates';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Copy, Check, RefreshCw, Eye, PenLine, CheckCircle2, MessageSquare, Mail, Zap, Info, Clock, AlignLeft } from 'lucide-react';
import { toast } from 'sonner';

const TemplateEditor = ({ template }: { template: Template }) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [format, setFormat] = useState<'chat' | 'email'>('chat');
  const [tone, setTone] = useState<'informal' | 'formal'>('informal');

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

    if (tone === 'formal') {
      text = text.replace(/je/g, 'u').replace(/jou/g, 'uw').replace(/Hoi/g, 'Beste');
    }

    if (format === 'email') {
      const subject = `Onderwerp: ${template.title}\n\n`;
      const greeting = tone === 'formal' ? "Geachte heer/mevrouw,\n\n" : "Hoi [naam],\n\n";
      const closing = tone === 'formal' ? "\n\nMet vriendelijke groet,\n[Jouw Naam]" : "\n\nGroetjes,\n[Jouw Naam]";
      return subject + greeting + text + closing;
    }

    return text;
  }, [template.content, values, format, tone, template.title]);

  // Statistieken
  const wordCount = finalContent.trim().split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200); // Gemiddeld 200 wpm

  // Feedback logica
  const passiveWords = ['wordt', 'worden', 'zullen', 'zouden', 'kunnen', 'geprobeerd'];
  const hasPassiveVoice = passiveWords.some(word => finalContent.toLowerCase().includes(word));
  const isTooLongForChat = format === 'chat' && wordCount > 60;

  const handleCopy = () => {
    let copyText = finalContent;
    placeholders.forEach(p => {
      copyText = copyText.split(`[${p}]`).join("");
    });
    
    const cleanText = copyText.trim();
    navigator.clipboard.writeText(cleanText);
    setCopied(true);
    
    const history = JSON.parse(localStorage.getItem('schrijf-assistent-history') || '[]');
    const newEntry = { 
      id: Date.now(), 
      text: cleanText.substring(0, 60) + (cleanText.length > 60 ? '...' : ''), 
      fullText: cleanText,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };
    localStorage.setItem('schrijf-assistent-history', JSON.stringify([newEntry, ...history].slice(0, 5)));
    
    toast.success("Tekst gekopieerd!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-wrap gap-4 justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{template.title}</h2>
            <p className="text-sm text-slate-500">{template.description}</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <div className="bg-slate-100 p-1 rounded-xl flex gap-1">
              <Button 
                variant={format === 'chat' ? 'white' : 'ghost'} 
                size="sm" 
                onClick={() => setFormat('chat')}
                className={`h-9 px-4 gap-2 rounded-lg ${format === 'chat' ? 'shadow-sm' : 'text-slate-500'}`}
              >
                <MessageSquare size={14} /> Chat
              </Button>
              <Button 
                variant={format === 'email' ? 'white' : 'ghost'} 
                size="sm" 
                onClick={() => setFormat('email')}
                className={`h-9 px-4 gap-2 rounded-lg ${format === 'email' ? 'shadow-sm' : 'text-slate-500'}`}
              >
                <Mail size={14} /> E-mail
              </Button>
            </div>

            <div className="bg-slate-100 p-1 rounded-xl flex gap-1">
              <Button 
                variant={tone === 'informal' ? 'white' : 'ghost'} 
                size="sm" 
                onClick={() => setTone('informal')}
                className={`h-9 px-4 rounded-lg ${tone === 'informal' ? 'shadow-sm' : 'text-slate-500'}`}
              >
                Informeel
              </Button>
              <Button 
                variant={tone === 'formal' ? 'white' : 'ghost'} 
                size="sm" 
                onClick={() => setTone('formal')}
                className={`h-9 px-4 rounded-lg ${tone === 'formal' ? 'shadow-sm' : 'text-slate-500'}`}
              >
                Formeel
              </Button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-blue-600">
              <PenLine size={18} />
              <h3 className="text-sm font-bold uppercase tracking-wider">Details</h3>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setValues({})} className="text-slate-400 hover:text-red-500 h-8">
              <RefreshCw size={14} className="mr-2" /> Wis alles
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {placeholders.length > 0 ? (
              placeholders.map((placeholder) => (
                <div key={placeholder} className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">
                    {placeholder}
                  </label>
                  <Input
                    placeholder={`Vul in...`}
                    value={values[placeholder] || ''}
                    onChange={(e) => setValues(prev => ({ ...prev, [placeholder]: e.target.value }))}
                    className="bg-slate-50 border-slate-200 focus-visible:ring-blue-500 h-11 rounded-xl"
                  />
                </div>
              ))
            ) : (
              <div className="col-span-2 p-4 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-center text-sm text-slate-400">
                Geen variabele velden in deze template.
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
        <div className="relative bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-800">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-slate-400">
                <Eye size={16} />
                <span className="text-xs font-bold uppercase tracking-widest">Preview</span>
              </div>
              <div className="flex gap-3">
                <Metric icon={AlignLeft} value={`${wordCount} woorden`} />
                <Metric icon={Clock} value={`${readingTime} sec leestijd`} />
              </div>
            </div>
            <Button 
              onClick={handleCopy} 
              className="gap-2 bg-blue-600 hover:bg-blue-700 text-white border-none h-10 px-6 rounded-xl shadow-lg shadow-blue-900/20"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? 'Gekopieerd!' : 'Kopieer tekst'}
            </Button>
          </div>
          <div className="p-10">
            <pre className="text-xl leading-relaxed font-medium text-slate-200 whitespace-pre-wrap font-sans">
              {finalContent}
            </pre>
          </div>
          
          <div className="px-8 py-4 bg-slate-800/30 border-t border-slate-800 flex justify-between items-center">
            <div className="flex gap-6">
              <CheckItem label="Doel helder?" />
              <CheckItem label="Concreet?" />
              <CheckItem label="Actief?" />
            </div>
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
              {finalContent.length} tekens
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {hasPassiveVoice && (
          <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex gap-3 items-start">
            <Zap size={18} className="text-amber-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-bold text-amber-900">Schrijf actiever</p>
              <p className="text-xs text-amber-700 leading-relaxed">
                Je gebruikt passieve woorden. Vervang <span className="italic">"Er wordt gekeken naar..."</span> door <span className="font-bold">"Ik kijk naar..."</span>.
              </p>
            </div>
          </div>
        )}
        {isTooLongForChat && (
          <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex gap-3 items-start">
            <Info size={18} className="text-blue-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-bold text-blue-900">Iets te lang voor chat?</p>
              <p className="text-xs text-blue-700 leading-relaxed">
                Dit bericht is {wordCount} woorden. Voor een chatbericht is onder de 60 woorden vaak krachtiger.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Metric = ({ icon: Icon, value }: { icon: any, value: string }) => (
  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-wider bg-slate-800/50 px-2 py-1 rounded-md">
    <Icon size={12} />
    {value}
  </div>
);

const CheckItem = ({ label }: { label: string }) => (
  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
    <CheckCircle2 size={12} className="text-slate-600" />
    {label}
  </div>
);

export default TemplateEditor;