import React from 'react';
import { Prediction } from '../models/mushroom';
import { ShieldCheck, AlertTriangle, Skull } from 'lucide-react';

interface CardPredictionProps {
  key?: string;
  prediction: Prediction;
  isFirst?: boolean;
}

export default function CardPrediction({ prediction, isFirst = false }: CardPredictionProps) {
  const { display_name, name, confidence, toxicity, description } = prediction;

  // Set visual elements based on mushroom toxicity type
  const getToxicityConfig = () => {
    switch (toxicity) {
      case 'edible':
        return {
          bg: 'bg-sky-50/50 border-sky-100/70',
          textColor: 'text-sky-700',
          scoreBar: 'bg-sky-500',
          label: 'ข้อมูลอ้างอิง: คล้ายกลุ่มไม่มีพิษ (Reference Only)',
          icon: ShieldCheck,
        };
      case 'poisonous':
        return {
          bg: 'bg-rose-50/50 border-rose-100',
          textColor: 'text-rose-700',
          scoreBar: 'bg-rose-500',
          label: 'ประเมินระดับ: ความเสี่ยงสูง (High Risk)',
          icon: Skull,
        };
      case 'caution':
      default:
        return {
          bg: 'bg-amber-50/50 border-amber-100',
          textColor: 'text-amber-700',
          scoreBar: 'bg-amber-500',
          label: 'ประเมินระดับ: คลุมเครือ/ระวัง (Uncertain / Caution)',
          icon: AlertTriangle,
        };
    }
  };

  const config = getToxicityConfig();
  const IconComponent = config.icon;

  return (
    <div
      className={`border rounded-2xl p-4 transition-all duration-300 ${config.bg} ${
        isFirst ? 'ring-1 ring-emerald-500/10 shadow-xs' : ''
      }`}
      id={`prediction-card-${name.replace(/\s+/g, '-').toLowerCase()}`}
    >
      <div className="flex justify-between items-start mb-2">
        <div>
          <h4 className="text-base font-bold text-neutral-800 flex items-center gap-1.5 leading-snug">
            {display_name}
          </h4>
          <span className="text-xs italic text-neutral-500 font-mono tracking-tight block">
            {name}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className={`text-lg font-bold font-mono tracking-tighter ${config.textColor}`}>
            {confidence}%
          </span>
          <span className="text-[9px] text-neutral-400 font-medium">Confidence</span>
        </div>
      </div>

      {/* Progress bar container */}
      <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden mb-3">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${config.scoreBar}`}
          style={{ width: `${confidence}%` }}
        ></div>
      </div>

      {/* Toxicity badge */}
      <div className="flex items-center gap-1.5 py-1 px-2 rounded-lg bg-white w-fit mb-2 border border-neutral-150">
        <IconComponent className={`w-3.5 h-3.5 ${config.textColor}`} />
        <span className={`text-[10px] font-bold ${config.textColor}`}>{config.label}</span>
      </div>

      {/* Description showing only if expanded or first category */}
      {description && (
        <p className="text-xs text-neutral-600 mt-2 leading-relaxed bg-white/60 p-2.5 rounded-xl border border-neutral-100">
          {description}
        </p>
      )}
    </div>
  );
}
