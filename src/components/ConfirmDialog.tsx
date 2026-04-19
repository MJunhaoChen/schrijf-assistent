import React from 'react';
import { AlertTriangle, Trash2, LucideIcon } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText: string;
  cancelText?: string;
  icon?: 'delete' | 'warning';
  isDangerous?: boolean;
}

const iconMap: Record<string, { Icon: LucideIcon; bgColor: string; textColor: string }> = {
  delete: {
    Icon: Trash2,
    bgColor: 'bg-red-50',
    textColor: 'text-red-600',
  },
  warning: {
    Icon: AlertTriangle,
    bgColor: 'bg-amber-50',
    textColor: 'text-amber-600',
  },
};

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  onOpenChange,
  onConfirm,
  title,
  description,
  confirmText,
  cancelText = 'Annuleren',
  icon = 'warning',
  isDangerous = false,
}) => {
  const { Icon, bgColor, textColor } = iconMap[icon];
  const actionClass = isDangerous
    ? 'bg-red-600 hover:bg-red-700 text-white'
    : 'bg-amber-600 hover:bg-amber-700 text-white';

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="rounded-2xl">
        <AlertDialogHeader>
          <div className={`w-12 h-12 ${bgColor} rounded-full flex items-center justify-center ${textColor} mb-4`}>
            <Icon size={24} />
          </div>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="rounded-xl">{cancelText}</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} className={`rounded-xl ${actionClass}`}>
            {confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
