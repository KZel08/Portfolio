import { useEffect } from 'react';

/**
 * Security hook to protect against:
 * 1. Text selection, copy, and cut
 * 2. Context menu (right-click) inspection
 * 3. Drag and drop saving of images/assets
 * 4. Screenshot / Devtools shortcuts (PrtScn, Ctrl+Shift+I, F12, Ctrl+U, Ctrl+S, Ctrl+P)
 * 5. Screen blur on tab unfocus / window blur
 */
export function useDataProtection() {
  useEffect(() => {
    // Prevent right click
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    // Prevent copy, cut, and drag
    const handleCopyCut = (e: ClipboardEvent) => {
      e.preventDefault();
      if (e.clipboardData) {
        e.clipboardData.setData('text/plain', '');
      }
      return false;
    };

    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
      return false;
    };

    // Block keyboard shortcuts: PrintScreen, F12, Ctrl+Shift+I/J/C, Ctrl+U, Ctrl+S, Ctrl+P
    const handleKeyDown = (e: KeyboardEvent) => {
      // PrintScreen key
      if (e.key === 'PrintScreen') {
        if (navigator.clipboard) {
          navigator.clipboard.writeText('');
        }
        e.preventDefault();
        return false;
      }

      // F12 or Ctrl+Shift+I / J / C (Inspect element)
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c'))
      ) {
        e.preventDefault();
        return false;
      }

      // Ctrl+U (View Source), Ctrl+S (Save Page), Ctrl+P (Print page)
      if (e.ctrlKey && (e.key === 'u' || e.key === 'U' || e.key === 's' || e.key === 'S' || e.key === 'p' || e.key === 'P')) {
        e.preventDefault();
        return false;
      }
    };

    // Blur window when user switches tabs or window loses focus to deter capture tools
    const handleBlur = () => {
      document.body.classList.add('protection-blur');
    };

    const handleFocus = () => {
      document.body.classList.remove('protection-blur');
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('copy', handleCopyCut);
    window.addEventListener('cut', handleCopyCut);
    window.addEventListener('dragstart', handleDragStart);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('copy', handleCopyCut);
      window.removeEventListener('cut', handleCopyCut);
      window.removeEventListener('dragstart', handleDragStart);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);
}
