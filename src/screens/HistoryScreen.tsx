import React from 'react';
import { Trash2, Calendar, ShieldAlert, ShieldCheck, AlertTriangle, ChevronRight, Info, Eye, BarChart3, Database } from 'lucide-react';
import { ScanResult } from '../models/mushroom';

interface HistoryScreenProps {
  history: ScanResult[];
  onSelectItem: (item: ScanResult) => void;
  onDeleteItem: (id: string) => void;
  onClearAll: () => void;
  onMockAddScan?: () => void;
}

export default function HistoryScreen({
  history,
  onSelectItem,
  onDeleteItem,
  onClearAll,
  onMockAddScan,
}: HistoryScreenProps) {
  
  // Format numeric timestamp to local Thai style date
  const formatTimestamp = (timestamp: number) => {
    const d = new Date(timestamp);
    const day = d.getDate();
    const month = d.toLocaleDateString('th-TH', { month: 'short' });
    const year = (d.getFullYear() + 543) % 100; // brief year format (thai calendar)
    const time = d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', hour12: false });
    return `${day} ${month} ${year} • ${time} น.`;
  };

  const getToxicityIcon = (toxicity?: 'edible' | 'poisonous' | 'caution') => {
    switch (toxicity) {
      case 'edible':
        return <ShieldCheck className="w-4 h-4 text-sky-500" />;
      case 'poisonous':
        return <ShieldAlert className="w-4 h-4 text-rose-500" />;
      case 'caution':
      default:
        return <AlertTriangle className="w-4 h-4 text-amber-500" />;
    }
  };

  // Compute live research statistics
  const totalObservations = history.length;
  const avgConfidence = totalObservations > 0 
    ? Math.round(history.reduce((acc, curr) => acc + curr.primaryMushroom.confidence, 0) / totalObservations)
    : 0;
  const highRiskCount = history.filter(item => item.primaryMushroom.toxicity === 'poisonous').length;

  return (
    <div className="flex-1 overflow-y-auto px-4 py-5 scrollbar-none flex flex-col gap-5 bg-white text-neutral-800" id="history-screen">
      
      {/* Page Header */}
      <div className="flex justify-between items-center px-1" id="history-header">
        <div>
          <h2 className="text-base font-black tracking-tight text-neutral-850">ประวัติและการพบนอกสถานที่</h2>
          <p className="text-[10px] text-neutral-450 mt-0.5">บันทึกตรวจจับประเมินจากวิหารกล้องวิเคราะห์สนาม</p>
        </div>
        {history.length > 0 && (
          <button
            onClick={onClearAll}
            id="btn-history-clear-all"
            className="text-[10px] text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1 bg-rose-50 hover:bg-rose-100/70 px-3 py-1.5 rounded-full border border-rose-100 cursor-pointer transition active:scale-95 shadow-2xs"
          >
            <Trash2 className="w-3 h-3" /> ล้างทั้งหมด
          </button>
        )}
      </div>

      {/* Hero Stats Panel for authentic, sci-log feeling */}
      {history.length > 0 && (
        <div className="bg-neutral-50/70 border border-neutral-150 rounded-2xl p-4 grid grid-cols-3 gap-2 text-center" id="history-hero-stats">
          <div className="flex flex-col items-center justify-center border-r border-neutral-200/80 last:border-r-0">
            <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">Observations</span>
            <span className="text-sm font-black text-neutral-800 font-mono">{totalObservations} พันธุ์</span>
          </div>
          <div className="flex flex-col items-center justify-center border-r border-neutral-200/80 last:border-r-0">
            <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">Avg. Confidence</span>
            <span className="text-sm font-black text-emerald-600 font-mono">{avgConfidence}%</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">High Risks</span>
            <span className={`text-sm font-black font-mono ${highRiskCount > 0 ? 'text-rose-600' : 'text-neutral-500'}`}>{highRiskCount} กลุ่ม</span>
          </div>
        </div>
      )}

      {/* Zero State Frame */}
      {history.length === 0 ? (
        <div className="flex-1 flex flex-col justify-center py-6 px-1 animate-fade-in" id="history-empty-state">
          
          {/* Centered Graphic and Warning text */}
          <div className="text-center space-y-3 max-w-[280px] mx-auto mb-6">
            <div className="w-14 h-14 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center mx-auto text-neutral-455 relative">
              <Eye className="w-5 h-5 text-neutral-500" />
              <div className="absolute top-0 right-0 w-3 h-3 bg-emerald-500 rounded-full animate-ping"></div>
            </div>
            <h3 className="text-sm font-bold text-neutral-700">ประวัติการสแกนว่างเปล่า</h3>
            <p className="text-[11px] text-neutral-450 leading-relaxed">
              จำแนกเห็ดป่าครั้งแรกโดยแตะปุ่ม "สแกนด้วยกล้อง" หรือเลือกตัวเลือกรูปภาพเห็ดตัวอย่างหน้าร้านหลักได้ตลอดเวลาครับ
            </p>
          </div>

          {/* Interactive Golden Rules Container */}
          <div className="bg-amber-50/50 border border-amber-100/80 rounded-2xl p-4 mb-6 space-y-3">
            <div className="flex items-center gap-2 border-b border-amber-100 pb-2">
              <span className="text-amber-800 text-xs font-black">💡 3 กฎทองความปลอดภัยในการเก็บเห็ดป่า</span>
            </div>
            <div className="space-y-2.5 text-[11px] text-neutral-650 leading-relaxed">
              <div className="flex gap-2">
                <span className="font-mono font-bold text-emerald-700 bg-emerald-100 w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-[10px]">1</span>
                <p><strong className="text-neutral-800">ไม่รู้จักชัวร์ ห้ามกินเด็ดขาด:</strong> การปรุงสุก ต้ม ย่าง หรือชงแอลกอฮอล์ ไม่สามารถลดความรุนแรงของเห็ดสารทอกซินได้</p>
              </div>
              <div className="flex gap-2">
                <span className="font-mono font-bold text-emerald-700 bg-emerald-100 w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-[10px]">2</span>
                <p><strong className="text-neutral-800">ระวังเห็ดระโงกหินขาว:</strong> ก้านเรียบกลม มีวงแหวน คล้ายกับเห็ดไข่ห่านกินได้มากที่สุด สังเกตยากเป็นอันตราย</p>
              </div>
              <div className="flex gap-2">
                <span className="font-mono font-bold text-emerald-700 bg-emerald-100 w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-[10px]">3</span>
                <p><strong className="text-neutral-800">ห้ามผสมสูตรชาวบ้าน:</strong> การเหยาะข้าวสาร ต้มคู่ช้อนเงิน หรือเห็ดต้มหอมหัวใหญ่ ไม่ใช่การทดสอบสารพิษที่มีมาตรฐานชีวเคมี</p>
              </div>
            </div>
          </div>

          {/* Call to action to simulate scans directly from history view! */}
          {onMockAddScan && (
            <button
              onClick={onMockAddScan}
              id="btn-mock-scan-simulation"
              className="w-full bg-neutral-50 hover:bg-emerald-50 text-emerald-700 border border-neutral-200 hover:border-emerald-300 py-3 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-98"
            >
              <span>✨ จำลองการสแกนสุ่มเห็ดตัวอย่าง</span>
            </button>
          )}

        </div>
      ) : (
        /* History Items List - Padding increased, spacing +6~10 (gap-4) */
        <div className="flex flex-col gap-4" id="history-items-list">
          {history.map((item) => {
            const { id, timestamp, imageUrl, primaryMushroom } = item;
            const isDanger = primaryMushroom.toxicity === 'poisonous';
            const isCaution = primaryMushroom.toxicity === 'caution';

            return (
              <div
                key={id}
                className={`bg-white border rounded-2xl p-4.5 flex gap-4.5 transition hover:bg-neutral-50/60 items-center overflow-hidden relative shadow-2xs ${
                  isDanger ? 'border-rose-100 bg-rose-50/5' :
                  isCaution ? 'border-amber-100 bg-amber-50/5' : 
                  'border-neutral-150'
                }`}
                id={`history-row-${id}`}
              >
                {/* Miniature Thumbnail */}
                <img
                  src={imageUrl}
                  alt={primaryMushroom.display_name}
                  className="w-16 h-16 object-cover rounded-xl border border-neutral-150 bg-neutral-50 flex-shrink-0"
                />

                {/* Info stack */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-1">
                    {getToxicityIcon(primaryMushroom.toxicity)}
                    <h4 className="text-xs font-extrabold text-neutral-800 truncate">{primaryMushroom.display_name}</h4>
                    <span className="text-[10px] text-emerald-600 font-bold ml-auto font-mono">{primaryMushroom.confidence}%</span>
                  </div>

                  <p className="text-[10px] italic text-neutral-450 truncate mb-2 font-mono">{primaryMushroom.name}</p>

                  <div className="flex items-center gap-1 text-[9.5px] text-neutral-500">
                    <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{formatTimestamp(timestamp)}</span>
                  </div>
                </div>

                {/* Actions group - Less punchy file names, observer journal like */}
                <div className="flex flex-col items-stretch gap-1.5 ml-2">
                  {/* View result button labeled as Open / เปิดดู */}
                  <button
                    onClick={() => onSelectItem(item)}
                    id={`btn-view-item-${id}`}
                    className="px-3 py-1.5 rounded-lg bg-neutral-50 text-neutral-700 hover:text-emerald-700 hover:bg-emerald-50 border border-neutral-200 shadow-3xs transition cursor-pointer text-[10px] font-bold text-center"
                  >
                    เปิดดู
                  </button>

                  {/* Delete individual record labeled as Delete / ลบออก */}
                  <button
                    onClick={() => onDeleteItem(id)}
                    id={`btn-delete-item-${id}`}
                    className="px-3 py-1.5 rounded-lg bg-white text-neutral-400 hover:text-rose-600 hover:bg-rose-50/50 border border-neutral-200 hover:border-rose-200 transition cursor-pointer text-[10px] font-bold text-center"
                  >
                    ลบออก
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Informative storage footer note */}
      {history.length > 0 && (
        <div className="bg-neutral-50 p-3.5 rounded-xl border border-neutral-150 flex items-start gap-2 text-neutral-500 mt-2">
          <Info className="w-4 h-4 font-semibold text-neutral-400 shrink-0 mt-0.5" />
          <p className="text-[10px] leading-relaxed text-neutral-500">
            ระบบจัดเก็บภาพถ่ายในรูปแบบ Local Base64 ลอยตัว ซึ่งอาจสูญหายหากคุณเลือกเคลียร์ข้อมูลแคช บราวเซอร์ (Clear Storage) สามารถอัดรูปสำรองเก็บในไดรฟ์เครื่องส่วนตัวได้ตลลอดเวลาครับ
          </p>
        </div>
      )}

    </div>
  );
}
