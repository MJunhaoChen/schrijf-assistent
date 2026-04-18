import React, { useState, useMemo, useEffect } from 'react';
import { principles, templates as initialTemplates } from '../data/content';
import PrinciplesSection from '../components/PrinciplesSection';
import TemplateSelector from '../components/TemplateSelector';
import HistorySection from '../components/HistorySection';
import TipsSection from '../components/TipsSection';
import TemplateEditor from '../components/TemplateEditor';
import CreateTemplateModal from '../components/CreateTemplateModal';
import SettingsModal from '../components/SettingsModal';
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
import { PenTool, Trash2, RotateCcw, AlertTriangle } from 'lucide-react';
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
            <PrinciplesSection />

            <TemplateSelector
              allTemplates={allTemplates}
              customTemplates={customTemplates}
              selectedTemplate={selectedTemplate}
              searchQuery={searchQuery}
              activeTab={activeTab}
              favorites={favorites}
              onSearchChange={setSearchQuery}
              onTabChange={setActiveTab}
              onTemplateSelect={setSelectedTemplate}
              onToggleFavorite={toggleFavorite}
              onDeleteTemplate={(id, e) => {
                e.stopPropagation();
                setDeleteId(id);
              }}
              onCreateTemplate={handleSaveCustom}
              onResetTemplates={() => setIsResetDialogOpen(true)}
            />

            <HistorySection
              history={history}
              onClearHistory={clearHistory}
              onReuseHistoryItem={reuseHistoryItem}
            />
          </div>

          <div className="lg:col-span-8">
            <div className="sticky top-24">
              <TemplateEditor
                template={selectedTemplate}
                settings={settings}
              />
              
              <TipsSection />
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

export default Index;