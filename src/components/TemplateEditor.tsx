"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Template } from '../types/templates';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Copy, Check, RefreshCw, Eye, PenLine, CheckCircle2, MessageSquare, Mail, Zap, Info, Clock, AlignLeft, Hash, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const TemplateEditor = ({ template }: { template: Template }) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [format, setFormat] = useState<'chat' | 'email' | 'slack'>('chat');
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
      const replacement = value.trim() || `[${key}]`;
      // In Slack mode, we make the filled-in values bold
      const formattedReplacement = format === 'slack' && value.trim() ? `*${replacement}*` : replacement;
      text = text.split(`[${key}]`).join(formattedReplacement);
    });

    if (tone === 'formal') {
      text = text.replace(/\bje\b/g, 'u').replace(/\bjouw\b/g, 'uw').replace(/Hoi/g, 'Beste');
    }

    if (format === 'email') {
      const subject = `Onderwerp: ${template.title}\n\n`;
      const greeting = tone === 'formal' ? "Geachte heer/mevrouw,\n\n" : "Hoi [naam],\n\n";
      const closing = tone === 'formal' ? "\n\nMet vriendelijke groet,\n[Jouw Naam]" : "\n\nGroetjes,\n[Jouw Naam]";
      return subject + greeting + text + closing;
    }

    if (format === 'slack') {
      return `*${template.title}*\n\n${text}`;
    }

    return text;
  }, [template.content, values, format, tone, template.title]);

  // Statistieken & Analyse
  const wordCount = finalContent.trim().split(/\s+/).length;
  const sentences = finalContent.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const avgSentenceLength = sentences.length > 0 ? wordCount / sentences.length : 0;
  
  // Leesbaarheidsscore (simpele versie van Flesch-Kincaid / B1 check)
  const readabilityScore = useMemo(() => {
    if (wordCount < 5) return 100;
    let score = 100 - (avgSentenceLength * 2);
    const difficultWords = finalContent.match(/\b\w{10,}\b/g) || [];
    score -= (difficultWords.length / wordCount) * 100;
    return Math.max(0, Math.min(100, Math.round(score)));
  }, [finalContent, wordCount, avgSentenceLength]);

  const getReadabilityLabel = (score: number) => {
    if (score > 80) return { label: 'Zeer Eenvoudig (A1/A2)', color: 'text-green-500' };
    if (score > 60) return { label: 'Duidelijk (B1)', color: 'text-blue-500' };
    if (score > 40) return { label: 'Gemiddeld (B2)', color: 'text-amber-500' };
    return { label: 'Complex (C1)', color: 'text-red-500' };
  };

  const readability = getReadabilityLabel(readabilityScore);

  // Feedback logica
  const passiveWords = ['wordt', 'worden', 'zullen', 'zouden', 'kunnen', 'geprobeerd'];
  const hasPassiveVoice = passiveWords.some(word => finalContent.toLowerCase().includes(word));
  const hasLongSentences = sentences.some(s => s.trim().split(/\s+/).length > 20);

  const handleCopy = () => {
    let copyText = finalContent;
    // Verwijder eventuele overgebleven placeholders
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
                className={`h-9 px-3 gap-2 rounded-lg ${format === 'chat' ? 'shadow-sm' : 'text-slate-500'}`}
              >
                <MessageSquare size={14} /> Chat
              </Button>
              <Button 
                variant={format === 'slack' ? 'white' : 'ghost'} 
                size="sm" 
                onClick={() => setFormat('slack')}
                className={`h-9 px-3 gap-2 rounded-lg ${format === 'slack' ? 'shadow-sm' : 'text-slate-500'}`}
              >
                <Hash size={14} /> Slack
              </Button>
              <Button 
                variant={format === 'email' ? 'white' : 'ghost'} 
                size="sm" 
                onClick={() => setFormat('email')}
                className={`h-9 px-3 gap-2 rounded-lg ${format === 'email' ? 'shadow-sm' : 'text-slate-500'}`}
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
                <Metric icon={Sparkles} value={`${readabilityScore}% leesbaar`} className={readability.color} />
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
              <CheckItem label={readability.label} active={readabilityScore > 60} />
              <CheckItem label="Korte zinnen" active={!hasLongSentences} />
              <CheckItem label="Actief" active={!hasPassiveVoice} />
            </div>
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
              {format.toUpperCase()} MODE
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(hasPassiveVoice || hasLongSentences) && (
          <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex gap-3 items-start">
            <Zap size={18} className="text-amber-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-bold text-amber-900">Schrijf-Coach Advies</p>
              <ul className="text-xs text-amber-700 leading-relaxed list-disc ml-4 mt-1">
                {hasPassiveVoice && <li>Vervang passieve woorden (wordt, kunnen) door actieve werkwoorden.</li>}
                {hasLongSentences && <li>Sommige zinnen zijn erg lang. Knip ze op voor betere leesbaarheid.</li>}
              </ul>
            </div>
          </div>
        )}
        <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex gap-3 items-start">
          <Info size={18} className="text-blue-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-bold text-blue-900">Leesbaarheid: {readability.label}</p>
            <p className="text-xs text-blue-700 leading-relaxed">
              {readabilityScore > 60 
                ? "Je tekst is goed te begrijpen voor een breed publiek. Lekker bezig!" 
                : "Probeer kortere woorden en zinnen te gebruiken om je boodschap duidelijker te maken."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Metric = ({ icon: Icon, value, className }: { icon: any, value: string, className?: string }) => (
  <div className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-slate-800/50 px-2 py-1 rounded-md ${className || 'text-slate-500'}`}>
    <Icon size={12} />
    {value}
  </div>
);

const CheckItem = ({ label, active }: { label: string, active: boolean }) => (
  <div className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors ${active ? 'text-blue-400' : 'text-slate-600'}`}>
    <CheckCircle2 size={12} className={active ? 'text-blue-500' : 'text-slate-700'} />
    {label}
  </div>
);

export default TemplateEditor;