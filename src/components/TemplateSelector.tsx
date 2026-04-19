import React, { useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PenTool, MessageSquare, Code, Briefcase, HelpCircle, Search, X, Star, UserCircle, RotateCcw, Trash2 } from 'lucide-react';
import { Template } from '../types/templates';
import CreateTemplateModal from './CreateTemplateModal';

interface TemplateSelectorProps {
  allTemplates: Template[];
  customTemplates: Template[];
  selectedTemplate: Template;
  searchQuery: string;
  activeTab: string;
  favorites: string[];
  onSearchChange: (query: string) => void;
  onTabChange: (tab: string) => void;
  onTemplateSelect: (template: Template) => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onDeleteTemplate: (id: string, e: React.MouseEvent) => void;
  onCreateTemplate: (template: Template) => void;
  onResetTemplates: () => void;
}

const TemplateSelector = ({
  allTemplates,
  customTemplates,
  selectedTemplate,
  searchQuery,
  activeTab,
  favorites,
  onSearchChange,
  onTabChange,
  onTemplateSelect,
  onToggleFavorite,
  onDeleteTemplate,
  onCreateTemplate,
  onResetTemplates,
}: TemplateSelectorProps) => {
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
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button onClick={() => onSearchChange('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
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
        <CreateTemplateModal onSave={onCreateTemplate} />
        {activeTab === 'eigen' && customTemplates.length > 0 && !searchQuery && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onResetTemplates}
            className="w-full text-slate-400 hover:text-red-500 text-[10px] uppercase font-bold gap-2"
          >
            <RotateCcw size={12} /> Reset alle eigen templates
          </Button>
        )}
      </div>

      {!searchQuery ? (
        <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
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
                        onToggleFavorite={(e) => onToggleFavorite(t.id, e)}
                        onDelete={(e) => onDeleteTemplate(t.id, e)}
                        onClick={() => onTemplateSelect(t)}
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
                  onToggleFavorite={(e) => onToggleFavorite(t.id, e)}
                  onDelete={(e) => onDeleteTemplate(t.id, e)}
                  onClick={() => onTemplateSelect(t)}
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
  );
};

const TemplateButton = ({ template, isSelected, isFavorite, onToggleFavorite, onDelete, onClick }: {
  template: any,
  isSelected: boolean,
  isFavorite: boolean,
  onToggleFavorite: (e: React.MouseEvent) => void,
  onDelete: (e: React.MouseEvent) => void,
  onClick: () => void
}) => (
  <div
    onClick={onClick}
    className={`w-full text-left p-4 rounded-xl transition-all border group relative cursor-pointer ${
      isSelected
        ? 'bg-blue-50 border-blue-200 text-blue-700 shadow-sm dark:bg-blue-950 dark:border-blue-800 dark:text-blue-300'
        : 'bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300'
    }`}
  >
    <div className="flex justify-between items-start gap-2">
      <div className="font-bold text-sm">{template.title}</div>
      <div className="flex items-center gap-1">
        {template.isCustom && (
          <div
            onClick={onDelete}
            className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-1 cursor-pointer"
            title="Verwijder template"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                onDelete(e as any);
              }
            }}
          >
            <Trash2 size={14} />
          </div>
        )}
        <div
          onClick={onToggleFavorite}
          className={`transition-colors p-1 cursor-pointer ${isFavorite ? 'text-yellow-500' : 'text-slate-300 hover:text-yellow-500 opacity-0 group-hover:opacity-100'}`}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              onToggleFavorite(e as any);
            }
          }}
        >
          <Star size={14} fill={isFavorite ? "currentColor" : "none"} />
        </div>
      </div>
    </div>
    <div className="text-xs opacity-70 line-clamp-1 mt-0.5">{template.description}</div>
  </div>
);

export default TemplateSelector;