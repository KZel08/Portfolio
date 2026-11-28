import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { SKILLS_DATA } from '../../data/staticContent';

interface SkillsViewProps {
  onBack: () => void;
  onNavigate: (path: string) => void;
}

export const SkillsView: React.FC<SkillsViewProps> = ({ onBack }) => {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#513229]/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#F4F1E2] border-2 border-[#513229] rounded-2xl shadow-2xl overflow-hidden my-auto text-[#513229]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#D7D4B1] bg-[#FCE6B7]/60">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-bold text-[#513229] hover:bg-[#F4F1E2] transition-colors px-3 py-1.5 rounded-lg bg-[#F4F1E2]/80 border border-[#513229]/20 shadow-xs"
          >
            <ArrowLeft size={14} /> Back to Desk
          </button>
          <span className="text-xs font-mono font-bold text-[#513229] bg-[#D8EBF9] px-2.5 py-1 rounded-full border border-[#513229]/30">
            Technical Competencies
          </span>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#513229] tracking-tight">
              Technical Skills & Proficiencies
            </h1>
            <p className="text-[#513229]/80 text-xs sm:text-sm mt-1 font-medium">
              Honest and accurate breakdown of technologies based on actual project implementations.
            </p>
          </div>

          <div className="divide-y divide-[#D7D4B1] border-2 border-[#513229]/20 rounded-xl overflow-hidden bg-[#F4F1E2]">
            {SKILLS_DATA.map((item) => (
              <div key={item.category} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#D8EBF9]/30 transition-colors">
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#513229]/70 tracking-wider font-bold">
                    {item.category}
                  </span>
                  <p className="text-sm font-bold text-[#513229] mt-0.5">{item.skill}</p>
                </div>
                <div className="self-start sm:self-center">
                  <span className="text-xs px-3 py-1 rounded-full border border-[#513229]/30 font-mono font-bold bg-[#FCE6B7] text-[#513229]">
                    {item.level}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#D7D4B1]/40 border border-[#513229]/20 rounded-xl p-4 text-xs text-[#513229] font-medium leading-relaxed">
            <span className="font-bold text-[#513229]">Engineering Philosophy:</span> I prioritize writing readable, well-tested code, understanding the theoretical foundations of models before applying them, and architecting scalable backend APIs.
          </div>
        </div>
      </div>
    </div>
  );
};
