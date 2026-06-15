import React, { useState, useEffect } from 'react';
import { Sparkles, Flower, ArrowRight } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('กำลังเริ่มต้นระบบ...');

  useEffect(() => {
    // Progress simulation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 18);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress < 25) {
      setStatusText('กำลังโหลดฐานข้อมูลสปอร์เห็ด...');
    } else if (progress < 55) {
      setStatusText('กำลังเตรียมสแกนเนอร์ AI ในเครื่อง...');
    } else if (progress < 85) {
      setStatusText('กำลังเชื่อมโยงประเภทเห็ดกินได้และเห็ดพิษ...');
    } else if (progress < 100) {
      setStatusText('เตรียมความพร้อมประมวลผลเสร็จสิ้น!');
    } else {
      const timeout = setTimeout(() => {
        onComplete();
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <div 
      className="absolute inset-0 z-50 bg-neutral-950 flex flex-col justify-between p-8 text-white select-none animate-fade-in"
      id="splash-screen"
    >
      {/* Top micro decorative details */}
      <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono">
        <span>MUSHROOM RECOGNITION V2.1</span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
          LOCAL MODE
        </span>
      </div>

      {/* Main Logo and Hub */}
      <div className="flex-1 flex flex-col items-center justify-center -mt-12 text-center">
        {/* Pulsating Logo Glow Container */}
        <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
          <div className="absolute inset-x-0 inset-y-0 rounded-full bg-violet-600/20 blur-xl animate-pulse"></div>
          <div className="w-20 h-20 rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center relative shadow-2xl">
            {/* Styled Mushroom Silhouette Icon using Lucide Flower */}
            <Flower className="w-10 h-10 text-violet-400 animate-pulse" />
            <Sparkles className="w-5 h-5 text-amber-400 absolute top-3 right-3 animate-bounce" />
          </div>
        </div>

        <h1 className="text-2xl font-black tracking-tight" style={{ wordSpacing: '2px' }}>
          Mushroom <span className="text-violet-400">AI</span>
        </h1>
        <p className="text-xs text-neutral-400 mt-2 max-w-[220px]">
          ระบบกล้องวิเคราะห์จำแนกเห็ดป่า และแจ้งเตือนสารพิษด้วยปัญญาประดิษฐ์ในมือคุณ
        </p>
      </div>

      {/* Bottom Loading Progress Stack */}
      <div className="flex flex-col gap-4 mb-2">
        <div className="space-y-2">
          <div className="flex justify-between text-[11px] font-medium">
            <span className="text-neutral-400 animate-pulse">{statusText}</span>
            <span className="text-violet-400 font-bold font-mono">{progress}%</span>
          </div>
          
          {/* Progress Bar Track */}
          <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800/50">
            <div 
              className="h-full bg-gradient-to-r from-violet-600 to-fuchsia-500 rounded-full transition-all duration-75 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <button
          onClick={onComplete}
          className="w-full bg-neutral-900 hover:bg-neutral-850 text-neutral-300 py-3 rounded-2xl text-xs font-bold transition-all duration-200 border border-neutral-800 flex items-center justify-center gap-2 cursor-pointer hover:border-neutral-700 hover:text-white"
          id="btn-splash-skip"
        >
          เข้าสู่แอปพลิเคชันโดยตรง <ArrowRight className="w-4 h-4 text-violet-400" />
        </button>

        <p className="text-[9px] text-center text-neutral-600 font-mono">
          จัดเก็บข้อมูลเป็นส่วนตัว 100% ภายในเครื่องนี้
        </p>
      </div>
    </div>
  );
}
