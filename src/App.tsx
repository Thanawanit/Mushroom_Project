import React, { useState, useEffect } from 'react';
import StatusAppBar from './widgets/StatusAppBar';
import BottomNavBar, { TabType } from './widgets/BottomNavBar';
import HomeScreen from './screens/HomeScreen';
import ScanScreen from './screens/ScanScreen';
import ProcessingScreen from './screens/ProcessingScreen';
import ResultScreen from './screens/ResultScreen';
import HistoryScreen from './screens/HistoryScreen';
import SplashScreen from './screens/SplashScreen';
import ErrorScreen, { ErrorType } from './screens/ErrorScreen';
import { MushroomService, PresetCategory, PRESET_MUSHROOMS } from './services/mushroom_service';
import { ScanResult, Prediction } from './models/mushroom';
import { Camera, Shield, X, Sparkles, AlertCircle } from 'lucide-react';

export default function App() {
  // Navigation & Screen Lifecycle states
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [scanningStage, setScanningStage] = useState<'idle' | 'camera' | 'processing' | 'result' | 'history-detail' | 'error'>('idle');

  // Error diagnostic configurations
  const [errorType, setErrorType] = useState<ErrorType>('no_mushroom_found');
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Permission Prompt system
  const [showPermissionDialog, setShowPermissionDialog] = useState<boolean>(false);

  // Micro-Android Toast State
  const [toastMessage, setToastMessage] = useState<string>('');

  // Interactive core data states
  const [activeCapturedImage, setActiveCapturedImage] = useState<string>('');
  const [activeScanResult, setActiveScanResult] = useState<ScanResult | null>(null);
  const [history, setHistory] = useState<ScanResult[]>([]);

  // Syncing browser local storage records on boot
  useEffect(() => {
    const loaded = MushroomService.loadHistory();
    setHistory(loaded);
  }, []);

  // Dismiss Toast helper
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage('');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Orchestrator: Triggered when image captures or selected via gallery
  const handleMushroomProcessing = async (imageUrl: string, presetId?: string) => {
    setActiveCapturedImage(imageUrl);
    setScanningStage('processing');

    try {
      // Fetch mock predictions with natural delay
      const predictions = await MushroomService.predictImage(imageUrl, presetId);
      const mainMatch = predictions[0];

      // Add logical trigger: if user uploads a nonsensical mock photo (e.g. non-mushroom base64 placeholders or random ones),
      // we can simulate an occasional failed detection error for testing.
      if (imageUrl.includes("simulate-failure")) {
        throw new Error("Mushroom detection failed: low structural match.");
      }

      const newResult: ScanResult = {
        id: `scan-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        timestamp: Date.now(),
        imageUrl: imageUrl,
        predictions: predictions,
        primaryMushroom: mainMatch
      };

      // Save to disk and state
      const updatedHistory = MushroomService.saveHistory(newResult);
      setHistory(updatedHistory);
      setActiveScanResult(newResult);
      setScanningStage('result');
    } catch (err) {
      console.error("Scanning inference failed:", err);
      setErrorType('no_mushroom_found');
      setErrorMessage('ระบบไม่สามารถสกัดลักษณะและพิกัดเด่นของหมวกเห็ดจากภาพถ่ายนี้ได้ชัดเจน กรุณาลองอัปเดตมุมมองหรือขยับกล้องใหม่อีกครั้ง');
      setScanningStage('error');
    }
  };

  // Preset quick analysis launcher
  const handleSelectPreset = (preset: PresetCategory) => {
    handleMushroomProcessing(preset.imageUrl, preset.id);
  };

  // Local file picker processing helper
  const handleLocalImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          handleMushroomProcessing(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Open direct webcam preview
  const handleStartCamera = () => {
    setShowPermissionDialog(true);
  };

  // Permission resolution handlers
  const handleGrantPermission = (isTemporary: boolean) => {
    setShowPermissionDialog(false);
    setActiveTab('scan');
    setScanningStage('camera');
    if (isTemporary) {
      setToastMessage('⏳ ได้รับการอนุญาตใช้งานกล้องถ่ายภาพ "เฉพาะครั้งนี้เท่านั้น"');
    } else {
      setToastMessage('✅ อนุญาตการใช้สิทธิ์กล้องวิดีโอแบบถาวรเรียบร้อย');
    }
  };

  const handleDenyPermission = () => {
    setShowPermissionDialog(false);
    setErrorType('camera_denied');
    setErrorMessage('คุณปฏิเสธการเข้าถึงฮาร์ดแวร์กล้องถ่ายรูปของอุปกรณ์ ทำให้ไม่สามารถเปิดใช้ระบบสแกนวิดีโอแบบสด (Real-time Video Feed) ได้ในขณะนี้');
    setScanningStage('error');
  };

  // Simulator for empty history to generate mock entry on-the-fly!
  const handleAddMockScan = () => {
    if (PRESET_MUSHROOMS.length === 0) return;
    
    // Choose a random preset category
    const randomPreset = PRESET_MUSHROOMS[Math.floor(Math.random() * PRESET_MUSHROOMS.length)];
    const mockId = `scan-mock-${Date.now()}`;
    const mockResult: ScanResult = {
      id: mockId,
      timestamp: Date.now() - Math.floor(Math.random() * 86400000 * 3), // within last 3 days
      imageUrl: randomPreset.imageUrl,
      predictions: randomPreset.predictions,
      primaryMushroom: randomPreset.predictions[0]
    };

    const updated = MushroomService.saveHistory(mockResult);
    setHistory(updated);
    setToastMessage(`✨ จำลองสแกนสำเร็จ: บันทึกข้อมูล "${randomPreset.predictions[0].display_name}" ลงในประวัติแล้ว`);
  };

  // Delete individual item from history
  const handleDeleteItem = (id: string) => {
    const updated = MushroomService.deleteHistoryItem(id);
    setHistory(updated);
    setToastMessage('ลบข้อมูลการสแกนออกจากประวัติเครื่องสำเร็จ');
    
    // If active result being viewed was deleted, fallback
    if (activeScanResult?.id === id) {
      setActiveScanResult(null);
      setScanningStage('idle');
    }
  };

  // Clear all scanning registers
  const handleClearAllHistory = () => {
    if (window.confirm("ยืนยันที่จะลบประวัติการสแกนทั้งหมดในเครื่อง? การดำเนินงานนี้ลบภาพถ่ายและไม่สามารถย้อนกลับได้")) {
      const updated = MushroomService.clearHistory();
      setHistory(updated);
      setActiveScanResult(null);
      setScanningStage('idle');
      setToastMessage('🗑️ ล้างประวัติการจำแนกประเภทเห็ดทั้งหมดเรียบร้อยแล้ว');
    }
  };

  // Look history item details
  const handleViewHistoryItemDetail = (item: ScanResult) => {
    setActiveScanResult(item);
    setScanningStage('history-detail');
  };

  // Navbar bottom clicking redirect handler
  const handleTabChange = (tabId: TabType) => {
    if (tabId === 'scan') {
      setShowPermissionDialog(true);
    } else {
      setActiveTab(tabId);
      setScanningStage('idle');
    }
  };

  // Render active mobile view inside the wrapper chassis
  const renderViewBody = () => {
    if (scanningStage === 'error') {
      return (
        <ErrorScreen
          errorType={errorType}
          errorMessage={errorMessage}
          onRetry={() => {
            setScanningStage('idle');
            setShowPermissionDialog(true);
          }}
          onGoHome={() => {
            setActiveTab('home');
            setScanningStage('idle');
          }}
        />
      );
    }

    // If scanning is active, override traditional tab routing for viewport immersion
    if (activeTab === 'scan' && scanningStage === 'camera') {
      return (
        <ScanScreen
          onBack={() => {
            setActiveTab('home');
            setScanningStage('idle');
          }}
          onCaptured={(imgUrl) => handleMushroomProcessing(imgUrl)}
        />
      );
    }

    if (scanningStage === 'processing') {
      return <ProcessingScreen imageUrl={activeCapturedImage} />;
    }

    if ((scanningStage === 'result' || scanningStage === 'history-detail') && activeScanResult) {
      return (
        <ResultScreen
          scanResult={activeScanResult}
          onScanAgain={() => {
            setShowPermissionDialog(true);
          }}
        />
      );
    }

    // Classic Navigation views
    switch (activeTab) {
      case 'history':
        return (
          <HistoryScreen
            history={history}
            onSelectItem={handleViewHistoryItemDetail}
            onDeleteItem={handleDeleteItem}
            onClearAll={handleClearAllHistory}
            onMockAddScan={handleAddMockScan}
          />
        );
      case 'home':
      default:
        return (
          <HomeScreen
            onStartCamera={handleStartCamera}
            onSelectLocalImage={handleLocalImageSelect}
            onSelectPreset={handleSelectPreset}
            history={history}
            onViewHistoryItem={handleViewHistoryItemDetail}
            onClearHistory={handleClearAllHistory}
          />
        );
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-100/70 flex flex-col md:py-6 items-center justify-center font-sans relative" id="app-viewport">
      
      {/* Decorative desktop premium background effects */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-emerald-600/5 rounded-full blur-3xl pointer-events-none hidden md:block"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-slate-500/5 rounded-full blur-3xl pointer-events-none hidden md:block"></div>

      {/* Main Material 3 Mobile Chassis Container */}
      <div 
        id="phone-frame"
        className="w-full max-w-sm h-screen md:h-[830px] bg-white flex flex-col overflow-hidden relative md:rounded-[48px] md:border-[10px] md:border-white md:shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
      >
        {showSplash ? (
          <SplashScreen onComplete={() => setShowSplash(false)} />
        ) : (
          <>
            {/* Android top physical status bar mockup */}
            <StatusAppBar />

            {/* Scrollable central content arena */}
            <div className="flex-1 flex flex-col overflow-hidden relative bg-white" id="screens-viewport">
              {renderViewBody()}

              {/* High-Fidelity Custom Permission Request Dialog (Material 3 Bottom-Sheet style) */}
              {showPermissionDialog && (
                <div 
                  className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-end justify-center p-3 animate-fade-in"
                  id="permission-dialog-overlay"
                >
                  <div 
                    className="w-full bg-white border border-neutral-150 rounded-[32px] p-5 shadow-xl flex flex-col gap-4 text-neutral-800 animate-slide-up"
                    id="permission-dialog-box"
                  >
                    {/* Header bar and Close action */}
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-[10px] font-mono tracking-wider">
                        <Shield className="w-4 h-4" />
                        <span>SECURITY PRIVACY CONTROL</span>
                      </div>
                      <button 
                        onClick={() => setShowPermissionDialog(false)}
                        className="p-1 rounded-full bg-slate-50 hover:bg-slate-100 border border-neutral-200 text-neutral-400 hover:text-neutral-750 transition cursor-pointer"
                        title="ปิดหน้าต่างสิทธิ์"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Permission body text */}
                    <div className="space-y-2">
                      <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center border border-emerald-100 text-emerald-600">
                        <Camera className="w-6 h-6" />
                      </div>
                      <h3 className="text-sm font-black text-neutral-800 leading-snug">
                        อนุญาตให้ "Mushroom AI" เข้าถึงฮาร์ดแวร์กล้องถ่ายรูป?
                      </h3>
                      <p className="text-[11px] text-neutral-550 leading-relaxed">
                        แอปพลิเคชันต้องการสิทธิ์เปิดเซนเซอร์กล้องวิดีโอเพื่อวิเคราะห์ประเภทและแยกแยะเห็ดพิษกลุ่มมีพิษได้แบบเรียลไทม์ 
                        โดยรูปภาพจะประมวลผลบนเครื่องของคุณแบบออฟไลน์ทั้งหมดเพื่อสุขอนามัยและความปลอดภัยสูงสุด
                      </p>
                    </div>

                    {/* M3 Primary stacked buttons */}
                    <div className="flex flex-col gap-1.5 pt-2">
                      <button
                        onClick={() => handleGrantPermission(false)}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 rounded-2xl transition active:scale-98 cursor-pointer text-center shadow-xs"
                        id="btn-permission-always"
                      >
                        ขณะใช้แอป (Allow while using app)
                      </button>
                      
                      <button
                        onClick={() => handleGrantPermission(true)}
                        className="w-full bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border border-neutral-200 text-xs font-bold py-2.5 rounded-2xl transition active:scale-98 cursor-pointer text-center"
                        id="btn-permission-once"
                      >
                        เฉพาะครั้งนี้เท่านั้น (Only this time)
                      </button>

                      <button
                        onClick={handleDenyPermission}
                        className="w-full bg-rose-50 hover:bg-rose-100/70 text-rose-650 font-bold border border-rose-100 text-xs py-2.5 rounded-2xl transition active:scale-98 cursor-pointer text-center mt-1"
                        id="btn-permission-deny"
                      >
                        ปฏิเสธสิทธิ์เข้าถึง (Don't allow)
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Android Custom System-level Toast Notification banner */}
              {toastMessage && (
                <div 
                  className="absolute bottom-20 inset-x-5 z-40 bg-emerald-50/95 border border-emerald-150 shadow-md px-4 py-2.5 rounded-2xl text-[10px] text-emerald-800 flex items-center gap-2.5 animate-slide-up backdrop-blur-md"
                  id="system-toast-banner"
                >
                  <AlertCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="leading-tight font-bold">{toastMessage}</span>
                </div>
              )}

            </div>

            {/* Dynamic Android bottom soft button controls */}
            {scanningStage !== 'camera' && scanningStage !== 'processing' && (
              <BottomNavBar
                activeTab={activeTab}
                onChangeTab={handleTabChange}
              />
            )}
            
            {/* Soft Home indicator pill line at bottom most of mockup device */}
            <div className="w-full bg-white py-1.5 flex justify-center items-center pointer-events-none select-none rounded-b-[38px] border-t border-neutral-100 hidden md:flex">
              <div className="w-32 h-1 bg-neutral-200 rounded-full"></div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
