import React, { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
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

const THEME_OPTIONS = [
  { value: 'light', label: 'Licht' },
  { value: 'dark', label: 'Donker' },
  { value: 'system', label: 'Systeem' },
];

const SettingsModal: React.FC<SettingsModalProps> = ({ settings, onSave }) => {
  const { setTheme } = useTheme();
  const [tempSettings, setTempSettings] = useState({
    theme: 'system',
    ...settings,
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setTempSettings({ theme: 'system', ...settings });
  }, [settings]);

  const handleSave = () => {
    onSave(tempSettings);
    if (tempSettings.theme) {
      setTheme(tempSettings.theme as 'light' | 'dark' | 'system');
    }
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
            <div key={field.key} className="space-y-2">
              <Label htmlFor={field.key}>{field.label}</Label>
              <Input
                id={field.key}
                value={tempSettings[field.key] || ''}
                onChange={(e) => setTempSettings(prev => ({ ...prev, [field.key]: e.target.value }))}
                placeholder={field.placeholder}
              />
            </div>
          ))}

          <div className="space-y-2">
            <Label>Donkere modus</Label>
            <div className="grid grid-cols-3 gap-2">
              {THEME_OPTIONS.map(option => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setTempSettings(prev => ({ ...prev, theme: option.value }))}
                  className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${tempSettings.theme === option.value ? 'bg-slate-900 text-white border-slate-900 dark:bg-blue-600 dark:border-blue-600' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-700'}`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)} className="rounded-xl">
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

export default SettingsModal;