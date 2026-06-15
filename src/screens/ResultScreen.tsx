import React from 'react';
import { RefreshCw, ShieldAlert, Sparkles, AlertTriangle, CheckCircle2, Shield } from 'lucide-react';
import { Prediction, ScanResult } from '../models/mushroom';
import CardPrediction from '../widgets/CardPrediction';

interface ResultScreenProps {
  scanResult: ScanResult;
  onScanAgain: () => void;
}

export default function ResultScreen({ scanResult, onScanAgain }: ResultScreenProps) {
  const { imageUrl, predictions, primaryMushroom } = scanResult;

  // Derive visual colors based on paramount top prediction toxicity type
  const isPoisonous = primaryMushroom.toxicity === 'poisonous';
  const isCaution = primaryMushroom.toxicity === 'caution';
  const isEdible = primaryMushroom.toxicity === 'edible';

  const getToxicityAlert = () => {
    if (isPoisonous) {
      return (
        <div className="bg-rose-50/70 border border-rose-150 rounded-2xl p-4 flex gap-3 text-rose-800 shadow-2xs" id="danger-alert-detail">
          <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="flex-1 space-y-0.5">
            <h4 className="text-xs font-black text-rose-900">ข้อสังเกต: AI ประเมินเทียบเคียงกับกลุ่มเห็ดมีพิษรุนแรง (High Risk)</h4>
            <p className="text-[11px] text-rose-700 leading-relaxed font-semibold">
              แบบจำลองวิเคราะห์ภาพตรวจจับคุณลักษณะเทียบเท่ากับสายพันธุ์มีพิษร้ายแรง (เช่น วัยของประชากร Amanita verna) โปรดหลีกเลี่ยงการใช้ผลลัพธ์นี้เพื่อจุดประสงค์ในการบริโภคหรือประกอบอาหารเด็ดขาด โดยอ้างอิงเป็นข้อชี้นำทางวิชาการเท่านั้น
            </p>
          </div>
        </div>
      );
    }
    if (isCaution) {
      return (
        <div className="bg-amber-50/70 border border-amber-150 rounded-2xl p-4 flex gap-3 text-amber-800 shadow-2xs" id="caution-alert-detail">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="flex-1 space-y-0.5">
            <h4 className="text-xs font-black text-amber-900">ข้อสังเกต: AI ประเมินพบความไม่ชินตาหรือก้ำกึ่งสูง (Uncertain)</h4>
            <p className="text-[11px] text-amber-700 leading-relaxed font-semibold">
              ภาพถ่ายแสดงคุณลักษณะใกล้เคียงสายพันธุ์ที่ทำปฏิกิริยาระคายเคืองระบบทางเดินอาหารหากบริโภค แนะนำให้บันทึกเชิงมานุษยวิทยาภาคสนามเท่านั้น ห้ามนำข้อมูลไปบริโภค
            </p>
          </div>
        </div>
      );
    }
    return (
      <div className="bg-sky-50/60 border border-sky-150/70 rounded-2xl p-4 flex gap-3 text-sky-800 shadow-2xs" id="edible-info-detail">
        <CheckCircle2 className="w-5 h-5 text-sky-650 shrink-0 mt-0.5" />
        <div className="flex-1 space-y-0.5">
          <h4 className="text-xs font-black text-sky-900">ข้ออ้างอิง: คล้ายเคียงกลุ่มไม่มีข้อมูลรายงานความเป็นพิษเด่นชัด (Reference Only)</h4>
          <p className="text-[11px] text-sky-700 leading-relaxed font-semibold">
            ภาพตัวอย่างมีความเหมาะสมกับลักษณะทางกายภาพของเห็ดอ้างอิงไม่มีพิษในประวัติศาสตร์ อย่างไรก็ตาม ปัจจัยเงาสะท้อนอาจบังลักษณะสปอร์สำคัญ โปรดปรึกษาผู้เชี่ยวชาญก่อนการกระทำใดๆ และห้ามรับประทานโดยพึ่งเครื่องมือเพียงชิ้นเดียว
          </p>
        </div>
      </div>
    );
  };

  const getConfidenceLevel = (conf: number) => {
    if (conf >= 85) return 'HIGH CONFIDENCE';
    if (conf >= 60) return 'MEDIUM CONFIDENCE';
    return 'LOW CONFIDENCE';
  };

  const getBlockBar = (conf: number) => {
    const filled = Math.round(conf / 10);
    const empty = 10 - filled;
    return '█'.repeat(filled) + '░'.repeat(empty);
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 py-5 scrollbar-none flex flex-col bg-white gap-5 text-neutral-800" id="result-screen">
      
      {/* Top action header info */}
      <div className="flex justify-between items-center px-1">
        <h2 className="text-sm font-black tracking-tight text-neutral-850 flex items-center gap-2">
          <Sparkles className="w-4.5 h-4.5 text-emerald-600 animate-pulse" /> ผลประเมิน (Mushroom AI)
        </h2>
        <span className="text-[9px] bg-emerald-50 border border-emerald-150 text-emerald-700 px-2.5 py-1 rounded-md font-mono font-bold tracking-wider">
          Engine v1.2
        </span>
      </div>

      {/* Hero card displaying scanned image */}
      <div className="bg-neutral-50/75 rounded-3xl overflow-hidden border border-neutral-100 p-3 flex flex-col gap-3 shadow-xs">
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-neutral-100 object-cover border border-neutral-150/40">
          <img
            src={imageUrl}
            alt="Scanned item results"
            className="w-full h-full object-cover"
          />
          
          {/* Floating safety badge */}
          <div className={`absolute bottom-3 right-3 px-3 py-1 rounded-full text-[9px] font-bold shadow-xs flex items-center gap-1.5 border border-white/60 backdrop-blur-md uppercase tracking-wider ${
            isPoisonous ? 'bg-rose-50 text-rose-700 border-rose-200' :
            isCaution ? 'bg-amber-50 text-amber-700 border-amber-200' :
            'bg-sky-50 text-sky-700 border-sky-200'
          }`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></span>
            {isPoisonous ? 'Group: High Risk' : isCaution ? 'Group: Uncertain' : 'Group: Reference Only'}
          </div>
        </div>

        {/* Selected Primary mushroom species focus board */}
        <div className="px-1 py-1">
          <div className="flex justify-between items-start gap-3 mb-1.5">
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-black text-neutral-850 leading-tight truncate">{primaryMushroom.display_name}</h3>
              <p className="text-[11px] italic text-neutral-450 font-mono tracking-wide mt-1 truncate">{primaryMushroom.name}</p>
            </div>
            
            {/* Expanded custom scientific confidence component with Point B disclaimer */}
            <div className="text-right flex flex-col items-end gap-0.5 max-w-[50%]">
              <span className="text-[9px] font-black text-neutral-400 select-none uppercase tracking-wider">
                {getConfidenceLevel(primaryMushroom.confidence)}
              </span>
              <span className="text-sm font-black text-emerald-600 font-mono leading-none">
                {primaryMushroom.confidence}% Similarity Match
              </span>
              <span className="text-[9.5px] font-mono text-neutral-450 tracking-tighter leading-none select-none mt-1">
                {getBlockBar(primaryMushroom.confidence)}
              </span>
              <div className="text-[8.5px] text-neutral-500 mt-1 select-none leading-tight font-medium text-right bg-neutral-50/80 py-1 px-1.5 rounded-lg border border-neutral-150/50 mt-1">
                <span className="font-bold text-neutral-600 block mb-0.5">* Model confidence, not certainty</span>
                (สะท้อนความมั่นใจของโมเดล ไม่ใช่โอกาสถูกต้องจริง)
              </div>
            </div>
          </div>
          
          {primaryMushroom.habitat && (
            <div className="flex flex-col gap-1 text-[11px] bg-white p-3 rounded-xl border border-neutral-150 leading-relaxed text-neutral-650">
              <span className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest block font-sans">แหล่งที่อยู่อาศัยตามข้อมูลชีวภาพ (Biological Habitat)</span>
              {primaryMushroom.habitat}
            </div>
          )}
        </div>
      </div>

      {/* Dynamic risk assessment box */}
      {getToxicityAlert()}

      {/* High priority general caution alert */}
      <div className="bg-neutral-50/70 border border-neutral-150 p-3 rounded-2xl flex gap-2 w-full text-neutral-500 shadow-3xs" id="legal-warning-box">
        <Shield className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
        <p className="text-[10px] leading-relaxed text-neutral-550">
          <span className="font-bold text-neutral-600">ข้อพึงระวังประกอบการตัดสินใจ:</span> ระบบปัญญาประดิษฐ์ไม่ได้ประเมินพารามิเตอร์ทางเคมี อินทรียวิทยา หรือจุลชีววิทยาจริงในตัวเห็ด จึงไม่ควรนำผลวิเคราะห์เชิงแสงนี้มาเป็นหลักค้ำประกันเพื่อการแปรรูปเป็นอาหาร
        </p>
      </div>

      {/* Staggered list of top 3 predictions */}
      <div className="flex flex-col gap-2.5">
        <h3 className="text-[9.5px] font-black text-neutral-400 uppercase tracking-widest px-1">อันดับชนิดเห็ดที่คล้ายคลึงมากที่สุด (Top-3 Alternatives)</h3>
        
        <div className="flex flex-col gap-2.5" id="results-list-container">
          {predictions.map((p, idx) => (
            <CardPrediction
              key={p.name}
              prediction={p}
              isFirst={idx === 0}
            />
          ))}
        </div>
      </div>

      {/* Controls: scan again button */}
      <div className="py-2">
        <button
          onClick={onScanAgain}
          id="btn-scan-again"
          className="w-full py-3.5 px-6 bg-emerald-600 text-white font-black rounded-2xl hover:bg-emerald-700 shadow-xs active:scale-98 transition duration-150 flex items-center justify-center gap-2 cursor-pointer text-xs uppercase tracking-wider"
        >
          <RefreshCw className="w-4 h-4" /> แสกนเห็ดชนิดใหม่ / ถ่ายภาพใหม่
        </button>
      </div>

    </div>
  );
}
