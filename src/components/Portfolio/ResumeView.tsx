import React from 'react';
import { ArrowLeft, Download } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../../data/staticContent';

interface ResumeViewProps {
  onBack: () => void;
}

export const ResumeView: React.FC<ResumeViewProps> = ({ onBack }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#513229]/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#F4F1E2] border-2 border-[#513229] rounded-2xl shadow-2xl overflow-hidden my-auto text-[#513229]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#D7D4B1] bg-[#FCE6B7]/60">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-bold text-[#513229] hover:bg-[#F4F1E2] transition-colors px-3 py-1.5 rounded-lg bg-[#F4F1E2]/80 border border-[#513229]/20 shadow-xs"
          >
            <ArrowLeft size={14} /> Back to Desk
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#513229] hover:bg-[#684136] text-[#F4F1E2] font-bold text-xs transition-colors shadow-sm cursor-pointer"
            >
              <Download size={14} /> Download / Print CV
            </button>
          </div>
        </div>

        {/* Resume Paper Layout */}
        <div className="p-6 sm:p-10 space-y-6 max-h-[80vh] overflow-y-auto bg-[#D7D4B1]/20">
          <div className="bg-[#F4F1E2] border-2 border-[#513229]/30 p-6 sm:p-8 rounded-xl shadow-md space-y-6">
            {/* Header info */}
            <div className="border-b-2 border-[#513229]/20 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-[#513229] tracking-tight">Kunal Jain</h1>
                <p className="text-sm font-bold text-[#513229]/80 mt-0.5">Software Developer · AI & ML Engineer</p>
                <p className="text-xs text-[#513229]/70 font-mono mt-1 font-semibold">jainkunal2790@gmail.com · +91-8209771947 · Chandigarh / Lucknow, India</p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-mono font-bold text-[#513229]">
                <a href="https://github.com/KZel08" target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded bg-[#D8EBF9] border border-[#513229]/20 hover:bg-[#c3e3fa]">
                  GitHub: @KZel08
                </a>
                <a href="https://www.linkedin.com/in/jkunal08?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded bg-[#FCE6B7] border border-[#513229]/20 hover:bg-[#ebd5a7]">
                  LinkedIn: /in/jkunal08
                </a>
              </div>
            </div>

            {/* Profile Summary */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase text-[#513229]/70 tracking-wider mb-2">Executive Summary</h2>
              <p className="text-xs sm:text-sm text-[#513229] leading-relaxed font-medium">
                Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at Chandigarh University. Proven experience developing software applications using Python, JavaScript, TypeScript, and Java. Experienced with computer vision image restoration, interactive game engines, and full-stack API development.
              </p>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase text-[#513229]/70 tracking-wider mb-2">Education</h2>
              <div className="space-y-1">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-sm font-bold text-[#513229]">Chandigarh University</h3>
                  <span className="text-xs font-mono text-[#513229]/70 font-bold">2023 — 2027 (Expected)</span>
                </div>
                <p className="text-xs font-bold text-[#513229]">Bachelor of Engineering in Computer Science & Engineering (AI & ML)</p>
                <p className="text-xs text-[#513229]/80 mt-1 font-medium">Core: Data Structures, Operating Systems, Database Management Systems, Machine Learning</p>
              </div>
            </div>

            {/* Key Technical Projects */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase text-[#513229]/70 tracking-wider mb-3">Key Software Projects</h2>
              <div className="space-y-4">
                <div className="border-l-3 border-[#513229] pl-3">
                  <h4 className="text-xs sm:text-sm font-bold text-[#513229]">GraPix — AI Image Restoration Studio</h4>
                  <p className="text-[11px] font-mono text-[#513229]/70 font-bold">Python, OpenCV, Gradio, NumPy, Pillow, PyTorch</p>
                  <p className="text-xs text-[#513229] mt-1 font-medium">
                    Developed a modular image restoration platform with 6 processing pipelines (denoising, super-resolution, inpainting, deblurring). Evaluated quantitative output quality using PSNR and SSIM benchmark standards.
                  </p>
                </div>

                <div className="border-l-3 border-[#513229] pl-3">
                  <h4 className="text-xs sm:text-sm font-bold text-[#513229]">Flick Feeder — Retro Arcade Web Game</h4>
                  <p className="text-[11px] font-mono text-[#513229]/70 font-bold">HTML5 Canvas, TypeScript, Web Audio API</p>
                  <p className="text-xs text-[#513229] mt-1 font-medium">
                    Engineered browser-based arcade game utilizing custom 60FPS physics loop, directional flick gestures, dynamic target trajectory mapping, and mobile touch compatibility.
                  </p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase text-[#513229]/70 tracking-wider mb-2">Certifications & Accreditations</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {CERTIFICATIONS_DATA.map((c) => (
                  <div key={c.title} className="p-2.5 rounded bg-[#FCE6B7]/50 border border-[#513229]/20 shadow-2xs">
                    <span className="font-bold text-[#513229]">{c.title}</span>
                    <span className="text-[#513229]/70 font-mono block text-[11px] font-semibold">{c.issuer} ({c.year})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
