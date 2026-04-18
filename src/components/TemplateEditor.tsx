"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Template } from '../types/templates';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Copy, Check, RefreshCw, Eye, PenLine, MessageSquare, Mail, CheckCircle2, Lightbulb, Target, Users, Zap, AlertTriangle, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const VAGUE_WORDS_MAP: Record<string, string> = {
  'dingen': 'feiten / acties',
  'zaken': 'onderwerpen / taken',
  'straks': 'een exact tijdstip',
  'misschien': 'waarschijnlijk / ik verwacht',
  'even': 'kort / 5 minuten',
  'zo snel mogelijk': 'vóór [tijdstip]',
  'wat': 'specifieke details',
  'iets': 'een concreet resultaat',
  'ergens': 'een specifieke locatie/bestand'
};

const TemplateEditor = ({ template }: { template: Template }) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [goal, setGoal] = useState('');
  const [audience, setAudience] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [format, setFormat] = useState<'chat' | 'email'>('chat');
  const [tone, setTone] = useState<'informal' | 'formal'>('informal');
  const [showExample, setShowExample] = useState(false);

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
    setFocusedField(null);
    setShowExample(false);
  }, [template, placeholders]);

  const foundVagueWords = useMemo(() => {
    const allText = Object.values(values).join(' ').toLowerCase();
    return Object.keys(VAGUE_WORDS_MAP).filter(word => allText.includes(word));
  }, [values]);

  const getFieldTip = (field: string) => {
    const f = field.toLowerCase();
    if (f.includes('probleem') || f.includes('issue')) return "Beschrijf niet alleen dat het niet werkt, maar wat de gebruiker merkt.";
    if (f.includes('actie') || f.includes('stap')) return "Maak het klein. Wat is de allereerste volgende stap?";
    if (f.includes('oorzaak')) return "Houd het feitelijk. Wat weet je zeker?";
    return "Wees zo specifiek mogelijk. Vermijd vage termen.";
  };

  const loadExample = () => {
    if (template.example) {
      setValues(template.example);
      setShowExample(true);
      toast.info("Voorbeeld geladen!");
    } else {
      toast.error("Geen voorbeeld beschikbaar voor deze template.");
    }
  };

  const finalContent = useMemo(() => {
    let text = template.content;
    Object.entries(values).forEach(([key, value]) => {
      text = text.split(`[${key}]`).join(value.trim() || `[${key}]`);
    });

    if (tone === 'formal') {
      text = text.replace(/\bje\b/g, 'u').replace(/\bjouw\b/g, 'uw').replace(/Hoi/g, 'Beste');
    }

    if (format === 'email') {
      const subject = `Onderwerp: ${template.title}\n\n`;
      const greeting = tone === 'formal' ? "Geachte heer/mevrouw,\n\n" : `Hoi ${values['naam'] || '[naam]'},\n\n`;
      const closing = tone === 'formal' ? "\n\nMet vriendelijke groet,\n[Jouw Naam]" : "\n\nGroetjes,\n[Jouw Naam]";
      return subject + greeting + text + closing;
    }

    return text;
  }, [template.content, values, format, tone, template.title]);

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

  const strengthScore = useMemo(() => {
    let score = 0;
    if (goal.length > 5) score += 20;
    if (audience.length > 3) score += 20;
    const filledFields = Object.values(values).filter(v => v.length > 2).length;
    score += (filledFields / placeholders.length) * 60;
    score -= foundVagueWords.length * 15;
    return Math.max(0, Math.min(100, Math.round(score)));
  }, [goal, audience, values, placeholders.length, foundVagueWords]);

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl border border-slate-800">
        <div className="flex items-center gap-2 mb-6">
          <Zap className="text-amber-400" size={20} />
          <h3 className="text-sm font-bold uppercase tracking-widest">De Scherpsteller</h3>
          <span className="ml-auto text-[10px] font-bold text-slate-500 uppercase">Stap 1: De Kern</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-slate-400 mb-1">
              <Target size={14} />
              <label className="text-[10px] font-bold uppercase">Wat is je doel?</label>
            </div>
            <Input 
              placeholder="Bijv: Goedkeuring krijgen voor..." 
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-600 focus-visible:ring-amber-500 h-10 rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-slate-400 mb-1">
              <Users size={14} />
              <label className="text-[10px] font-bold uppercase">Wie is de lezer?</label>
            </div>
            <Input 
              placeholder="Bijv: Mijn manager / De developer..." 
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-600 focus-visible:ring-amber-500 h-10 rounded-xl"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-wrap gap-4 justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{template.title}</h2>
            <p className="text-sm text-slate-500">{template.description}</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={loadExample}
              className="h-9 px-4 gap-2 rounded-xl border-blue-200 text-blue-600 hover:bg-blue-50"
            >
              <Sparkles size={14} /> Bekijk Voorbeeld
            </Button>
            <div className="bg-slate-100 p-1 rounded-xl flex gap-1">
              <Button variant={format === 'chat' ? 'white' : 'ghost'} size="sm" onClick={() => setFormat('chat')} className={`h-9 px-3 gap-2 rounded-lg ${format === 'chat' ? 'shadow-sm' : 'text-slate-500'}`}>
                <MessageSquare size={14} /> Chat
              </Button>
              <Button variant={format === 'email' ? 'white' : 'ghost'} size="sm" onClick={() => setFormat('email')} className={`h-9 px-3 gap-2 rounded-lg ${format === 'email' ? 'shadow-sm' : 'text-slate-500'}`}>
                <Mail size={14} /> E-mail
              </Button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-blue-600">
              <PenLine size={18} />
              <h3 className="text-sm font-bold uppercase tracking-wider">Stap 2: Invullen</h3>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-[9px] font-bold text-slate-400 uppercase">Tekstkracht</span>
                <div className="w-24 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ${strengthScore > 70 ? 'bg-green-500' : strengthScore > 40 ? 'bg-amber-500' : 'bg-red-500'}`}
                    style={{ width: `${strengthScore}%` }}
                  />
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setValues({})} className="text-slate-400 hover:text-red-500 h-8">
                <RefreshCw size={14} />
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {placeholders.map((placeholder) => (
                <div key={placeholder} className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">{placeholder}</label>
                  <Input
                    placeholder={`Vul in...`}
                    value={values[placeholder] || ''}
                    onFocus={() => setFocusedField(placeholder)}
                    onChange={(e) => setValues(prev => ({ ...prev, [placeholder]: e.target.value }))}
                    className={`bg-slate-50 border-slate-200 focus-visible:ring-blue-500 h-11 rounded-xl transition-all ${focusedField === placeholder ? 'border-blue-300 shadow-sm' : ''}`}
                  />
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="bg-blue-50/50 rounded-2xl border border-blue-100 p-5">
                <div className="flex items-center gap-2 text-blue-700 mb-3">
                  <Lightbulb size={16} />
                  <h4 className="text-xs font-bold uppercase tracking-wider">Inhouds-Coach</h4>
                </div>
                {focusedField ? (
                  <div className="space-y-3 animate-in fade-in slide-in-from-right-2 duration-300">
                    <p className="text-xs text-slate-600 leading-relaxed bg-white p-3 rounded-xl border border-blue-100 shadow-sm">
                      {getFieldTip(focusedField)}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">Klik op een veld voor tips.</p>
                )}
              </div>

              {foundVagueWords.length > 0 && (
                <div className="bg-amber-50 rounded-2xl border border-amber-100 p-5 animate-in zoom-in duration-300">
                  <div className="flex items-center gap-2 text-amber-700 mb-3">
                    <AlertTriangle size={16} />
                    <h4 className="text-xs font-bold uppercase tracking-wider">Vage Woorden Alert</h4>
                  </div>
                  <div className="space-y-3">
                    {foundVagueWords.map(word => (
                      <div key={word} className="flex items-center justify-between bg-white/50 p-2 rounded-lg border border-amber-100">
                        <span className="text-[10px] font-bold text-amber-900 uppercase">{word}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] text-slate-400 uppercase">Gebruik liever:</span>
                          <span className="px-2 py-0.5 bg-amber-200 text-amber-900 rounded text-[10px] font-bold">{VAGUE_WORDS_MAP[word]}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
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
                <span className="text-xs font-bold uppercase tracking-widest">Preview ({format})</span>
              </div>
              <div className="h-4 w-[1px] bg-slate-700" />
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{finalContent.length} tekens</span>
            </div>
            <Button onClick={handleCopy} className="gap-2 bg-blue-600 hover:bg-blue-700 text-white border-none h-10 px-6 rounded-xl shadow-lg shadow-blue-900/20">
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? 'Gekopieerd!' : 'Kopieer tekst'}
            </Button>
          </div>
          <div className="p-10">
            <pre className="text-xl leading-relaxed font-medium text-slate-200 whitespace-pre-wrap font-sans">{finalContent}</pre>
          </div>
          <div className="px-8 py-4 bg-slate-800/30 border-t border-slate-800 flex justify-between items-center">
            <div className="flex gap-6">
              <CheckItem label="Doel helder?" tip="Is het voor de lezer direct duidelijk wat je wilt?" />
              <CheckItem label="Concreet?" tip="Heb je vage termen vervangen door feiten?" />
              <CheckItem label="Actief?" tip="Staat er een duidelijke actie of vraag in?" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CheckItem = ({ label, tip }: { label: string, tip: string }) => (
  <div className="group/item relative flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 cursor-help">
    <CheckCircle2 size={12} className="text-slate-600" />
    {label}
    <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-white text-[9px] rounded-lg opacity-0 group-hover/item:opacity-100 transition-opacity pointer-events-none border border-slate-700 shadow-xl z-30 normal-case font-medium">
      {tip}
    </div>
  </div>
);

export default TemplateEditor;