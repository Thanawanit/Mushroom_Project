import React, { useState } from 'react';
import { RefreshCw, Home, ShieldAlert, AlertCircle, CameraOff, FileWarning, Eye } from 'lucide-react';

export type ErrorType = 'camera_denied' | 'no_mushroom_found' | 'file_corrupt' | 'inference_timeout';

interface ErrorScreenProps {
  errorType?: ErrorType;
  errorMessage?: string;
  onRetry: () => void;
  onGoHome: () => void;
}

export default function ErrorScreen({
  errorType: initialErrorType = 'no_mushroom_found',
  errorMessage: initialErrorMessage = 'ไม่สามารถตรวจจับหรือระบุพิกัดเห็ดในภาพถ่ายนี้ได้ กรุณาหลีกเลี่ยงเงาสะท้อนสว่างจัดหรือภาพที่เบลอเกินไป',
  onRetry,
  onGoHome,
}: ErrorScreenProps) {
  // Allow user to dynamically cycle through error types to preview them directly!
  const [currentType, setCurrentType] = useState<ErrorType>(initialErrorType);

  const getErrorContent = (type: ErrorType) => {
    switch (type) {
      case 'camera_denied':
        return {
          icon: <CameraOff className="w-12 h-12 text-rose-600" />,
          title: 'ไม่สามารถเข้าถึงกล้องถ่ายรูปได้',
          code: 'ERR_CAMERA_ACCESS_DENIED',
          desc: 'คุณได้ปฏิเสธการอนุญาตให้แอปพลิเคชันเข้าถึงฮาร์ดแวร์กล้อง หากต้องการใช้งานฟังก์ชันสแกนแบบ Real-time กรุณาไปที่ การตั้งค่าระบบ เพื่อยอมรับสิทธิ์ใช้งานกล้องสังเกตเห็ด',
          tip: 'หรือคุณสามารถเปลี่ยนไปใช้ฟีเจอร์ "อัปโหลดภาพจากแกลเลอรี" แทนเพื่อหลีกเลี่ยงขั้นตอนเปิดระบบกล้องได้ตลอดเวลาครับ'
        };
      case 'file_corrupt':
        return {
          icon: <FileWarning className="w-12 h-12 text-amber-600" />,
          title: 'ไฟล์ภาพเสียหายหรือไม่เหมาะสม',
          code: 'ERR_FILE_FORMAT_UNSUPPORTED',
          desc: 'โครงสร้างรหัสภาพหรือนามสกุลของภาพถ่ายนี้ไม่ตรงตามรูปแบบมาตรฐานที่กำหนด ระบบต้องการภาพถ่ายที่มีความละเอียดและแสงสว่างดีเพื่อรองรับการตรวจจับอย่างถูกต้อง',
          tip: 'คุณสามารถลองแก้ไขได้โดยการถ่ายรูปเห็ดใหม่อีกครั้งโดยตรวจสอบไม่ให้เบลอ หรือเลือกภาพถ่ายตัวอย่างเห็ดหน้าร้านเพื่อทดสอบสแกนจำลองได้ครับ'
        };
      case 'inference_timeout':
        return {
          icon: <AlertCircle className="w-12 h-12 text-rose-600" />,
          title: 'หมดเวลาสแกนจำแนกเห็ด',
          code: 'ERR_INFERENCE_TIMEOUT',
          desc: 'แบบจำลองคอมพิวเตอร์วิทัศน์ออฟไลน์บนเครื่องของคุณใช้เวลาในการคาดคะเนชนิดประมวลผลนานเกินกว่าปกติ เนื่องจากทรัพยากรตัวเครื่องไม่เอื้ออำนวยชั่วขณะ',
          tip: 'กรุณาปิดแอปพลิเคชันแบล็คกราวด์ตัวอื่นที่ทำงานค้างอยู่ แล้วแตะปุ่มสแกนใหม่อีกครั้ง หรือเข้าเมนูสุ่มเห็ดตัวอย่าง'
        };
      case 'no_mushroom_found':
      default:
        return {
          icon: <ShieldAlert className="w-12 h-12 text-rose-600" />,
          title: 'ตรวจจำแนกประเภทเห็ดไม่ได้',
          code: 'ERR_MUSHROOM_NOT_DETECTED',
          desc: initialErrorMessage || 'ไม่สามารถตรวจจับหรือระบุพิกัดเห็ดในภาพถ่ายนี้ได้ กรุณาหลีกเลี่ยงเงาสะท้อนสว่างจัดหรือภาพที่เบลอเกินไป',
          tip: 'แนะนำให้ถ่ายภาพเห็ดชนิดป่าให้มีแสงแดดหรือสว่างพอเพียง โดยถ่ายโคลสอัพหัวดอกเห็ดและช่วงแผงครีบก้านใต้ดอกเห็ดให้ชัดเจนสูงสุด'
        };
    }
  };

  const activeContent = getErrorContent(currentType);

  return (
    <div className="flex-1 flex flex-col justify-between px-5 py-6 bg-white text-neutral-800 overflow-y-auto scrollbar-none" id="error-screen">
      
      {/* Top Section & Interactive Test Toolbelt */}
      <div className="space-y-6">
        <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-2xl border border-neutral-200">
          <span className="text-[10px] text-rose-700 font-bold uppercase tracking-wider flex items-center gap-1.5 font-mono">
            <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping"></span>
            Error Diagnostic View
          </span>
          <span className="text-[9px] text-neutral-400 font-mono font-bold">CODE: {activeContent.code}</span>
        </div>

        {/* Dynamic simulator switcher so the user can easily test all requested types inside the browser! */}
        <div className="bg-slate-50 border border-neutral-200 p-3.5 rounded-2xl shadow-2xs">
          <div className="flex items-center gap-1.5 mb-2.5">
            <Eye className="w-4 h-4 text-emerald-600" />
            <span className="text-[11px] font-black text-neutral-700">เครื่องมือทดสอบจำลอง: สลับประเภทความล้มเหลว</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'no_mushroom_found', name: 'ตรวจจับไม่พบเห็ด' },
              { id: 'camera_denied', name: 'กล้องถูกปฏิเสธสิทธิ์' },
              { id: 'file_corrupt', name: 'ไฟล์ไม่รองรับ / เสีย' },
              { id: 'inference_timeout', name: 'ประมวลผลล่าช้าหมดเวลา' }
            ].map(btn => (
              <button
                key={btn.id}
                onClick={() => setCurrentType(btn.id as ErrorType)}
                className={`py-2 px-2.5 text-[10.5px] rounded-xl border transition text-left truncate cursor-pointer ${
                  currentType === btn.id
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 font-extrabold shadow-2xs'
                    : 'bg-white text-neutral-500 border-neutral-150 hover:border-neutral-250'
                }`}
              >
                • {btn.name}
              </button>
            ))}
          </div>
        </div>

        {/* Core Error Presentation */}
        <div className="flex flex-col items-center text-center pt-2">
          <div className="w-20 h-20 rounded-full bg-neutral-50 flex items-center justify-center mb-4 border border-neutral-200 shadow-2xs">
            {activeContent.icon}
          </div>
          
          <h2 className="text-base font-black text-neutral-800 px-2 leading-tight">
            {activeContent.title}
          </h2>
          
          <p className="text-xs text-neutral-550 mt-3 px-3 leading-relaxed">
            {activeContent.desc}
          </p>
        </div>

        {/* Tip Box */}
        <div className="bg-amber-50/50 border border-amber-100 p-3.5 rounded-2xl flex items-start gap-2.5">
          <div className="text-xs text-amber-700 shrink-0 mt-0.5">💡</div>
          <div className="space-y-0.5">
            <h4 className="text-[11px] font-bold text-neutral-800">คำแนะนำความปลอดภัยเพิ่มเติม</h4>
            <p className="text-[10px] text-neutral-650 leading-relaxed">{activeContent.tip}</p>
          </div>
        </div>
      </div>

      {/* Primary Bottom Actions Grid */}
      <div className="flex flex-col gap-2.5 mt-8">
        <button
          onClick={onRetry}
          id="btn-error-retry"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3.5 rounded-2xl text-xs flex items-center justify-center gap-2 transition active:scale-98 cursor-pointer shadow-xs"
        >
          <RefreshCw className="w-4 h-4" /> ลองใหม่อีกครั้ง / เลือกรูปภาพ
        </button>

        <button
          onClick={onGoHome}
          id="btn-error-gohome"
          className="w-full bg-neutral-50 hover:bg-neutral-100 text-neutral-600 hover:text-neutral-850 font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-2 transition border border-neutral-200 cursor-pointer shadow-2xs"
        >
          <Home className="w-4 h-4" /> กลับสู่แผงควบคุมหลัก
        </button>
      </div>

    </div>
  );
}
