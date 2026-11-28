import React from 'react';
import { ArrowLeft, Calendar, CheckCircle2 } from 'lucide-react';

interface ExperienceViewProps {
  onBack: () => void;
  onNavigate: (path: string) => void;
}

export const ExperienceView: React.FC<ExperienceViewProps> = ({ onBack }) => {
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
            Work History
          </span>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#513229] tracking-tight">
              Experience & Engagements
            </h1>
            <p className="text-[#513229]/80 text-xs sm:text-sm mt-1 font-medium">
              Applied engineering experience across software projects and freelance delivery.
            </p>
          </div>

          <div className="relative border-l-2 border-[#513229] pl-5 ml-2 space-y-8">
            <div className="relative">
              <div className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-[#513229] border-4 border-[#F4F1E2]"></div>
              <div className="bg-[#D8EBF9]/30 border border-[#D7D4B1] rounded-xl p-5 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <h3 className="text-base font-bold text-[#513229]">Freelance Web & Software Development</h3>
                  <span className="text-xs font-mono text-[#513229]/70 flex items-center gap-1 font-semibold">
                    <Calendar size={13} /> 2023 — Present
                  </span>
                </div>
                <p className="text-xs text-[#513229] font-mono font-bold mb-3">Independent Contractor</p>
                <p className="text-xs sm:text-sm text-[#513229]/90 leading-relaxed mb-4">
                  Delivered custom web applications and utility tools for private clients, translating vague business workflows into robust technical specifications and working software.
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-[#513229]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#513229] shrink-0 mt-0.5" />
                    <span>Engaged with stakeholders to gather product requirements, scope milestones, and write specifications.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#513229] shrink-0 mt-0.5" />
                    <span>Built responsive frontend interfaces and secure backend API endpoints with TypeScript and Python.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#513229] shrink-0 mt-0.5" />
                    <span>Configured production deployments, managed domain DNS, SSL certificates, and database backups.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
