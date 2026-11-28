import React from 'react';

interface WorkspaceProps {
  children?: React.ReactNode;
}

export const WorkspaceBackground: React.FC<WorkspaceProps> = ({ children }) => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0d0c0b] flex items-center justify-center select-none">
      {/* Ambient background glow matching warm desk lighting */}
      <div className="absolute inset-0 bg-radial from-amber-600/10 via-transparent to-black pointer-events-none"></div>

      {/* Workspace photograph container maintaining exact aspect ratio */}
      <div className="relative w-full max-w-[1700px] h-full max-h-[960px] flex items-center justify-center">
        <img
          src="/images/workspace-bg.png"
          alt="Kunal's Developer Desk Workspace"
          className="w-full h-full object-contain filter contrast-[1.03] brightness-[0.98] transition-all duration-700"
          draggable={false}
        />

        {/* Interactive Sticky Note Overlay Layer directly over Corkboard */}
        <div className="absolute inset-0">
          {children}
        </div>
      </div>
    </div>
  );
};
