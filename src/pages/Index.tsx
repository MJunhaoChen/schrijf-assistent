import React, { useState } from 'react';
import { principles, templates } from '../data/content';
import PrincipleCard from '../components/PrincipleCard';
import TemplateEditor from '../components/TemplateEditor';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PenTool, Layout, MessageSquare, Code, Briefcase, HelpCircle } from 'lucide-react';

const Index = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]);

  const categories = [
    { id: 'algemeen', label: 'Algemeen', icon: MessageSquare },
    { id: 'it', label: 'IT / Dev', icon: Code },
    { id: 'manager', label: 'Manager', icon: Briefcase },
    { id: 'vastlopen', label: 'Ik zit vast', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <PenTool size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">SchrijfAssistent</h1>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500">
            <span>Helder communiceren</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full" />
            <span>Reader-first perspectief</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Principles & Navigation */}
          <div className="lg:col-span-4 space-y-8">
            <section>
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
                De 5 Gouden Regels
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {principles.map((p, i) => (
                  <PrincipleCard key={i} principle={p} />
                ))}
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 px-2">
                Kies een Template
              </h2>
              <Tabs defaultValue="algemeen" className="w-full">
                <TabsList className="grid grid-cols-2 mb-4 bg-slate-100 p-1">
                  {categories.map((cat) => (
                    <TabsTrigger 
                      key={cat.id} 
                      value={cat.id}
                      className="text-xs py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm"
                    >
                      <cat.icon size={14} className="mr-2" />
                      {cat.label}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {categories.map((cat) => (
                  <TabsContent key={cat.id} value={cat.id} className="mt-0">
                    <ScrollArea className="h-[300px] pr-4">
                      <div className="space-y-2">
                        {templates
                          .filter((t) => t.category === cat.id)
                          .map((t) => (
                            <button
                              key={t.id}
                              onClick={() => setSelectedTemplate(t)}
                              className={`w-full text-left p-3 rounded-xl transition-all border ${
                                selectedTemplate.id === t.id
                                  ? 'bg-blue-50 border-blue-200 text-blue-700 shadow-sm'
                                  : 'bg-transparent border-transparent hover:bg-slate-50 text-slate-600'
                              }`}
                            >
                              <div className="font-bold text-sm">{t.title}</div>
                              <div className="text-xs opacity-70 line-clamp-1">{t.description}</div>
                            </button>
                          ))}
                      </div>
                    </ScrollArea>
                  </TabsContent>
                ))}
              </Tabs>
            </section>
          </div>

          {/* Right Column: Editor */}
          <div className="lg:col-span-8">
            <div className="sticky top-24">
              <TemplateEditor template={selectedTemplate} />
              
              {/* Extra Context / Help */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl">
                  <h4 className="text-amber-800 font-bold text-sm mb-1 flex items-center gap-2">
                    <Layout size={16} /> Waarom dit werkt?
                  </h4>
                  <p className="text-amber-700 text-xs leading-relaxed">
                    Door een vaste structuur te gebruiken, hoeft de lezer niet te zoeken naar de kern. Je bespaart hen tijd en voorkomt misverstanden.
                  </p>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl">
                  <h4 className="text-emerald-800 font-bold text-sm mb-1 flex items-center gap-2">
                    <PenTool size={16} /> Pro-tip
                  </h4>
                  <p className="text-emerald-700 text-xs leading-relaxed">
                    Gebruik actieve taal. In plaats van "Er wordt gekeken naar...", schrijf "Ik kijk naar...". Dat is veel duidelijker.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;