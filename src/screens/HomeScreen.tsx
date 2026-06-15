import React from 'react';
import { Camera, Image, ShieldAlert, BookOpen, Clock, Info, Trash2 } from 'lucide-react';
import { PRESET_MUSHROOMS, PresetCategory } from '../services/mushroom_service';
import { ScanResult } from '../models/mushroom';

interface HomeScreenProps {
  onStartCamera: () => void;
  onSelectLocalImage: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectPreset: (preset: PresetCategory) => void;
  history: ScanResult[];
  onViewHistoryItem: (item: ScanResult) => void;
  onClearHistory: () => void;
}

export default function HomeScreen({
  onStartCamera,
  onSelectLocalImage,
  onSelectPreset,
  history,
  onViewHistoryItem,
  onClearHistory,
}: HomeScreenProps) {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-5 scrollbar-none flex flex-col bg-white gap-5" id="home-screen">
      
      {/* Brand Logo & Header - Compact 1-row layout */}
      <div className="flex items-center gap-3.5 py-2 border-b border-neutral-100" id="home-compact-header">
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shadow-xs relative overflow-hidden shrink-0">
          <div className="absolute -top-3 -left-3 w-8 h-8 bg-emerald-200/20 rounded-full blur-md"></div>
          <svg viewBox="0 0 24 24" className="w-7 h-7 text-emerald-600 fill-current relative z-10">
            <path d="M12,2A10,10,0,0,0,2,12a1,1,0,0,0,1,1H5v5a3,3,0,0,0,3,3h8a3,3,0,0,0,3,-3V13h2a1,1,0,0,0,1,-1A10,10,0,0,0,12,2ZM12,4A8,8,0,0,1,19.9,11H4.1A8,8,0,0,1,12,4ZM7,13H17v5a1,1,0,0,1,-1,1H8a1,1,0,0,1,-1,-1Z"/>
          </svg>
        </div>
        <div className="text-left">
          <h1 className="text-base font-black text-neutral-850 tracking-tight flex items-center gap-1.5 leading-none">
            Mushroom <span className="text-emerald-600 font-extrabold">AI</span>
          </h1>
          <p className="text-[10px] text-neutral-500 font-bold tracking-wider uppercase mt-1">Field Classifier Model v1.2</p>
        </div>
      </div>

      {/* Quick Launch scan modes - Primed & Styled equally with appropriate weight */}
      <div className="grid grid-cols-2 gap-3.5" id="scan-launchers">
        <button
          onClick={onStartCamera}
          id="btn-open-camera"
          className="flex flex-col items-center justify-center p-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl transition duration-200 active:scale-95 text-center cursor-pointer group shadow-sm relative overflow-hidden"
        >
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-2.5">
            <Camera className="w-5 h-5 text-white" />
          </div>
          <span className="text-xs font-extrabold tracking-wide">เปิดกล้องถ่ายภาพ</span>
          <span className="text-[9px] text-emerald-100 mt-1 block">วิเคราะห์รูปภาพแบบสด</span>
          {/* Recommended pill badge */}
          <span className="absolute top-1.5 right-1.5 bg-yellow-400 text-neutral-900 font-black text-[8px] px-1.5 py-0.5 rounded-md uppercase tracking-wider scale-90">
            Recommended
          </span>
        </button>

        <label
          id="btn-select-photo"
          className="flex flex-col items-center justify-center p-4 bg-white border border-neutral-200 hover:border-neutral-350 hover:bg-neutral-50/50 transition duration-200 active:scale-95 text-center cursor-pointer group rounded-2xl shadow-2xs"
        >
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={onSelectLocalImage}
          />
          <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center mb-2.5 group-hover:scale-105 transition">
            <Image className="w-5 h-5 text-neutral-500" />
          </div>
          <span className="text-xs font-extrabold text-neutral-800 tracking-wide">เลือกอัปโหลดรูป</span>
          <span className="text-[9px] text-neutral-450 mt-1 block">วิเคราะห์ไฟล์จากเครื่อง</span>
        </label>
      </div>

      {/* Scientific classification guidelines & How it works */}
      <div className="bg-neutral-50/80 border border-neutral-150 rounded-2xl p-3" id="scientific-guidelines">
        <div className="flex items-center gap-1.5 border-b border-neutral-200/60 pb-1.5 mb-2">
          <Info className="w-4 h-4 text-emerald-600 animate-pulse" />
          <h3 className="text-[10px] font-black text-neutral-750 uppercase tracking-wider">เทคนิคสแกนภาคสนาม (Scan Tips)</h3>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[10px] text-neutral-600">
          <div className="flex items-center gap-1.5 p-1.5 bg-white rounded-lg border border-neutral-150/50">
            <span className="font-bold text-emerald-600 shrink-0 font-mono text-xs">①</span>
            <p><span className="font-extrabold text-neutral-800">มุม 45°:</span> เอียงข้างให้เห็นโครงสร้าง</p>
          </div>
          <div className="flex items-center gap-1.5 p-1.5 bg-white rounded-lg border border-neutral-150/50">
            <span className="font-bold text-emerald-600 shrink-0 font-mono text-xs">②</span>
            <p><span className="font-extrabold text-neutral-800">แสงธรรมชาติ:</span> เลี่ยงแฟลชและเงาสะท้อน</p>
          </div>
          <div className="flex items-center gap-1.5 p-1.5 bg-white rounded-lg border border-neutral-150/50">
            <span className="font-bold text-emerald-600 shrink-0 font-mono text-xs">③</span>
            <p><span className="font-extrabold text-neutral-800">เห็นใต้หมวก:</span> แสดงรายละเอียดครีบดอก</p>
          </div>
          <div className="flex items-center gap-1.5 p-1.5 bg-white rounded-lg border border-neutral-150/50">
            <span className="font-bold text-emerald-600 shrink-0 font-mono text-xs">④</span>
            <p><span className="font-extrabold text-neutral-800">โฟกัสตัวอย่างเดียว:</span> เพื่อเพิ่มความชัดเจนของโครงสร้าง</p>
          </div>
        </div>
      </div>

      {/* Try Sample Images (Formerly Presets) */}
      <div>
        <div className="flex items-center gap-1.5 mb-2 px-1">
          <BookOpen className="w-4 h-4 text-emerald-600" />
          <h2 className="text-[11px] font-extrabold text-neutral-800 tracking-tight">
            ตัวอย่างสแกนจำลอง <span className="text-[9.5px] text-neutral-450 font-medium font-sans ml-1">(Try Sample Images)</span>
          </h2>
        </div>
        <div className="flex flex-col gap-2" id="presets-container">
          {PRESET_MUSHROOMS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              id={`preset-btn-${preset.id}`}
              className="flex items-center gap-3 p-2.5 bg-white border border-neutral-200 hover:border-emerald-300 hover:bg-emerald-50/5 rounded-2xl text-left transition duration-200 cursor-pointer text-neutral-800 shadow-2xs"
            >
              <img
                src={preset.imageUrl}
                alt={preset.display_name}
                className="w-11 h-11 object-cover rounded-xl border border-neutral-150 bg-neutral-50 flex-shrink-0"
              />
              <div className="flex-1 min-w-0 pr-1">
                <div className="flex justify-between items-baseline gap-1">
                  <h4 className="text-xs font-extrabold text-neutral-800 truncate">{preset.display_name}</h4>
                  <span className="text-[9px] text-emerald-600 font-bold shrink-0">จำลองสแกน</span>
                </div>
                <p className="text-[10px] font-mono text-neutral-450 italic mt-0.25 truncate">{preset.scientific_name}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className={`text-[8.5px] px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider ${
                    preset.predictions[0].toxicity === 'edible' ? 'bg-sky-50 text-sky-700 border border-sky-100' :
                    preset.predictions[0].toxicity === 'poisonous' ? 'bg-rose-50 text-rose-700 border border-rose-100' :
                    'bg-amber-50 text-amber-700 border border-amber-100'
                  }`}>
                    {preset.predictions[0].toxicity === 'edible' ? 'Reference' :
                     preset.predictions[0].toxicity === 'poisonous' ? 'High Risk' : 'Uncertain'}
                  </span>
                  <span className="text-[9.5px] text-neutral-400 font-mono font-bold">Conf: {preset.predictions[0].confidence}%</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Decision Support warning panel - Amber, lower priority, smaller volume size */}
      <div className="bg-amber-50/40 border border-amber-100 rounded-2xl p-3 flex items-start gap-2.5" id="safety-warning-banner">
        <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <h3 className="text-[10px] font-bold text-amber-900 tracking-tight flex items-center gap-1">
            <span>เครื่องมือสนับสนุนการตัดสินใจ (Decision Support Tool)</span>
          </h3>
          <p className="text-[9.5px] text-amber-800/80 leading-relaxed">
            ระบบใช้สำหรับช่วยคัดกรองเปรียบเทียบข้อมูลจำแนกเบื้องต้นในห้องปฏิบัติการเท่านั้น ห้ามนำข้อคิดเห็นทางสายตาตัวนี้ไปใช้ยืนยันการรับประทานเห็ดป่าอย่างเด็ดขาด
          </p>
        </div>
      </div>

      {/* Quick History Log preview / Recent Discoveries section */}
      <div>
        <div className="flex justify-between items-center mb-2 px-1">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-emerald-600" />
            <h2 className="text-[11px] font-extrabold text-neutral-850 tracking-tight">
              บันทึกการพบนอกสถานที่ <span className="text-[9.5px] text-neutral-450 font-medium font-sans ml-1">(Recent Discoveries)</span>
            </h2>
          </div>
          {history.length > 0 && (
            <button
              onClick={onClearHistory}
              id="btn-clear-quick-history"
              className="text-[10px] text-rose-600 hover:text-rose-700 font-bold cursor-pointer transition flex items-center gap-0.5"
            >
              <Trash2 className="w-3 h-3" /> ล้างประวัติ
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="bg-neutral-50/55 border border-dashed border-neutral-250 rounded-2xl py-6 text-center text-neutral-400 px-4">
            <Info className="w-5 h-5 mx-auto text-neutral-350 mb-1.5" />
            <p className="text-xs font-medium text-neutral-550">ยังไม่มีข้อมูลบันทึกสแกนในระบบ</p>
            <p className="text-[9px] text-neutral-400 mt-0.5">ภาพถ่ายจากการสังเกตการณ์ในป่าของคุณจะปรากฏที่หมวดหมู่นี้</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2" id="home-history-list">
            {history.slice(0, 3).map((item) => {
              const dateObj = new Date(item.timestamp);
              const formattedDate = dateObj.toLocaleDateString('th-TH', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <button
                  key={item.id}
                  onClick={() => onViewHistoryItem(item)}
                  id={`history-item-${item.id}`}
                  className="flex items-center gap-3 p-2 bg-white border border-neutral-150 hover:bg-neutral-50/70 hover:border-neutral-200 rounded-xl text-left cursor-pointer text-neutral-800 shadow-2xs"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.primaryMushroom.display_name}
                    className="w-10 h-10 object-cover rounded-lg border border-neutral-150 bg-neutral-50 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0 pr-1">
                    <div className="flex justify-between items-baseline gap-1">
                      <h4 className="text-xs font-extrabold text-neutral-800 truncate">{item.primaryMushroom.display_name}</h4>
                      <span className="text-[8.5px] text-neutral-400 font-mono shrink-0 font-medium">{formattedDate}</span>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[9.5px] text-neutral-550 truncate font-mono italic">{item.primaryMushroom.name}</span>
                      <span className={`text-[10px] font-bold font-mono ${
                        item.primaryMushroom.toxicity === 'edible' ? 'text-sky-650' :
                        item.primaryMushroom.toxicity === 'poisonous' ? 'text-rose-650' : 'text-amber-650'
                      }`}>
                        MATCH: {item.primaryMushroom.confidence}%
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
            
            {history.length > 3 && (
              <span className="text-[9px] text-neutral-450 font-bold block text-center mt-1">
                บันทึกระบุเห็ดไว้ {history.length} พันธุ์ (แตะแถบประวิงประวัติเพื่อตรวจสอบไฟล์ลิสต์ทั้งหมด)
              </span>
            )}
          </div>
        )}
      </div>

    </div>
  );
}
