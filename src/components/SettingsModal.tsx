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
  userName: string;
  setUserName: (name: string) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ userName, setUserName }) => {
  const [tempName, setTempName] = useState(userName);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setTempName(userName);
  }, [userName]);

  const handleSave = () => {
    setUserName(tempName);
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
          <div>
            <Label htmlFor="name">Jouw naam</Label>
            <Input
              id="name"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              placeholder="Voer je naam in"
            />
          </div>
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