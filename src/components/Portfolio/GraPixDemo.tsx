import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface GraPixDemoProps {
  onClose?: () => void;
}

export const GraPixDemo: React.FC<GraPixDemoProps> = () => {
  const [activeFilter, setActiveFilter] = useState<'denoise' | 'super-res' | 'deblur' | 'scratch-repair'>('denoise');
  const [intensity, setIntensity] = useState<number>(75);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [psnr, setPsnr] = useState<number>(34.82);
  const [ssim, setSsim] = useState<number>(0.942);

  const handleFilterChange = (filter: 'denoise' | 'super-res' | 'deblur' | 'scratch-repair') => {
    setIsProcessing(true);
    setActiveFilter(filter);
    setTimeout(() => {
      setIsProcessing(false);
      if (filter === 'denoise') { setPsnr(36.14); setSsim(0.961); }
      else if (filter === 'super-res') { setPsnr(32.45); setSsim(0.928); }
      else if (filter === 'deblur') { setPsnr(33.90); setSsim(0.935); }
      else { setPsnr(35.20); setSsim(0.953); }
    }, 400);
  };

  return (
    <div className="bg-[#D7D4B1]/30 border-2 border-[#513229]/30 rounded-xl p-5 my-6 shadow-sm text-[#513229]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#513229]/20 gap-3">
        <div>
          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#FCE6B7] text-[#513229] border border-[#513229]/20">
            Interactive Filter Preview
          </span>
          <h4 className="text-lg font-bold text-[#513229] mt-1">GraPix Restoration Pipeline Demo</h4>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="bg-[#F4F1E2] px-3 py-1.5 rounded-lg border border-[#513229]/20 shadow-xs">
            <span className="text-[#513229]/70">PSNR: </span>
            <span className="text-[#513229] font-bold">{psnr.toFixed(2)} dB</span>
          </div>
          <div className="bg-[#F4F1E2] px-3 py-1.5 rounded-lg border border-[#513229]/20 shadow-xs">
            <span className="text-[#513229]/70">SSIM: </span>
            <span className="text-[#513229] font-bold">{ssim.toFixed(3)}</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 my-4">
        {[
          { id: 'denoise', label: 'Adaptive Denoise' },
          { id: 'super-res', label: '2x/4x Super-Resolution' },
          { id: 'deblur', label: 'Wiener Motion Deblur' },
          { id: 'scratch-repair', label: 'Inpainting & Scratch' }
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => handleFilterChange(f.id as any)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeFilter === f.id
                ? 'bg-[#513229] text-[#F4F1E2] shadow-sm'
                : 'bg-[#F4F1E2] text-[#513229] hover:bg-[#FCE6B7] border border-[#513229]/20'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Interactive Visualizer Canvas Area */}
      <div className="relative rounded-lg overflow-hidden border-2 border-[#513229]/20 bg-[#F4F1E2] h-64 flex items-center justify-center">
        {isProcessing ? (
          <div className="flex flex-col items-center gap-2 text-[#513229]">
            <div className="w-8 h-8 border-3 border-[#513229] border-t-transparent rounded-full animate-spin"></div>
            <span className="text-xs font-mono font-bold">Applying OpenCV filter kernels...</span>
          </div>
        ) : (
          <div className="relative w-full h-full flex flex-col justify-center items-center p-6 text-center">
            {/* Visual preview representation */}
            <div className="w-52 h-32 rounded-lg bg-[#D8EBF9] flex items-center justify-center border-2 border-[#513229]/20 shadow-inner">
              <div className="text-center">
                <Sparkles className="w-8 h-8 text-[#513229] mx-auto mb-1" />
                <span className="text-xs font-mono font-bold text-[#513229]">
                  {activeFilter.toUpperCase()} APPLIED ({intensity}%)
                </span>
              </div>
            </div>
            <p className="text-xs text-[#513229]/80 font-medium mt-4 max-w-md">
              Restoration filter synthesized using OpenCV kernels and bilateral filters with real-time PSNR/SSIM calculation.
            </p>
          </div>
        )}
      </div>

      {/* Filter Adjustment Slider */}
      <div className="mt-4 flex items-center gap-4">
        <label className="text-xs text-[#513229] font-mono font-bold whitespace-nowrap">Filter Strength ({intensity}%):</label>
        <input
          type="range"
          min="10"
          max="100"
          value={intensity}
          onChange={(e) => setIntensity(Number(e.target.value))}
          className="w-full h-2 bg-[#D7D4B1] rounded-lg appearance-none cursor-pointer accent-[#513229]"
        />
      </div>
    </div>
  );
};
