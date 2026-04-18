import React from 'react';
import * as Icons from 'lucide-react';
import { Principle } from '../types/templates';

const PrincipleCard = ({ principle }: { principle: Principle }) => {
  const IconComponent = (Icons as any)[principle.icon];

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
          {IconComponent && <IconComponent size={20} />}
        </div>
        <div>
          <h3 className="font-bold text-slate-800 text-sm">{principle.title}</h3>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            {principle.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrincipleCard;