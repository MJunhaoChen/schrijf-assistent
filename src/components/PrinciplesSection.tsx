import React from 'react';
import PrincipleCard from '../components/PrincipleCard';
import { principles } from '../data/content';

const PrinciplesSection = () => {
  return (
    <section>
      <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
        <span className="w-4 h-[1px] bg-slate-300" /> De 5 Gouden Regels
      </h2>
      <div className="grid grid-cols-1 gap-3">
        {principles.map((p, i) => (
          <PrincipleCard key={i} principle={p} />
        ))}
      </div>
    </section>
  );
};

export default PrinciplesSection;