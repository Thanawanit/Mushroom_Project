import React, { useRef, useState, useEffect } from 'react';
import { Camera, Image, ArrowLeft, RefreshCw, AlertCircle, Sparkles } from 'lucide-react';
import { PRESET_MUSHROOMS } from '../services/mushroom_service';

interface ScanScreenProps {
  onBack: () => void;
  onCaptured: (imageDataUrl: string) => void;
}

export default function ScanScreen({ onBack, onCaptured }: ScanScreenProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isFrontCamera, setIsFrontCamera] = useState(false);

  // Initialize camera stream
  const startCamera = async (front = false) => {
    try {
      setCameraError(null);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }

      const constraints = {
        video: {
          facingMode: front ? 'user' : 'environment',
          width: { ideal: 720 },
          height: { ideal: 720 },
        },
        audio: false,
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setCameraActive(true);
      }
    } catch (e: any) {
      console.warn("Camera inaccessible:", e);
      setCameraError(
        "ไม่สามารถเปิดกล้องได้ชั่วคราว (อาจติดสิทธิ์ความปลอดภัยบราวเซอร์ หรือเปิดใช้งานใน Iframe) แนะนำให้ใช้การเลือกรูปภาพด้านล่างแทนครับ"
      );
      setCameraActive(false);
    }
  };

  useEffect(() => {
    startCamera(isFrontCamera);
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isFrontCamera]);

  // Flip camera trigger
  const handleToggleCameraFacing = () => {
    setIsFrontCamera(!isFrontCamera);
  };

  // Capture Canvas snap
  const handleCapture = () => {
    if (!videoRef.current || !cameraActive) return;

    try {
      const video = videoRef.current;
      const canvas = document.createElement('canvas');
      
      // Calculate square cropping
      const size = Math.min(video.videoWidth, video.videoHeight);
      canvas.width = size;
      canvas.height = size;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const startX = (video.videoWidth - size) / 2;
        const startY = (video.videoHeight - size) / 2;
        
        ctx.drawImage(video, startX, startY, size, size, 0, 0, size, size);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        onCaptured(dataUrl);
      }
    } catch (e) {
      console.error("Capture failure:", e);
    }
  };

  // Fallback upload loader
  const handleLocalUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          onCaptured(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white text-neutral-850 relative overflow-hidden" id="scan-screen">
      
      {/* Top Header Controls */}
      <div className="absolute top-4 left-4 right-4 z-45 flex justify-between items-center bg-white/95 backdrop-blur-md py-2.5 px-4 rounded-full border border-neutral-150 shadow-sm">
        <button
          onClick={onBack}
          id="btn-scan-back"
          className="p-1.5 rounded-full bg-neutral-50 border border-neutral-150 text-neutral-600 hover:text-neutral-900 transition cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex flex-col items-center select-none">
          <span className="text-xs font-black leading-none tracking-wider text-emerald-750">CAMERA VIEW</span>
          <span className="text-[9.5px] font-medium text-neutral-500 mt-0.5">จัดเห็ดให้อยู่กึ่งกลางกล้อง</span>
        </div>
        {cameraActive ? (
          <button
            onClick={handleToggleCameraFacing}
            id="btn-scan-flip-cam"
            className="p-1.5 rounded-full bg-neutral-50 border border-neutral-150 text-neutral-600 hover:text-neutral-900 transition cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        ) : (
          <div className="w-8"></div>
        )}
      </div>

      {/* Main Viewfinder Frame */}
      <div className="flex-1 flex items-center justify-center relative bg-neutral-50 p-4">
        
        {cameraActive ? (
          <div className="w-full max-w-sm aspect-square bg-[#0c0a0f] rounded-3xl overflow-hidden relative shadow-inner border border-neutral-200">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover scale-x-[-1]"
              id="scanner-live-video"
            />
            {/* Viewfinder scanner neon target ring */}
            <div className="absolute inset-0 pointer-events-none border-[3px] border-emerald-500/20 m-12 rounded-full flex items-center justify-center">
              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent absolute animate-bounce opacity-80"></div>
              <div className="w-6 h-6 border-2 border-emerald-400/40 rounded-full animate-ping"></div>
            </div>
            
            {/* Viewfinder square corner bracket lines */}
            <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-emerald-500"></div>
            <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-emerald-500"></div>
            <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-emerald-500"></div>
            <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-emerald-500"></div>
          </div>
        ) : (
          /* High quality simulated placeholder camera view */
          <div className="w-full max-w-sm aspect-square bg-slate-50 rounded-3xl flex flex-col items-center justify-center p-6 text-center border border-neutral-150 relative shadow-inner">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-4 text-neutral-400 border border-neutral-200 shadow-2xs">
              <Camera className="w-8 h-8 text-neutral-400" />
            </div>
            
            {cameraError ? (
              <div className="px-2" id="camera-unavailable-warning">
                <p className="text-xs font-black text-amber-700 flex items-center gap-1 justify-center mb-1 bg-amber-50 px-2 py-1 rounded-md border border-amber-100 w-fit mx-auto">
                  <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" /> สตรีมกล้องไม่ทำงานในพรีวิว
                </p>
                <p className="text-[11px] text-neutral-500 leading-relaxed mb-4">
                  คุณยังคงสามารถเลือกอัปโหลดไฟล์รูปภาพจริงจากเครื่อง หรือเลือก presets แกลเลอรีด้านล่าง เพื่อจำลองการตัดสแกนได้ทันที
                </p>
              </div>
            ) : (
              <p className="text-xs text-neutral-500 mb-4 font-medium animate-pulse">กำลังเตรียมกล้องสแกนของคุณ...</p>
            )}

            {/* Quick Presets Gallery Selector right inside Camera view for ease */}
            <div className="w-full bg-white p-3.5 rounded-2xl border border-neutral-200 select-none-container shadow-xs">
              <span className="text-[10.5px] font-black text-neutral-700 block mb-2.5 flex items-center gap-1 justify-center text-center">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> แกลเลอรีจำลองสำหรับทดสอบสแกน
              </span>
              <div className="grid grid-cols-3 gap-2">
                {PRESET_MUSHROOMS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => onCaptured(p.imageUrl)}
                    id={`scan-gallery-preset-${p.id}`}
                    className="flex flex-col items-center gap-1 p-1 bg-neutral-50/50 rounded-xl hover:border-emerald-300 hover:bg-emerald-50/40 border border-neutral-100 cursor-pointer overflow-hidden group text-neutral-700"
                  >
                    <img
                      src={p.imageUrl}
                      alt={p.display_name}
                      className="w-10 h-10 object-cover rounded-lg group-hover:scale-105 transition"
                    />
                    <span className="text-[9px] font-bold truncate w-full text-center text-neutral-600">{p.display_name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Capture Shutter & Gallery Upload Panel */}
      <div className="bg-white border-t border-neutral-150 py-6 px-6 flex justify-around items-center" id="scanning-controls-panel">
        
        {/* Gallery button */}
        <label className="flex flex-col items-center gap-1.5 hover:text-neutral-900 transition cursor-pointer text-neutral-500" id="btn-scan-upload">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleLocalUpload}
          />
          <div className="w-11 h-11 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center hover:bg-neutral-100 active:scale-95 shadow-2xs transition">
            <Image className="w-5 h-5 text-neutral-600" />
          </div>
          <span className="text-[10px] font-bold text-neutral-600">เลือกรูป</span>
        </label>

        {/* Big Circular Capture Trigger */}
        <button
          onClick={handleCapture}
          disabled={!cameraActive}
          id="btn-capture-shutter"
          className={`w-18 h-18 rounded-full flex items-center justify-center border-4 ${
            cameraActive 
              ? 'border-emerald-500 bg-emerald-500/10 active:scale-90 hover:scale-102 cursor-pointer' 
              : 'border-neutral-200 bg-neutral-50 cursor-not-allowed opacity-30'
          } transition-all duration-150`}
        >
          <div className={`w-13 h-13 rounded-full ${cameraActive ? 'bg-emerald-600' : 'bg-neutral-300'} transition`}></div>
        </button>

        {/* Quick Back Close button */}
        <button
          onClick={onBack}
          id="btn-scan-cancel"
          className="flex flex-col items-center gap-1.5 text-rose-500 hover:text-rose-600 transition cursor-pointer"
        >
          <div className="w-11 h-11 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 hover:bg-rose-100/50 active:scale-95 shadow-2xs transition">
            <ArrowLeft className="w-5 h-5 text-rose-650" />
          </div>
          <span className="text-[10px] font-bold text-rose-700">ยกเลิก</span>
        </button>
      </div>

    </div>
  );
}
