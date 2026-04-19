"use client";

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Plus, Save } from 'lucide-react';
import { toast } from 'sonner';
import { Template } from '../types/templates';

interface CreateTemplateModalProps {
  onSave: (template: Template) => void;
}

const CreateTemplateModal = ({ onSave }: CreateTemplateModalProps) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');

  const handleSave = () => {
    if (!title || !content) {
      toast.error("Vul tenminste een titel en inhoud in.");
      return;
    }

    const newTemplate: Template = {
      id: `custom-${Date.now()}`,
      title,
      description: description || "Eigen template",
      content,
      category: 'eigen',
      isCustom: true
    };

    onSave(newTemplate);
    setOpen(false);
    setTitle('');
    setDescription('');
    setContent('');
    toast.success("Template opgeslagen!");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full border-dashed border-slate-300 hover:border-blue-500 hover:bg-blue-50 text-slate-500 hover:text-blue-600 gap-2 h-12">
          <Plus size={16} /> Nieuwe Template
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Eigen Template Maken</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Titel</label>
            <Input 
              placeholder="Bijv: Wekelijkse Rapportage" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Korte omschrijving</label>
            <Input 
              placeholder="Waar gebruik je dit voor?" 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Inhoud</label>
            <p className="text-[10px] text-slate-400">Gebruik [tekst] voor invulvelden.</p>
            <Textarea 
              placeholder="Hoi [naam], hierbij de update van [project]..." 
              className="min-h-[150px]"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} className="rounded-xl">
            Annuleren
          </Button>
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white gap-2 rounded-xl">
            <Save size={16} /> Opslaan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateTemplateModal;