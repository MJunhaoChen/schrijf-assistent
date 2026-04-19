import React, { useState, useMemo, useEffect } from 'react';
import { templates as initialTemplates } from '../data/content';
import { STORAGE_KEYS, DEFAULT_SETTINGS, TOAST_MESSAGES } from '../data/constants';
import { useLocalStorage } from '../hooks/useLocalStorage';
import PrinciplesSection from '../components/PrinciplesSection';
import TemplateSelector from '../components/TemplateSelector';
import HistorySection from '../components/HistorySection';
import TipsSection from '../components/TipsSection';
import TemplateEditor from '../components/TemplateEditor';
import SettingsModal from '../components/SettingsModal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { PenTool } from 'lucide-react';
import { Template } from '../types/templates';
import { toast } from 'sonner';

const Index = () => {
  const [customTemplates, setCustomTemplates] = useLocalStorage<Template[]>(STORAGE_KEYS.CUSTOM_TEMPLATES, []);
  const [favorites, setFavorites] = useLocalStorage<string[]>(STORAGE_KEYS.FAVORITES, []);
  const [settings, setSettings] = useLocalStorage<Record<string, string>>(
    STORAGE_KEYS.SETTINGS,
    DEFAULT_SETTINGS
  );
  const [history, setHistory] = useState<any[]>([]);

  const allTemplates = useMemo(() => [...initialTemplates, ...customTemplates], [customTemplates]);
  const [selectedTemplate, setSelectedTemplate] = useState(allTemplates[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('algemeen');
  
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);

  useEffect(() => {
    const loadHistory = () => {
      const saved = localStorage.getItem(STORAGE_KEYS.HISTORY);
      if (saved) setHistory(JSON.parse(saved));
    };

    loadHistory();
    const interval = setInterval(loadHistory, 2000);
    return () => clearInterval(interval);
  }, []);

  const confirmDelete = () => {
    if (!deleteId) return;
    setCustomTemplates(customTemplates.filter(t => t.id !== deleteId));
    setFavorites(favorites.filter(fav => fav !== deleteId));
    if (selectedTemplate.id === deleteId) {
      setSelectedTemplate(initialTemplates[0]);
    }
    setDeleteId(null);
    toast.success(TOAST_MESSAGES.TEMPLATE_DELETED);
  };

  const confirmReset = () => {
    setCustomTemplates([]);
    setFavorites(favorites.filter(id => !id.startsWith('custom-')));
    setSelectedTemplate(initialTemplates[0]);
    setIsResetDialogOpen(false);
    toast.success(TOAST_MESSAGES.TEMPLATES_RESET);
  };

  const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
    setHistory([]);
    toast.success(TOAST_MESSAGES.HISTORY_CLEARED);
  };

  const deleteHistoryItem = (itemId: string) => {
    const updatedHistory = history.filter(item => item.id !== itemId);
    setHistory(updatedHistory);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updatedHistory));
    toast.success('Item uit geschiedenis verwijderd');
  };

  const reuseHistoryItem = (item: any) => {
    navigator.clipboard.writeText(item.fullText);
    toast.success(TOAST_MESSAGES.HISTORY_REUSED);
  };

  const handleSaveCustom = (newTemplate: Template) => {
    setCustomTemplates([newTemplate, ...customTemplates]);
    setSelectedTemplate(newTemplate);
    setActiveTab('eigen');
  };

  const handleSaveSettings = (updatedSettings: Partial<Record<string, string>>) => {
    setSettings({ ...settings, ...updatedSettings });
  };

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(
      favorites.includes(id) ? favorites.filter(fav => fav !== id) : [...favorites, id]
    );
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
              onDeleteHistoryItem={deleteHistoryItem}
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
      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={confirmDelete}
        title="Template verwijderen?"
        description="Weet je zeker dat je deze eigen template wilt verwijderen? Deze actie kan niet ongedaan worden gemaakt."
        confirmText="Verwijderen"
        icon="delete"
        isDangerous
      />

      {/* Reset Confirmation Dialog */}
      <ConfirmDialog
        open={isResetDialogOpen}
        onOpenChange={setIsResetDialogOpen}
        onConfirm={confirmReset}
        title="Alle eigen templates wissen?"
        description="Hiermee verwijder je alle zelfgemaakte templates. De standaard templates blijven uiteraard gewoon staan."
        confirmText="Alles wissen"
        icon="warning"
      />
    </div>
  );
};

export default Index;