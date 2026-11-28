import React, { useRef, useState, useMemo } from 'react';
import { PlacedNote } from '../../types';

interface StickyNoteItemProps {
  note: PlacedNote;
  isHovered: boolean;
  isSelected: boolean;
  onClick: (note: PlacedNote) => void;
  onHover: (id: string | null) => void;
}

export const StickyNoteItem: React.FC<StickyNoteItemProps> = ({
  note,
  isHovered,
  isSelected,
  onClick,
  onHover
}) => {
  // Paper fold/pin effect styling
  return (
    <div
      onClick={() => onClick(note)}
      onMouseEnter={() => onHover(note.id)}
      onMouseLeave={() => onHover(null)}
      style={{
        left: `${note.x * 100}%`,
        top: `${note.y * 100}%`,
        transform: `translate(-50%, -50%) rotate(${note.rotation}deg) ${isHovered ? 'scale(1.08) translateY(-4px)' : 'scale(1)'}`,
        backgroundColor: note.color,
        zIndex: isSelected ? 40 : isHovered ? 30 : 10,
        boxShadow: isHovered
          ? '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.4)'
          : '0 8px 16px -4px rgba(0, 0, 0, 0.35), 0 4px 6px -4px rgba(0, 0, 0, 0.25)'
      }}
      className={`absolute w-32 sm:w-36 md:w-40 h-32 sm:h-36 md:h-40 p-3 flex flex-col justify-between cursor-pointer select-none transition-all duration-300 ease-out rounded-[2px] group text-zinc-900 border-t border-white/40`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(note);
        }
      }}
      aria-label={`Open note for ${note.title}: ${note.description}`}
    >
      {/* Push-pin graphic */}
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-red-600 border border-red-800 shadow-md flex items-center justify-center">
        <div className="w-1 h-1 rounded-full bg-white/70"></div>
      </div>

      {/* Note Header / Title */}
      <div className="mt-1">
        <div className="flex items-center justify-between border-b border-black/10 pb-1">
          <span className="font-handwriting text-lg sm:text-xl font-bold tracking-tight text-zinc-950 uppercase leading-none">
            {note.title}
          </span>
          <span className="text-[10px] font-mono text-zinc-700/80 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
            ↗
          </span>
        </div>
        <p className="font-handwriting text-sm sm:text-base text-zinc-800 leading-snug mt-1.5 line-clamp-3">
          {note.description}
        </p>
      </div>

      {/* Footer hint */}
      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-700/70 border-t border-black/10 pt-1">
        <span>Click to open</span>
        <span className="text-zinc-500 font-bold">Kunal</span>
      </div>
    </div>
  );
};
