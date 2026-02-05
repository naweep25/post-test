
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const App = () => {
  // Steps: 1 (Q1), 2 (Q2), 3 (Q3), 4 (Final Success)
  const [step, setStep] = useState(1);
  const [noCount, setNoCount] = useState(0);
  const [q2NoCount, setQ2NoCount] = useState(0);
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);
  const [showQ3Hint, setShowQ3Hint] = useState(false);
  const [modalMessage, setModalMessage] = useState<{ text: string, type: 'info' | 'error' | 'success' } | null>(null);

  // Question 2 Messages for "No" clicks
  const q2NoMessages = [
    "ลองคิดดูใหม่อีกที",
    "มั่นใจในคำตอบใช่ไหม",
    "ดูเหมือนคุณเลือกคำตอบไม่ถูกต้อง",
    "ลองเลือกใหม่อีกที!",
    "ไปเลือก \"ใช่\""
  ];

  const handleNoClickQ1 = () => {
    if (noCount < 10) {
      setNoCount(prev => prev + 1);
    }
  };

  const handleYesClickQ1 = () => {
    setStep(2);
    setNoCount(0);
  };

  const handleNoClickQ2 = () => {
    if (q2NoCount < 5) {
      setModalMessage({ text: q2NoMessages[q2NoCount], type: 'info' });
      setQ2NoCount(prev => prev + 1);
    }
  };

  const handleYesClickQ2 = () => {
    setStep(3);
  };

  const handleNumberClickQ3 = (num: number) => {
    if (!selectedNumbers.includes(num)) {
      const nextSelected = [...selectedNumbers, num];
      setSelectedNumbers(nextSelected);
      
      if (nextSelected.length < 10) {
        setShowQ3Hint(true);
      } else {
        setShowQ3Hint(false);
        setModalMessage({ text: "คุณให้คะแนนพี่นาวี 55/55 คะแนน ขอบคุณสำหรับการประเมิน", type: 'success' });
      }
    }
  };

  // Logic for Q1 button sizes and positions
  const yesScaleQ1 = 1 + (noCount * 0.5);
  let noScaleQ1 = 1;
  let noTranslateXQ1 = 0;

  if (noCount <= 3) {
    noScaleQ1 = 1 - (noCount * 0.12);
  } else {
    noScaleQ1 = 1 - (3 * 0.12);
    noTranslateXQ1 = (noCount - 3) * 60;
  }

  const isNoVisibleQ1 = noCount < 10;
  const isNoVisibleQ2 = q2NoCount < 5;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-sans text-slate-800 overflow-x-hidden">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-10 flex flex-col items-center text-center space-y-12 transition-all duration-500 min-h-[550px] justify-center">
        
        {step === 1 && (
          <div className="w-full space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-4">
              <h2 className="text-sm font-medium uppercase tracking-widest text-slate-400">แบบสอบถาม (1/3)</h2>
              <h1 className="text-3xl font-bold text-slate-900 leading-tight">
                พี่วี หน้าตาดี จิตใจดี นิสัยดี
              </h1>
              <p className="text-slate-500 text-sm">กรุณาให้ข้อมูลตามความเป็นจริง</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 min-h-[200px] w-full relative">
              <button
                onClick={handleYesClickQ1}
                style={{ transform: `scale(${yesScaleQ1})` }}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 transition-all duration-300 active:scale-95 z-20"
              >
                ใช่
              </button>

              {isNoVisibleQ1 && (
                <button
                  onClick={handleNoClickQ1}
                  style={{ 
                    transform: `scale(${noScaleQ1}) translateX(${noTranslateXQ1}px)`,
                  }}
                  className="px-8 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium rounded-2xl transition-all duration-300 origin-center whitespace-nowrap z-10"
                >
                  ไม่
                </button>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="w-full space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-4">
              <h2 className="text-sm font-medium uppercase tracking-widest text-slate-400">แบบสอบถาม (2/3)</h2>
              <h1 className="text-3xl font-bold text-slate-900 leading-tight">
                พี่วีสามารถสอนได้อย่างมีประสิทธิภาพสูงสุด
              </h1>
              <p className="text-slate-500 text-sm">เลือกคำตอบที่คุณคิดว่าเหมาะสมที่สุด</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 min-h-[200px] w-full relative">
              <button
                onClick={handleYesClickQ2}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 transition-all duration-300 active:scale-95 z-20"
              >
                ใช่
              </button>

              {isNoVisibleQ2 && (
                <button
                  onClick={handleNoClickQ2}
                  className="px-8 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium rounded-2xl transition-all duration-300 active:scale-95 z-10"
                >
                  ไม่
                </button>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-4">
              <h2 className="text-sm font-medium uppercase tracking-widest text-slate-400">แบบสอบถาม (3/3)</h2>
              <h1 className="text-2xl font-bold text-slate-900 leading-tight">
                คุณพอใจในพี่นาวีมากน้อยเท่าไหร่
              </h1>
              <p className="text-slate-500 text-sm">เลือกคะแนนของคุณ (1-10)</p>
            </div>

            <div className="grid grid-cols-5 gap-3 w-full max-w-xs mx-auto">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <button
                  key={num}
                  onClick={() => handleNumberClickQ3(num)}
                  className={`aspect-square flex items-center justify-center rounded-xl text-lg font-bold transition-all duration-300 ${
                    selectedNumbers.includes(num)
                      ? 'bg-indigo-600 text-white scale-90 shadow-inner'
                      : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
            
            <div className="min-h-[24px]">
               {showQ3Hint && (
                 <p className="text-red-500 text-sm font-bold animate-pulse">
                   กรุณาเลือกเพิ่มเติม
                 </p>
               )}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="w-full space-y-6 animate-in fade-in zoom-in duration-700 py-10">
            <div className="w-24 h-24 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">ขอบคุณมาก!</h1>
            <p className="text-slate-500 text-lg">คุณได้ทำแบบทดสอบเสร็จสิ้นแล้ว<br/>ความคิดเห็นของคุณมีค่ามากสำหรับเรา</p>
            <button
              onClick={() => {
                setStep(1);
                setNoCount(0);
                setQ2NoCount(0);
                setSelectedNumbers([]);
                setShowQ3Hint(false);
              }}
              className="mt-8 px-10 py-3 bg-slate-900 text-white rounded-2xl font-semibold hover:bg-slate-800 transition-all active:scale-95"
            >
              เริ่มทำใหม่อีกครั้ง
            </button>
          </div>
        )}
      </div>

      {/* POPUP MODAL FOR MESSAGES */}
      {modalMessage && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-3xl p-10 max-w-sm w-full shadow-2xl animate-in fade-in zoom-in duration-300 text-center border border-slate-100">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${
              modalMessage.type === 'error' ? 'bg-red-50 text-red-500' : 
              modalMessage.type === 'success' ? 'bg-green-50 text-green-600' : 
              'bg-amber-50 text-amber-500'
            }`}>
              {modalMessage.type === 'error' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : modalMessage.type === 'success' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              )}
            </div>
            <h3 className={`text-xl font-bold mb-6 ${modalMessage.type === 'error' ? 'text-red-600' : 'text-slate-900'}`}>
              {modalMessage.text}
            </h3>
            <button
              onClick={() => {
                const isFinal = modalMessage.type === 'success';
                setModalMessage(null);
                if (isFinal) setStep(4);
              }}
              className={`w-full py-3 text-white rounded-xl font-medium transition-all shadow-lg ${
                modalMessage.type === 'error' ? 'bg-red-500 hover:bg-red-600 shadow-red-100' : 
                modalMessage.type === 'success' ? 'bg-green-600 hover:bg-green-700 shadow-green-100' :
                'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100'
              }`}
            >
              ตกลง
            </button>
          </div>
        </div>
      )}

      <footer className="mt-12 text-slate-400 text-xs text-center">
        <p>Design for P'Vee - Interactive Assessment Series</p>
        <p className="mt-1 opacity-50">© 2025 Minimalist UI Studio</p>
      </footer>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
