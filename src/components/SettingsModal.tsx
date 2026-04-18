import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings, Save } from 'lucide-react';

interface SettingsModalProps {
  settings: Record<string, string>;
  onSave: (settings: Record<string, string>) => void;
}

const SETTINGS_FIELDS = [
  { key: 'name', label: 'Jouw naam', placeholder: 'Voer je naam in' },
  { key: 'defaultGreeting', label: 'Standaard aanhef', placeholder: 'Bijv. Hoi' },
  { key: 'defaultClosing', label: 'Standaard afsluiting', placeholder: 'Bijv. Groetjes' },
];

const SettingsModal: React.FC<SettingsModalProps> = ({ settings, onSave }) => {
  const [tempSettings, setTempSettings] = useState(settings);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setTempSettings(settings);
  }, [settings]);

  const handleSave = () => {
    onSave(tempSettings);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900 hover:bg-slate-100">
          <Settings className="h-4 w-4 mr-2" />
          Instellingen
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Instellingen</DialogTitle>
          <DialogDescription>
            Pas je instellingen aan.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          {SETTINGS_FIELDS.map(field => (
            <div key={field.key}>
              <Label htmlFor={field.key}>{field.label}</Label>
              <Input
                id={field.key}
                value={tempSettings[field.key] || ''}
                onChange={(e) => setTempSettings(prev => ({ ...prev, [field.key]: e.target.value }))}
                placeholder={field.placeholder}
              />
            </div>
          ))}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)} className="rounded-xl">
            Annuleren
          </Button>
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 gap-2 rounded-xl">
            <Save size={16} /> Opslaan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SettingsModal;