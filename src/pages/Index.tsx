import React, { useState, useMemo, useEffect } from 'react';
import { principles, templates as initialTemplates } from '../data/content';
import PrincipleCard from '../components/PrincipleCard';
import TemplateEditor from '../components/TemplateEditor';
import CreateTemplateModal from '../components/CreateTemplateModal';
import SettingsModal from '../components/SettingsModal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle 
} from "@/components/ui/alert-dialog";
import { PenTool, Layout, MessageSquare, Code, Briefcase, HelpCircle, Search, X, Star, UserCircle, History, Clock, Zap, Trash2, RotateCcw, AlertTriangle } from 'lucide-react';
import { Template } from '../types/templates';
import { toast } from 'sonner';

const Index = () => {
  const [customTemplates, setCustomTemplates] = useState<Template[]>(() => {
    const saved = localStorage.getItem('schrijf-assistent-custom');
    return saved ? JSON.parse(saved) : [];
  });
  
  const allTemplates = useMemo(() => [...initialTemplates, ...customTemplates], [customTemplates]);
  
  const [selectedTemplate, setSelectedTemplate] = useState(allTemplates[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('algemeen');
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('schrijf-assistent-favs');
    return saved ? JSON.parse(saved) : [];
  });
  const [history, setHistory] = useState<any[]>([]);

  // Settings
  const [settings, setSettings] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('schrijf-assistent-settings');
    const parsed = saved ? JSON.parse(saved) : {};
    return {
      name: '',
      defaultGreeting: '',
      defaultClosing: '',
      theme: 'system',
      ...parsed,
    };
  });

  // Dialog states
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('schrijf-assistent-favs', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('schrijf-assistent-custom', JSON.stringify(customTemplates));
  }, [customTemplates]);

  useEffect(() => {
    localStorage.setItem('schrijf-assistent-settings', JSON.stringify(settings));
  }, [settings]);

  const loadHistory = () => {
    const saved = localStorage.getItem('schrijf-assistent-history');
    if (saved) setHistory(JSON.parse(saved));
  };

  useEffect(() => {
    loadHistory();
    const interval = setInterval(loadHistory, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleSaveCustom = (newTemplate: Template) => {
    setCustomTemplates(prev => [newTemplate, ...prev]);
    setSelectedTemplate(newTemplate);
    setActiveTab('eigen');
  };

  const confirmDelete = () => {
    if (!deleteId) return;
    
    setCustomTemplates(prev => prev.filter(t => t.id !== deleteId));
    setFavorites(prev => prev.filter(fav => fav !== deleteId));
    
    if (selectedTemplate.id === deleteId) {
      setSelectedTemplate(initialTemplates[0]);
    }
    
    setDeleteId(null);
    toast.success("Template verwijderd");
  };

  const handleSaveSettings = (updatedSettings: Partial<Record<string, string>>) => {
    setSettings(prev => ({ ...prev, ...updatedSettings }));
  };

  const confirmReset = () => {
    setCustomTemplates([]);
    setFavorites(prev => prev.filter(id => !id.startsWith('custom-')));
    setSelectedTemplate(initialTemplates[0]);
    setIsResetDialogOpen(false);
    toast.success("Alle eigen templates zijn verwijderd");
  };

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  const clearHistory = () => {
    localStorage.removeItem('schrijf-assistent-history');
    setHistory([]);
    toast.success("Geschiedenis gewist");
  };

  const reuseHistoryItem = (item: any) => {
    navigator.clipboard.writeText(item.fullText);
    toast.success("Tekst opnieuw gekopieerd!");
  };

  const categories = [
    { id: 'favorieten', label: 'Favorieten', icon: Star },
    { id: 'algemeen', label: 'Algemeen', icon: MessageSquare },
    { id: 'it', label: 'IT / Dev', icon: Code },
    { id: 'manager', label: 'Manager', icon: Briefcase },
    { id: 'vastlopen', label: 'Ik zit vast', icon: HelpCircle },
    { id: 'eigen', label: 'Eigen', icon: UserCircle },
  ];

  const trimmedQuery = searchQuery.trim();

  const filteredTemplates = useMemo(() => {
    const query = trimmedQuery.toLowerCase();
    if (!query) return allTemplates;
    return allTemplates.filter(t => 
      t.title.toLowerCase().includes(query) || 
      t.description.toLowerCase().includes(query) ||
      t.content.toLowerCase().includes(query) ||
      t.category.toLowerCase().includes(query)
    );
  }, [trimmedQuery, allTemplates]);

  const templatesByTab = useMemo(() => {
    if (trimmedQuery) return filteredTemplates;
    if (activeTab === 'favorieten') {
      return allTemplates.filter(t => favorites.includes(t.id));
    }
    return filteredTemplates.filter(t => t.category === activeTab);
  }, [filteredTemplates, activeTab, trimmedQuery, favorites, allTemplates]);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans dark:bg-slate-950 dark:text-slate-100">
      <header className="bg-card border-b border-slate-200/80 sticky top-0 z-20 dark:bg-slate-950 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white shadow-blue-200 shadow-lg">
              <PenTool size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">SchrijfAssistent</h1>
          </div>
          <SettingsModal
            settings={settings}
            onSave={handleSaveSettings}
          />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-4 space-y-8">
            <section>
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-4 h-[1px] bg-slate-300" /> De 5 Gouden Regels
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {principles.map((p, i) => (
                  <PrincipleCard key={i} principle={p} />
                ))}
              </div>
            </section>

            <section className="bg-card rounded-2xl border border-slate-200/80 p-5 shadow-sm dark:bg-slate-900 dark:border-slate-800">
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-1 flex items-center gap-2">
                <span className="w-4 h-[1px] bg-slate-300" /> Kies een Template
              </h2>
              
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <Input 
                  placeholder="Zoek een template op titel, beschrijving of voorbeeldtekst..." 
                  className="pl-10 bg-slate-50 border-slate-200 focus-visible:ring-blue-500 h-11 rounded-xl dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    <X size={14} />
                  </button>
                )}
              </div>
              {searchQuery.trim() && (
                <div className="mb-4 text-[10px] uppercase tracking-[0.25em] text-slate-500">
                  {templatesByTab.length} resultaat{templatesByTab.length === 1 ? '' : 'en'} gevonden
                </div>
              )}

              <div className="mb-6 space-y-2">
                <CreateTemplateModal onSave={handleSaveCustom} />
                {activeTab === 'eigen' && customTemplates.length > 0 && !searchQuery && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setIsResetDialogOpen(true)}
                    className="w-full text-slate-400 hover:text-red-500 text-[10px] uppercase font-bold gap-2"
                  >
                    <RotateCcw size={12} /> Reset alle eigen templates
                  </Button>
                )}
              </div>

              {!searchQuery ? (
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid grid-cols-2 gap-1.5 mb-6 bg-slate-100 p-1.5 rounded-xl h-auto">
                    {categories.map((cat) => (
                      <TabsTrigger 
                        key={cat.id} 
                        value={cat.id}
                        className="text-[10px] uppercase font-bold py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg dark:data-[state=active]:bg-slate-700"
                      >
                        <cat.icon size={12} className="mr-1.5" />
                        {cat.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {categories.map((cat) => (
                    <TabsContent key={cat.id} value={cat.id} className="mt-0">
                      <ScrollArea className="h-[350px] pr-4">
                        <div className="space-y-2.5">
                          {templatesByTab.length > 0 ? (
                            templatesByTab.map((t) => (
                              <TemplateButton 
                                key={t.id} 
                                template={t} 
                                isSelected={selectedTemplate.id === t.id}
                                isFavorite={favorites.includes(t.id)}
                                onToggleFavorite={(e) => toggleFavorite(t.id, e)}
                                onDelete={(e) => {
                                  e.stopPropagation();
                                  setDeleteId(t.id);
                                }}
                                onClick={() => setSelectedTemplate(t)}
                              />
                            ))
                          ) : (
                            <div className="text-center py-12 text-slate-400 text-sm">
                              {activeTab === 'favorieten' ? 'Nog geen favorieten.' : 
                               activeTab === 'eigen' ? 'Nog geen eigen templates.' : 'Geen templates gevonden.'}
                            </div>
                          )}
                        </div>
                      </ScrollArea>
                    </TabsContent>
                  ))}
                </Tabs>
              ) : (
                <ScrollArea className="h-[400px] pr-4">
                  <div className="space-y-2.5">
                    {templatesByTab.length > 0 ? (
                      templatesByTab.map((t) => (
                        <TemplateButton 
                          key={t.id} 
                          template={t} 
                          isSelected={selectedTemplate.id === t.id}
                          isFavorite={favorites.includes(t.id)}
                          onToggleFavorite={(e) => toggleFavorite(t.id, e)}
                          onDelete={(e) => {
                            e.stopPropagation();
                            setDeleteId(t.id);
                          }}
                          onClick={() => setSelectedTemplate(t)}
                        />
                      ))
                    ) : (
                      <div className="text-center py-8 text-slate-400 text-sm">
                        Geen templates gevonden voor "{searchQuery}"
                      </div>
                    )}
                  </div>
                </ScrollArea>
              )}
            </section>

            {history.length > 0 && (
              <section className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-5 text-slate-900 dark:text-white shadow-xl border border-slate-200 dark:border-slate-800">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-[10px] font-bold text-slate-500 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <History size={14} /> Geschiedenis
                  </h2>
                  <button onClick={clearHistory} className="text-slate-500 hover:text-red-400 transition-colors">
                    <Trash2 size={12} />
                  </button>
                </div>
                <div className="space-y-3">
                  {history.map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => reuseHistoryItem(item)}
                      className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer group"
                    >
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 italic mb-2 group-hover:text-slate-900 dark:group-hover:text-white">"{item.text}"</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-bold uppercase">
                          <Clock size={10} /> {item.date}
                        </div>
                        <span className="text-[8px] font-bold text-blue-500 opacity-0 group-hover:opacity-100 uppercase tracking-tighter">Klik om te kopiëren</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <div className="lg:col-span-8">
            <div className="sticky top-24">
              <TemplateEditor
                template={selectedTemplate}
                settings={settings}
              />
              
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-card border border-slate-200/80 p-6 rounded-2xl shadow-sm dark:bg-slate-900 dark:border-slate-800">
                  <h4 className="text-slate-800 font-bold text-sm mb-3 flex items-center gap-2 dark:text-slate-100">
                    <Layout size={18} className="text-blue-500" /> Waarom dit werkt?
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed dark:text-slate-400">
                    Door een vaste structuur te gebruiken, hoeft de lezer niet te zoeken naar de kern. Je bespaart hen tijd en voorkomt misverstanden.
                  </p>
                </div>
                <div className="bg-card border border-slate-200/80 p-6 rounded-2xl shadow-sm dark:bg-slate-900 dark:border-slate-800">
                  <h4 className="text-slate-800 font-bold text-sm mb-3 flex items-center gap-2 dark:text-slate-100">
                    <Zap size={18} className="text-amber-500" /> Pro-tip: Actief schrijven
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed dark:text-slate-400">
                    Vermijd hulpwerkwoorden. In plaats van "Ik zou willen vragen of...", schrijf "Kun je...". Dat is krachtiger en bespaart woorden.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600 mb-4">
              <Trash2 size={24} />
            </div>
            <AlertDialogTitle>Template verwijderen?</AlertDialogTitle>
            <AlertDialogDescription>
              Weet je zeker dat je deze eigen template wilt verwijderen? Deze actie kan niet ongedaan worden gemaakt.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Annuleren</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700 rounded-xl">
              Verwijderen
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Reset Confirmation Dialog */}
      <AlertDialog open={isResetDialogOpen} onOpenChange={setIsResetDialogOpen}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 mb-4">
              <AlertTriangle size={24} />
            </div>
            <AlertDialogTitle>Alle eigen templates wissen?</AlertDialogTitle>
            <AlertDialogDescription>
              Hiermee verwijder je alle zelfgemaakte templates. De standaard templates blijven uiteraard gewoon staan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Annuleren</AlertDialogCancel>
            <AlertDialogAction onClick={confirmReset} className="bg-amber-600 hover:bg-amber-700 rounded-xl">
              Alles wissen
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

const TemplateButton = ({ template, isSelected, isFavorite, onToggleFavorite, onDelete, onClick }: { template: any, isSelected: boolean, isFavorite: boolean, onToggleFavorite: (e: any) => void, onDelete: (e: any) => void, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`w-full text-left p-4 rounded-xl transition-all border group relative ${
      isSelected
        ? 'bg-blue-50 border-blue-200 text-blue-700 shadow-sm dark:bg-blue-950 dark:border-blue-800 dark:text-blue-300'
        : 'bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300'
    }`}
  >
    <div className="flex justify-between items-start gap-2">
      <div className="font-bold text-sm">{template.title}</div>
      <div className="flex items-center gap-1">
        {template.isCustom && (
          <button 
            onClick={onDelete}
            className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-1"
            title="Verwijder template"
          >
            <Trash2 size={14} />
          </button>
        )}
        <button 
          onClick={onToggleFavorite}
          className={`transition-colors p-1 ${isFavorite ? 'text-yellow-500' : 'text-slate-300 hover:text-yellow-500 opacity-0 group-hover:opacity-100'}`}
        >
          <Star size={14} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>
    </div>
    <div className="text-xs opacity-70 line-clamp-1 mt-0.5">{template.description}</div>
  </button>
);

export default Index;