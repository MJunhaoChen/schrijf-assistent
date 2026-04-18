import React from 'react';
import { Layout, Zap } from 'lucide-react';

const TipsSection = () => {
  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-card border border-slate-200/80 p-6 rounded-2xl shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <h4 className="text-slate-800 font-bold text-sm mb-3 flex items-center gap-2 dark:text-slate-100">
          <Layout size={18} className="text-blue-500" /> Waarom dit werkt?
        </h4>
        <p className="text-slate-500 text-xs leading-relaxed dark:text-slate-400">
          Door een vaste structuur te gebruiken, hoeft de lezer niet te zoeken naar de kern. Je bespaart hen tijd en voorkomt misverstanden.
        </p>
      </div>
      <div className="bg-card border border-slate-200/80 p-6 rounded-2xl shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <h4 className="text-slate-800 font-bold text-sm mb-3 flex items-center gap-2 dark:text-slate-100">
          <Zap size={18} className="text-amber-500" /> Pro-tip: Actief schrijven
        </h4>
        <p className="text-slate-500 text-xs leading-relaxed dark:text-slate-400">
          Vermijd hulpwerkwoorden. In plaats van "Ik zou willen vragen of...", schrijf "Kun je...". Dat is krachtiger en bespaart woorden.
        </p>
      </div>
    </div>
  );
};

export default TipsSection;