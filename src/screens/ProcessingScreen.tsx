import React, { useState, useEffect } from 'react';
import { Loader2, ShieldAlert } from 'lucide-react';

interface ProcessingScreenProps {
  imageUrl: string;
}

const STEP_MESSAGES = [
  "กำลังแปลงพิกเซลภาพความละเอียดสูง...",
  "กำลังวิเคราะห์ลักษณะโครงสร้างหมวกเห็ด (Cap)...",
  "กำลังจำแนกประเภทและสีครีบสปอร์ (Gills)...",
  "คัดกรองเปรียบเทียบพิกัดเสมือน TFLite CNN...",
  "คำนวณร้อยละความเชื่อมั่น (Confidence %)..."
];

const SAFETY_TIPS = [
  "เห็ดพิษหลายชนิด ทนทานต่อความร้อนสูงถึง 100°C แม้ต้ม ต้มสุกยาวๆ พิษก็ไม่สลายตัว ห้ามกินเด็ดขาด!",
  "หลีกเลี่ยงการเก็บเห็ดที่มีลักษณะ หมวกรูปไข่สีขาวบริสุทธิ์ หรือสปอร์สีขาว เพราะอาจเป็น 'เห็ดไข่ตายซาก' พิษทำลายตับวายเร็ว",
  "ภูมิปัญญาชาวบ้าน เช่น การใช้ช้อนเงินต้มทดสอบพิษ ไม่สามารถตรวจหาพิษกลุ่ม Amatoxins ได้จริง 100%",
  "หากพบเห็ดมี วงแหวนที่คอเห็ด (Ring) และ มีถุงสวมที่โคนขาเห็ด (Volva) ให้สันนิษฐานว่ามีกลุ่มโพรทีนอะมาท็อกซินที่อันตราย!"
];

export default function ProcessingScreen({ imageUrl }: ProcessingScreenProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    // Cycles messages every 550ms for maximum fluid responsiveness
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % STEP_MESSAGES.length);
    }, 550);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Cycles safety tips every 2000ms
    const tipInterval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % SAFETY_TIPS.length);
    }, 2000);

    return () => clearInterval(tipInterval);
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-white text-neutral-800 justify-between px-5 py-8 relative overflow-hidden" id="processing-screen">
      
      {/* Blurred background image for glowing mood */}
      <img
        src={imageUrl}
        alt="Processing background"
        className="absolute inset-0 w-full h-full object-cover blur-3xl opacity-10 pointer-events-none"
      />

      {/* Empty spacer for balancing layout */}
      <div></div>

      <div className="z-10 flex flex-col items-center w-full max-w-xs mx-auto text-center animate-pulse">
        
        {/* Orbit radar scan frame */}
        <div className="w-44 h-44 rounded-full border border-emerald-500/10 flex items-center justify-center relative mb-8">
          
          {/* Animated concentric orbiting ring */}
          <div className="absolute inset-2 border border-dashed border-emerald-500/15 rounded-full animate-spin [animation-duration:15s]"></div>
          <div className="absolute inset-6 border border-emerald-500/20 rounded-full animate-ping [animation-duration:4s]"></div>

          {/* Core container framing the scanning mushroom */}
          <div className="w-32 h-32 rounded-full overflow-hidden relative border border-emerald-500 bg-neutral-100 shadow-sm">
            <img
              src={imageUrl}
              alt="Mushroom core"
              className="w-full h-full object-cover"
            />
            
            {/* Glowing neon scanner sweep line */}
            <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-md shadow-emerald-500/30 animate-bounce top-1/2"></div>
            
            {/* Pulsing overlay mask */}
            <div className="absolute inset-0 bg-emerald-950/5"></div>
          </div>

          <div className="absolute -inset-1 rounded-full border border-emerald-500/10 animate-ping [animation-duration:2.5s]"></div>
        </div>

        {/* Informational loaders */}
        <div className="flex items-center gap-2 mb-3 bg-neutral-50 px-4 py-1.5 rounded-full border border-neutral-150 shadow-2xs" id="analyzer-spinner">
          <Loader2 className="w-4 h-4 text-emerald-600 animate-spin" />
          <span className="text-[10px] font-black text-neutral-500 tracking-wider">AI AGENT CLASSIFIER</span>
        </div>
        
        <h3 className="text-sm font-bold text-neutral-700 tracking-tight transition-all duration-300 min-h-[40px]">
          {STEP_MESSAGES[stepIndex]}
        </h3>
        <p className="text-[10px] text-neutral-450 mt-1.5 font-mono">
          กระบวนการวิเคราะห์ออฟไลน์ ภายในเครื่องถิ่น ไม่ผ่านอินเทอร์เน็ต
        </p>
      </div>

      {/* Bottom Safety Tip Carousel */}
      <div className="z-10 bg-white border border-neutral-200 rounded-2xl p-4 space-y-1.5 max-w-sm mx-auto shadow-xs">
        <div className="flex items-center gap-1.5 text-[10px] text-amber-800 font-bold tracking-wider">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
          <span>เกร็ดความรู้ป้องกันพิษ (SAFETY TIPS)</span>
        </div>
        <p className="text-[11px] text-neutral-600 leading-relaxed text-left min-h-[50px] transition-all duration-300">
          {SAFETY_TIPS[tipIndex]}
        </p>
      </div>

    </div>
  );
}
