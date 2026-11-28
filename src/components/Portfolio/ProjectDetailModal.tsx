import React, { useState } from 'react';
import { Project } from '../../types';
import { ExternalLink, ArrowLeft, CheckCircle2, Terminal, Code2 } from 'lucide-react';
import { GithubIcon } from '../Navigation/SocialIcons';
import { GraPixDemo } from './GraPixDemo';
import { FlickFeederGame } from './FlickFeederGame';

interface ProjectDetailModalProps {
  project: Project;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose
}) => {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#513229]/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#F4F1E2] border-2 border-[#513229] rounded-2xl shadow-2xl overflow-hidden my-auto text-[#513229]">
        {/* Header Bar */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#D7D4B1] bg-[#FCE6B7]/60">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-xs font-bold text-[#513229] hover:bg-[#F4F1E2] transition-colors px-3 py-1.5 rounded-lg bg-[#F4F1E2]/80 border border-[#513229]/20 shadow-xs"
          >
            <ArrowLeft size={14} /> Back to Desk
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs px-3 py-1 rounded-full font-mono font-bold bg-[#D8EBF9] text-[#513229] border border-[#513229]/30">
              {project.status}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#513229] tracking-tight">
              {project.title}
            </h1>
            <p className="text-base text-[#513229]/80 font-semibold mt-1">
              {project.tagline}
            </p>
          </div>

          <p className="text-[#513229]/90 leading-relaxed text-sm sm:text-base">
            {project.description}
          </p>

          {/* Interactive Demos */}
          {project.id === 'grapix' && <GraPixDemo />}
          {project.id === 'flick-feeder' && <FlickFeederGame />}

          {/* Key Architecture & Engineering Highlights */}
          <div className="bg-[#D8EBF9]/40 border border-[#D7D4B1] rounded-xl p-5 shadow-xs">
            <h3 className="text-sm font-bold text-[#513229] uppercase tracking-wider font-mono flex items-center gap-2 mb-3">
              <CheckCircle2 size={16} className="text-[#513229]" /> Key Engineering Highlights
            </h3>
            <ul className="space-y-2">
              {project.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#513229]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#513229] mt-2 shrink-0"></span>
                  <span className="font-medium">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Stack Tags */}
          <div>
            <h4 className="text-xs font-mono uppercase text-[#513229] font-bold tracking-wider mb-2 flex items-center gap-1.5">
              <Code2 size={14} className="text-[#513229]" /> Technologies & Frameworks
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md text-xs font-mono bg-[#FCE6B7] border border-[#513229]/20 text-[#513229] font-bold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-4 border-t border-[#D7D4B1] flex flex-wrap items-center gap-3">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#513229] hover:bg-[#684136] text-[#F4F1E2] text-xs font-bold transition-colors shadow-sm"
              >
                <GithubIcon size={14} /> View Repository
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
