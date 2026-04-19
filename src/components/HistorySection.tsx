import React from 'react';
import { History, Clock, Trash2 } from 'lucide-react';

interface HistorySectionProps {
  history: any[];
  onClearHistory: () => void;
  onDeleteHistoryItem: (itemId: string) => void;
  onReuseHistoryItem: (item: any) => void;
}

const HistorySection = ({ history, onClearHistory, onDeleteHistoryItem, onReuseHistoryItem }: HistorySectionProps) => {
  if (history.length === 0) return null;

  return (
    <section className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-5 text-slate-900 dark:text-white shadow-xl border border-slate-200 dark:border-slate-800">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-[10px] font-bold text-slate-500 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
          <History size={14} /> Geschiedenis
        </h2>
        <button onClick={onClearHistory} className="text-slate-500 hover:text-red-400 transition-colors">
          <Trash2 size={12} />
        </button>
      </div>
      <div className="space-y-3">
        {history.map((item) => (
          <div
            key={item.id}
            onClick={() => onReuseHistoryItem(item)}
            className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer group flex items-start justify-between"
          >
            <div className="flex-1">
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 italic mb-2 group-hover:text-slate-900 dark:group-hover:text-white">"{item.text}"</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-bold uppercase">
                  <Clock size={10} /> {item.date}
                </div>
                <span className="text-[8px] font-bold text-blue-500 opacity-0 group-hover:opacity-100 uppercase tracking-tighter">Klik om te kopiëren</span>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteHistoryItem(item.id);
              }}
              className="ml-2 text-slate-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all flex-shrink-0"
              title="Verwijder item"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HistorySection;