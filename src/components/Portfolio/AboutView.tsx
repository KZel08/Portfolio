import React from 'react';
import { ArrowLeft, GraduationCap, Award, BrainCircuit, Code, Sparkles } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../../data/staticContent';

interface AboutViewProps {
  onBack: () => void;
  onNavigate: (path: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onBack, onNavigate }) => {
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
            About Kunal Jain
          </span>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto text-sm leading-relaxed">
          <div className="border-b border-[#D7D4B1] pb-5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#513229] tracking-tight">
              Kunal Jain
            </h1>
            <p className="text-[#513229]/80 font-bold text-sm sm:text-base mt-1">
              Software Developer & AI/ML Engineer
            </p>
          </div>

          <div className="space-y-4 text-[#513229]/90 font-normal">
            <p>
              I'm Kunal Jain, a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Chandigarh University (Class of 2027).
            </p>
            <p>
              I am passionate about building practical software solutions, engineering across the full development stack, and discovering how artificial intelligence can reliably automate and enhance workflows.
            </p>
            <p>
              My hands-on experience includes developing systems with <strong>Python, JavaScript/TypeScript, and Java</strong>, experimenting with computer vision and machine learning models, designing relational database schemas, and deploying solutions using Docker and modern cloud platforms.
            </p>
            <p>
              Through independent engineering projects and freelance client work, I focus on turning complex challenges into clean, maintainable, and production-ready applications.
            </p>
          </div>

          {/* Education Box */}
          <div className="bg-[#D8EBF9]/40 border border-[#D7D4B1] rounded-xl p-5 shadow-xs">
            <div className="flex items-center gap-2 text-[#513229] font-bold mb-2">
              <GraduationCap className="text-[#513229]" size={18} />
              <span>Education</span>
            </div>
            <p className="font-bold text-[#513229]">Bachelor of Engineering — Computer Science (AI & ML)</p>
            <p className="text-xs text-[#513229]/70 font-mono mt-0.5">Chandigarh University · Expected Graduation 2027</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['Data Structures & Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks', 'Machine Learning'].map((c) => (
                <span key={c} className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F4F1E2] text-[#513229] font-bold border border-[#513229]/20">
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="bg-[#D7D4B1]/30 border border-[#D7D4B1] rounded-xl p-5 shadow-xs">
            <div className="flex items-center gap-2 text-[#513229] font-bold mb-3">
              <Award className="text-[#513229]" size={18} />
              <span>Verified Certifications</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CERTIFICATIONS_DATA.map((cert) => (
                <div key={cert.title} className="p-2.5 rounded-lg bg-[#F4F1E2] border border-[#513229]/20 shadow-xs">
                  <p className="text-xs font-bold text-[#513229]">{cert.title}</p>
                  <p className="text-[11px] text-[#513229]/70 font-mono mt-0.5">{cert.issuer} · {cert.year}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-[#D7D4B1] flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('/projects')}
              className="px-4 py-2 rounded-lg bg-[#513229] hover:bg-[#684136] text-[#F4F1E2] font-bold text-xs transition-colors shadow-sm"
            >
              Explore Engineering Projects
            </button>
            <button
              onClick={() => onNavigate('/contact')}
              className="px-4 py-2 rounded-lg bg-[#FCE6B7] hover:bg-[#ebd5a7] text-[#513229] text-xs font-bold border border-[#513229]/20 transition-colors shadow-xs"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
