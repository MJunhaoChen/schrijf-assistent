"use client";

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Template } from '../types/templates';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Copy, Check, RefreshCw, Eye, PenLine, MessageSquare, Mail, CheckCircle2, Lightbulb, Target, Users, Zap, AlertTriangle, ThumbsUp, Info, Share2, Download, Printer } from 'lucide-react';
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

const TemplateEditor = ({ template, settings }: { template: Template; settings: Record<string, string> }) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const userName = settings.name || '';
  const defaultGreeting = settings.defaultGreeting || '';
  const defaultClosing = settings.defaultClosing || '';
  const [goal, setGoal] = useState('');
  const [audience, setAudience] = useState('');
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

  // --- COACH LOGICA ---
  const coachFeedback = useMemo(() => {
    const flags: { message: string; type: 'suggestion' | 'success' }[] = [];
    const allText = Object.values(values).join(' ').toLowerCase();
    const totalWords = allText.split(/\s+/).filter(w => w.length > 0).length;
    
    // 1. Te vage probleemomschrijving
    const probleemVal = (values['probleem'] || values['Wat er misgaat, concreet'] || '').toLowerCase();
    const vagueProblemKeywords = ['werkt niet', 'doet het niet', 'gaat fout', 'stuk'];
    if (probleemVal.length > 0) {
      const isTooShort = probleemVal.split(/\s+/).length <= 5;
      const hasVagueKeywords = vagueProblemKeywords.some(k => probleemVal.includes(k));
      if (isTooShort || hasVagueKeywords) {
        flags.push({ message: "Kun je specifieker zijn over het probleem? Wat gebeurt er precies (foutmelding, gedrag)?", type: 'suggestion' });
      }
    }

    // 2. Geen concrete vraag
    const hasQuestionMark = allText.includes('?');
    const questionWords = ['kan je', 'kun je', 'wat', 'waarom', 'hoe', 'zou je'];
    const hasQuestionWords = questionWords.some(w => allText.includes(w));
    if (totalWords > 5 && !hasQuestionMark && !hasQuestionWords) {
      flags.push({ message: "Er staat nog geen duidelijke vraag. Wat wil je precies weten van de ander?", type: 'suggestion' });
    }

    // 3. "Geen idee" / lege gedachte
    const noIdeaKeywords = ['geen idee', 'weet ik niet', 'idk'];
    if (noIdeaKeywords.some(k => allText.includes(k))) {
      flags.push({ message: "Probeer een mogelijke oorzaak te noemen, ook als je twijfelt. Dat helpt de ander enorm.", type: 'suggestion' });
    }

    // 4. Te korte input
    if (totalWords > 0 && totalWords < 8) {
      flags.push({ message: "Dit is nog vrij kort. Mist er context of uitleg voor de lezer?", type: 'suggestion' });
    }

    // 5. Geen context aanwezig
    const contextKeywords = ['login', 'api', 'frontend', 'backend', 'database', 'testomgeving', 'productie', 'endpoint', 'scherm', 'pagina', 'jira'];
    if (totalWords > 10 && !contextKeywords.some(k => allText.includes(k))) {
      flags.push({ message: "In welke situatie gebeurt dit? Noem bijv. de omgeving of de specifieke pagina.", type: 'suggestion' });
    }

    // 6. Opties te vaag
    const optieVal = (values['optie A'] || values['optie B'] || values['opties'] || '').toLowerCase();
    const vagueActionKeywords = ['opnieuw proberen', 'kijken', 'fixen'];
    if (vagueActionKeywords.some(k => optieVal.includes(k))) {
      flags.push({ message: "Maak je opties concreter. Wat ga je precies doen bij deze opties?", type: 'suggestion' });
    }

    // 7. Herhaling zonder info
    const fieldKeys = Object.keys(values);
    if (fieldKeys.length >= 2) {
      const val1 = values[fieldKeys[0]]?.trim().toLowerCase();
      const val2 = values[fieldKeys[1]]?.trim().toLowerCase();
      if (val1 && val2 && val1 === val2 && val1.length > 3) {
        flags.push({ message: "Je herhaalt hetzelfde in verschillende velden. Kun je één veld specifieker maken?", type: 'suggestion' });
      }
    }

    // 8. Geen actie / volgende stap
    const actionVerbs = ['proberen', 'checken', 'testen', 'aanpassen', 'onderzoeken', 'sturen', 'vragen', 'uitzoeken'];
    if (totalWords > 10 && !actionVerbs.some(v => allText.includes(v))) {
      flags.push({ message: "Wat is de volgende stap? Of wat verwacht je dat de ander nu doet?", type: 'suggestion' });
    }

    // Positieve feedback
    if (flags.length === 0 && totalWords > 15 && hasQuestionMark) {
      return [{ message: "Duidelijke vraag en context! Dit is een sterke tekst. 👍", type: 'success' }];
    }

    return flags.slice(0, 2); // Max 2 meldingen tegelijk
  }, [values, template.content]);

  const foundVagueWords = useMemo(() => {
    const allText = Object.values(values).join(' ').toLowerCase();
    return Object.keys(VAGUE_WORDS_MAP).filter(word => allText.includes(word));
  }, [values]);

  const finalContent = useMemo(() => {
    let text = template.content;
    Object.entries(values).forEach(([key, value]) => {
      text = text.split(`[${key}]`).join(value.trim() || `[${key}]`);
    });

    // Replace {{name}} with userName
    text = text.replace(/\{\{name\}\}/g, userName || '[naam]');

    if (tone === 'formal') {
      text = text.replace(/\bje\b/g, 'u').replace(/\bjouw\b/g, 'uw').replace(/Hoi/g, 'Beste');
    }

    if (format === 'email') {
      const subject = `Onderwerp: ${template.title}\n\n`;
      const greeting = defaultGreeting
        ? `${defaultGreeting} ${values['naam'] || '[naam]'},\n\n`
        : tone === 'formal'
          ? "Geachte heer/mevrouw,\n\n"
          : `Hoi ${values['naam'] || '[naam]'},\n\n`;
      const senderName = userName || values['naam'] || '[naam]';
      const closingPhrase = defaultClosing || (tone === 'formal' ? 'Met vriendelijke groet' : 'Groetjes');
      const closing = `\n\n${closingPhrase},\n${senderName}`;
      return subject + greeting + text + closing;
    }

    return text;
  }, [template.content, values, format, tone, template.title, settings]);

  const getExportText = useCallback((content: string) => {
    let text = content;
    text = text.replace(/^Onderwerp: .*?\n\n/, '');
    placeholders.forEach(p => {
      text = text.split(`[${p}]`).join('');
    });
    return text.trim();
  }, [placeholders]);

  const handleCopy = useCallback(() => {
    const cleanText = getExportText(finalContent);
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
  }, [finalContent, getExportText]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        handleCopy();
      }
    };

    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [handleCopy]);

  const handleEmail = () => {
    const cleanText = getExportText(finalContent);
    const subject = encodeURIComponent(template.title);
    const body = encodeURIComponent(cleanText);
    window.open(`mailto:?subject=${subject}&body=${body}`);
    toast.success("Email client geopend!");
  };

  const handleDownload = () => {
    const cleanText = getExportText(finalContent);
    const blob = new Blob([cleanText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${template.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Bestand gedownload!");
  };

  const handlePrint = () => {
    const cleanText = getExportText(finalContent);
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title></title>
            <style>
              @page { margin: 12mm; }
              body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; color: #111827; }
              h1 { color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; margin-bottom: 1rem; }
              pre { white-space: pre-wrap; font-size: 16px; }
              * { box-sizing: border-box; }
            </style>
          </head>
          <body>
            <h1>${template.title}</h1>
            <pre>${cleanText}</pre>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
    toast.success("Afdrukvenster geopend!");
  };

  const strengthScore = useMemo(() => {
    let score = 0;
    if (goal.length > 5) score += 15;
    if (audience.length > 3) score += 15;
    const filledFields = Object.values(values).filter(v => v.length > 2).length;
    score += (filledFields / placeholders.length) * 70;
    score -= foundVagueWords.length * 10;
    if (coachFeedback.some(f => f.type === 'suggestion')) score -= 10;
    return Math.max(0, Math.min(100, Math.round(score)));
  }, [goal, audience, values, placeholders.length, foundVagueWords, coachFeedback]);

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 text-slate-900 dark:text-white shadow-xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-6">
          <Zap className="text-amber-400" size={20} />
          <h3 className="text-sm font-bold uppercase tracking-widest">De Scherpsteller</h3>
          <span className="ml-auto text-[10px] font-bold text-slate-500 dark:text-slate-500 uppercase">Stap 1: De Kern</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-1">
              <Target size={14} />
              <label className="text-[10px] font-bold uppercase">Wat is je doel?</label>
            </div>
            <Input 
              placeholder="Bijv: Goedkeuring krijgen voor..." 
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-600 focus-visible:ring-amber-500 h-10 rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-1">
              <Users size={14} />
              <label className="text-[10px] font-bold uppercase">Wie is de lezer?</label>
            </div>
            <Input 
              placeholder="Bijv: Mijn manager / De developer..." 
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-600 focus-visible:ring-amber-500 h-10 rounded-xl"
            />
          </div>
        </div>
      </div>

      <div className="bg-card rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden dark:bg-slate-900 dark:border-slate-800">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/80 flex flex-wrap gap-4 justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">{template.title}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{template.description}</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex gap-1">
              <Button variant={format === 'chat' ? 'white' : 'ghost'} size="sm" onClick={() => setFormat('chat')} className={`h-9 px-3 gap-2 rounded-lg ${format === 'chat' ? 'shadow-sm' : 'text-slate-500 dark:text-slate-300'}`}>
                <MessageSquare size={14} /> Chat
              </Button>
              <Button variant={format === 'email' ? 'white' : 'ghost'} size="sm" onClick={() => setFormat('email')} className={`h-9 px-3 gap-2 rounded-lg ${format === 'email' ? 'shadow-sm' : 'text-slate-500 dark:text-slate-300'}`}>
                <Mail size={14} /> E-mail
              </Button>
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex gap-1">
              <Button variant={tone === 'informal' ? 'white' : 'ghost'} size="sm" onClick={() => setTone('informal')} className={`h-9 px-3 gap-2 rounded-lg ${tone === 'informal' ? 'shadow-sm' : 'text-slate-500'}`}>
                <MessageSquare size={14} /> Informeel
              </Button>
              <Button variant={tone === 'formal' ? 'white' : 'ghost'} size="sm" onClick={() => setTone('formal')} className={`h-9 px-3 gap-2 rounded-lg ${tone === 'formal' ? 'shadow-sm' : 'text-slate-500'}`}>
                <Mail size={14} /> Formeel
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
                    className={`bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus-visible:ring-blue-500 h-11 rounded-xl transition-all ${focusedField === placeholder ? 'border-blue-300 shadow-sm' : ''}`}
                  />
                </div>
              ))}
            </div>

            <div className="space-y-4">
              {/* Slimme Coach Sectie */}
              <div className="bg-blue-50/50 rounded-2xl border border-blue-100 p-5 dark:bg-blue-950/40 dark:border-blue-800">
                <div className="flex items-center gap-2 text-blue-700 mb-4 dark:text-blue-300">
                  <Lightbulb size={16} />
                  <h4 className="text-xs font-bold uppercase tracking-wider">Slimme Coach</h4>
                </div>
                
                <div className="space-y-3">
                  {coachFeedback.length > 0 ? (
                    coachFeedback.map((f, i) => (
                      <div 
                        key={i} 
                        className={`flex gap-3 p-3 rounded-xl border animate-in slide-in-from-right-2 duration-300 ${
                          f.type === 'success' 
                            ? 'bg-green-50 border-green-100 text-green-800 dark:bg-green-950 dark:border-green-800 dark:text-green-300' 
                            : 'bg-white border-blue-100 text-slate-600 shadow-sm dark:bg-slate-800 dark:border-blue-900 dark:text-slate-200'
                        }`}
                      >
                        {f.type === 'success' ? <ThumbsUp size={16} className="shrink-0 mt-0.5" /> : <Info size={16} className="text-blue-400 shrink-0 mt-0.5" />}
                        <p className="text-xs leading-relaxed">{f.message}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-400 italic">Begin met typen voor feedback...</p>
                  )}
                </div>
              </div>

              {foundVagueWords.length > 0 && (
                <div className="bg-amber-50 rounded-2xl border border-amber-100 p-5 animate-in zoom-in duration-300 dark:bg-amber-950/20 dark:border-amber-800">
                  <div className="flex items-center gap-2 text-amber-700 mb-3 dark:text-amber-300">
                    <AlertTriangle size={16} />
                    <h4 className="text-xs font-bold uppercase tracking-wider">Vage Woorden Alert</h4>
                  </div>
                  <div className="space-y-3">
                    {foundVagueWords.map(word => (
                      <div key={word} className="flex items-center justify-between bg-white/50 dark:bg-white/10 p-2 rounded-lg border border-amber-100 dark:border-amber-800">
                        <span className="text-[10px] font-bold text-amber-900 uppercase dark:text-amber-200">{word}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] text-slate-400 uppercase">Liever:</span>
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
        <div className="relative bg-slate-50 dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50 backdrop-blur-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <Eye size={16} />
                <span className="text-xs font-bold uppercase tracking-widest">Preview ({format})</span>
              </div>
              <div className="h-4 w-[1px] bg-slate-300 dark:bg-slate-700" />
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-500 uppercase tracking-wider">{finalContent.length} tekens</span>
            </div>
            <div className="flex gap-3">
              <div className="flex items-center gap-2">
                <Button onClick={handleCopy} className="gap-2 bg-blue-600 hover:bg-blue-700 text-white border-none h-10 px-6 rounded-xl shadow-lg shadow-blue-900/20" title="Ctrl+Enter">
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                  {copied ? 'Gekopieerd!' : 'Kopieer tekst'}
                </Button>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 hidden sm:inline">Ctrl+Enter om te kopiëren</span>
              </div>
              <Button onClick={handleEmail} variant="outline" size="sm" className="gap-2 h-10 px-4 rounded-xl">
                <Mail size={16} />
                Email
              </Button>
              <Button onClick={handleDownload} variant="outline" size="sm" className="gap-2 h-10 px-4 rounded-xl">
                <Download size={16} />
                Download
              </Button>
              <Button onClick={handlePrint} variant="outline" size="sm" className="gap-2 h-10 px-4 rounded-xl">
                <Printer size={16} />
                Print
              </Button>
            </div>
          </div>
          <div className="p-10 bg-card dark:bg-slate-950 rounded-b-2xl">
            <pre className="text-xl leading-relaxed font-medium text-slate-900 dark:text-slate-200 whitespace-pre-wrap font-sans">{finalContent}</pre>
          </div>
          <div className="px-8 py-4 bg-slate-100 dark:bg-slate-800/30 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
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
  <div className="group/item relative flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 cursor-help">
    <CheckCircle2 size={12} className="text-slate-700 dark:text-slate-600" />
    {label}
    <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 dark:bg-slate-800 text-white text-[9px] rounded-lg opacity-0 group-hover/item:opacity-100 transition-opacity pointer-events-none border border-slate-700 dark:border-slate-700 shadow-xl z-30 normal-case font-medium">
      {tip}
    </div>
  </div>
);

export default TemplateEditor;