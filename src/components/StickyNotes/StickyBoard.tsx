import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { StickyNote, PlacedNote } from '../../types';
import { StickyNoteItem } from './StickyNoteItem';

interface StickyBoardProps {
  notes: StickyNote[];
  onSelectNote: (note: StickyNote) => void;
  shuffleKey: number;
}

export const StickyBoard: React.FC<StickyBoardProps> = ({
  notes,
  onSelectNote,
  shuffleKey
}) => {
  const [hoveredNoteId, setHoveredNoteId] = useState<string | null>(null);
  const [selectedNote, setSelectedNote] = useState<PlacedNote | null>(null);

  // Compute non-overlapping randomized placements across the corkboard area
  // Corkboard coordinates within background image:
  // Horizontally: ~24% to 76% (width: ~52%)
  // Vertically: ~12% to 56% (height: ~44%)
  const placedNotes = useMemo(() => {
    const published = notes.filter((n) => n.published);
    const count = published.length;
    if (count === 0) return [];

    // Grid layout with random perturbation to guarantee NO overlapping while maintaining natural aesthetic
    const cols = count <= 4 ? 2 : count <= 6 ? 3 : 4;
    const rows = Math.ceil(count / cols);

    const xMin = 0.26;
    const xMax = 0.74;
    const yMin = 0.16;
    const yMax = 0.52;

    const cellW = (xMax - xMin) / cols;
    const cellH = (yMax - yMin) / rows;

    // Seeded/randomized shuffle of slots
    const slots: { x: number; y: number }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        slots.push({
          x: xMin + (c + 0.5) * cellW,
          y: yMin + (r + 0.5) * cellH
        });
      }
    }

    // Shuffle slots randomly based on shuffleKey
    const shuffledSlots = [...slots].sort(() => Math.random() - 0.5);

    return published.map((note, index) => {
      const slot = shuffledSlots[index % shuffledSlots.length];
      // Jitter slightly within cell without leaving or overlapping
      const jitterX = (Math.random() - 0.5) * (cellW * 0.35);
      const jitterY = (Math.random() - 0.5) * (cellH * 0.3);
      // Small natural tilt: between -6 deg and +6 deg
      const rotation = (Math.random() * 12) - 6;

      return {
        ...note,
        x: Math.max(xMin, Math.min(xMax, slot.x + jitterX)),
        y: Math.max(yMin, Math.min(yMax, slot.y + jitterY)),
        rotation: Math.round(rotation * 10) / 10
      };
    });
  }, [notes, shuffleKey]);

  const handleNoteClick = useCallback((note: PlacedNote) => {
    setSelectedNote(note);
    // Smooth zoom animation before routing
    setTimeout(() => {
      onSelectNote(note);
      setSelectedNote(null);
    }, 450);
  }, [onSelectNote]);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Board Bounds Container with pointer-events-auto */}
      <div className="relative w-full h-full pointer-events-auto">
        {placedNotes.map((note) => (
          <StickyNoteItem
            key={note.id}
            note={note}
            isHovered={hoveredNoteId === note.id}
            isSelected={selectedNote?.id === note.id}
            onClick={handleNoteClick}
            onHover={setHoveredNoteId}
          />
        ))}
      </div>

      {/* Selected Note Zoom Overlay Animation */}
      {selectedNote && (
        <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center transition-all duration-500 ease-out bg-[#513229]/40 backdrop-blur-xs">
          <div
            style={{ backgroundColor: selectedNote.color }}
            className="w-80 h-80 rounded-lg p-6 shadow-2xl flex flex-col justify-between text-[#513229] border-2 border-[#513229]/30 scale-125 transition-transform duration-500 animate-in fade-in zoom-in"
          >
            <div>
              <div className="w-4 h-4 rounded-full bg-red-600 mx-auto -mt-3 mb-4 shadow border border-red-800"></div>
              <h2 className="font-handwriting text-3xl font-extrabold border-b border-[#513229]/20 pb-2">
                {selectedNote.title}
              </h2>
              <p className="font-handwriting text-xl text-[#513229]/90 mt-4 leading-relaxed font-bold">
                {selectedNote.description}
              </p>
            </div>
            <div className="text-xs font-mono text-[#513229]/70 flex justify-between border-t border-[#513229]/15 pt-2 font-bold">
              <span>Opening section...</span>
              <span>Kunal</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
