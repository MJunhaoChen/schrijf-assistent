"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Template } from '../types/templates';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Copy, Check, RefreshCw, Eye, PenLine, MessageSquare, Mail, CheckCircle2, Lightbulb, AlertCircle, HelpCircle } from 'lucide-react';
import { toast } from 'sonner';

const TemplateEditor = ({ template }: { template: Template }) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);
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
    setFocusedField(null);
  }, [template, placeholders]);

  const getFieldTip = (field: string) => {
    const f = field.toLowerCase();
    if (f.includes('probleem') || f.includes('issue')) return "Beschrijf niet alleen dat het niet werkt, maar wat de gebruiker merkt (bijv. 'knop reageert niet' ipv 'bug').";
    if (f.includes('actie') || f.includes('stap')) return "Maak het klein. Wat is de allereerste volgende stap? Gebruik een werkwoord.";
    if (f.includes('oorzaak')) return "Houd het feitelijk. Geen aannames, maar wat je zeker weet.";
    if (f.includes('context') || f.includes('waarom')) return "Waarom is dit nu belangrijk? Wat gebeurt er als we dit niet doen?";
    if (f.includes('naam')) return "Gebruik de voornaam voor een persoonlijke touch, of laat leeg voor een algemene groet.";
    return "Wees zo specifiek mogelijk. Vermijd woorden als 'dingen', 'zaken' of 'straks'.";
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
      const greeting = tone === 'formal' ? "Geachte heer/mevrouw,\n\n" : "Hoi [naam],\n\n";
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
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-blue-600">
              <PenLine size={18} />
              <h3 className="text-sm font-bold uppercase tracking-wider">Inhoud invullen</h3>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setValues({})} className="text-slate-400 hover:text-red-500 h-8">
              <RefreshCw size={14} className="mr-2" /> Wis alles
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {placeholders.length > 0 ? (
                placeholders.map((placeholder) => (
                  <div key={placeholder} className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">
                      {placeholder}
                    </label>
                    <Input
                      placeholder={`Vul in...`}
                      value={values[placeholder] || ''}
                      onFocus={() => setFocusedField(placeholder)}
                      onChange={(e) => setValues(prev => ({ ...prev, [placeholder]: e.target.value }))}
                      className={`bg-slate-50 border-slate-200 focus-visible:ring-blue-500 h-11 rounded-xl transition-all ${focusedField === placeholder ? 'border-blue-300 shadow-sm' : ''}`}
                    />
                  </div>
                ))
              ) : (
                <div className="p-4 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-center text-sm text-slate-400">
                  Geen variabele velden in deze template.
                </div>
              )}
            </div>

            <div className="bg-blue-50/50 rounded-2xl border border-blue-100 p-5 self-start">
              <div className="flex items-center gap-2 text-blue-700 mb-3">
                <Lightbulb size={16} />
                <h4 className="text-xs font-bold uppercase tracking-wider">Inhouds-Coach</h4>
              </div>
              
              {focusedField ? (
                <div className="space-y-3 animate-in fade-in slide-in-from-right-2 duration-300">
                  <p className="text-sm font-bold text-slate-700">Tip voor [{focusedField}]:</p>
                  <p className="text-xs text-slate-600 leading-relaxed bg-white p-3 rounded-xl border border-blue-100 shadow-sm">
                    {getFieldTip(focusedField)}
                  </p>
                  <div className="pt-2">
                    <p className="text-[10px] font-bold text-blue-400 uppercase mb-2">Checkvraag:</p>
                    <p className="text-xs italic text-slate-500">"Zou een buitenstaander precies begrijpen wat je hier bedoelt?"</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 text-slate-500">
                  <p className="text-xs leading-relaxed">
                    Klik op een veld links voor specifieke tips om je tekst sterker te maken.
                  </p>
                  <div className="space-y-2">
                    <div className="flex gap-2 items-start">
                      <AlertCircle size={14} className="text-blue-400 mt-0.5 shrink-0" />
                      <p className="text-[11px]">Vermijd vage woorden als "dingen", "straks" of "even".</p>
                    </div>
                    <div className="flex gap-2 items-start">
                      <HelpCircle size={14} className="text-blue-400 mt-0.5 shrink-0" />
                      <p className="text-[11px]">Vraag jezelf: wat moet de ander nu *doen*?</p>
                    </div>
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
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                {finalContent.length} tekens
              </span>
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