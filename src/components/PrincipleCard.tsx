import React from 'react';
import * as Icons from 'lucide-react';
import { Principle } from '../types/templates';

const PrincipleCard = ({ principle }: { principle: Principle }) => {
  const IconComponent = (Icons as any)[principle.icon];

  return (
    <div className="bg-card p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow dark:bg-slate-900 dark:border-slate-800">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-blue-50 rounded-lg text-blue-600 dark:bg-blue-950 dark:text-blue-300">
          {IconComponent && <IconComponent size={20} />}
        </div>
        <div>
          <h3 className="font-bold text-slate-800 text-sm dark:text-slate-100">{principle.title}</h3>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed dark:text-slate-400">
            {principle.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrincipleCard;