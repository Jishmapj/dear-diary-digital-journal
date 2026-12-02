import React, { useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Copy, ImageOff, RotateCw, Trash2 } from 'lucide-react';
import { getStickerById } from '../data/stickers';
import { FONT_OPTIONS, INK_OPTIONS } from '../data/templates';
import { getWashiById } from '../data/washiTapes';
import { CanvasElement, PolaroidStyle } from '../types/journal';

interface CanvasItemProps {
  element: CanvasElement;
  isSelected: boolean;
  isReadingMode: boolean;
  canvasScale: number;
  onSelect: (id: string) => void;
  onUpdate: (id: string, patch: Partial<CanvasElement>, commitHistory?: boolean) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onBringForward: (id: string) => void;
  onSendBackward: (id: string) => void;
}

const POLAROID_STYLES: Record<
  PolaroidStyle,
  { bg: string; border: string; text: string; extra?: string }
> = {
  classic: {
    bg: 'bg-[#FFFDF9]',
    border: 'border border-[#E8DFD5]',
    text: 'text-[#4D3F3B]',
  },
  blush: {
    bg: 'bg-[#FBECEF]',
    border: 'border border-[#EBCAD2]',
    text: 'text-[#6A454E]',
  },
  lavender: {
    bg: 'bg-[#F3EFFA]',
    border: 'border border-[#D9CEE9]',
    text: 'text-[#524666]',
  },
  vintage: {
    bg: 'bg-[#F4EAD8]',
    border: 'border border-[#DDD0BC]',
    text: 'text-[#59493A]',
  },
  scallop: {
    bg: 'bg-[#FFFDF8]',
    border: 'border-2 border-dashed border-[#D9B6BE]',
    text: 'text-[#63484E]',
  },
};

const NOTE_COLORS = {
  cream: 'bg-[#FDF6E4] border-[#E7D8B6]',
  blush: 'bg-[#FCECEF] border-[#ECC8D1]',
  lavender: 'bg-[#F2ECF9] border-[#D6C7EB]',
  sage: 'bg-[#EDF3EA] border-[#C9D8C3]',
};

export const CanvasItem: React.FC<CanvasItemProps> = ({
  element,
  isSelected,
  isReadingMode,
  canvasScale,
  onSelect,
  onUpdate,
  onDelete,
  onDuplicate,
  onBringForward,
  onSendBackward,
}) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);
  const [liveAngle, setLiveAngle] = useState<number | null>(null);

  const startDrag = (e: React.PointerEvent) => {
    if (isReadingMode) return;
    // Allow clicking inside caption/note textarea without stealing focus when already selected
    const target = e.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
      onSelect(element.id);
      return;
    }

    e.stopPropagation();
    e.preventDefault();
    onSelect(element.id);

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = element.x;
    const origY = element.y;
    let moved = false;

    const handleMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - startX) / canvasScale;
      const dy = (ev.clientY - startY) / canvasScale;
      if (Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5) moved = true;
      onUpdate(
        element.id,
        {
          x: Math.round(origX + dx),
          y: Math.round(origY + dy),
        },
        false
      );
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      if (moved) {
        onUpdate(element.id, {}, true);
      }
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  const startResize = (e: React.PointerEvent) => {
    e.stopPropagation();
    e.preventDefault();

    const startX = e.clientX;
    const startY = e.clientY;
    const origW = element.width;
    const origH = element.height;
    const aspect = origW / origH;
    const lockAspect = element.type === 'sticker' || element.type === 'photo';

    const handleMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - startX) / canvasScale;
      const dy = (ev.clientY - startY) / canvasScale;

      if (lockAspect) {
        const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy * aspect;
        const nextW = Math.max(44, Math.min(460, Math.round(origW + delta)));
        const nextH = Math.max(44, Math.round(nextW / aspect));
        onUpdate(element.id, { width: nextW, height: nextH }, false);
      } else {
        const minH = element.type === 'washi' ? 18 : 80;
        const nextW = Math.max(54, Math.min(540, Math.round(origW + dx)));
        const nextH = Math.max(minH, Math.min(420, Math.round(origH + dy)));
        onUpdate(element.id, { width: nextW, height: nextH }, false);
      }
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      onUpdate(element.id, {}, true);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  const startRotate = (e: React.PointerEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const box = itemRef.current?.getBoundingClientRect();
    if (!box) return;

    const centerX = box.left + box.width / 2;
    const centerY = box.top + box.height / 2;

    const handleMove = (ev: PointerEvent) => {
      const rad = Math.atan2(ev.clientY - centerY, ev.clientX - centerX);
      let deg = Math.round((rad * 180) / Math.PI + 90);
      // Soft snap near 0, 90, -90, 180
      for (const snap of [0, 90, -90, 180, -180]) {
        if (Math.abs(deg - snap) <= 3) {
          deg = snap;
          break;
        }
      }
      setLiveAngle(deg);
      onUpdate(element.id, { rotation: deg }, false);
    };

    const handleUp = () => {
      setLiveAngle(null);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      onUpdate(element.id, {}, true);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  const renderContent = () => {
    if (element.type === 'sticker') {
      const sticker = getStickerById(element.stickerId);
      return (
        <div className="w-full h-full sticker-drop select-none pointer-events-none">
          {sticker.render()}
        </div>
      );
    }

    if (element.type === 'washi') {
      const washi = getWashiById(element.washiId);
      return (
        <div
          className="w-full h-full washi-torn-edges opacity-90 shadow-xs select-none pointer-events-none"
          style={{
            background: washi.backgroundStyle,
            mixBlendMode: 'multiply',
          }}
        />
      );
    }

    if (element.type === 'photo') {
      const frame = POLAROID_STYLES[element.frameStyle] ?? POLAROID_STYLES.classic;
      return (
        <div
          className={`w-full h-full ${frame.bg} ${frame.border} polaroid-shadow p-[7%] pb-[17%] flex flex-col justify-between rounded-[3px] select-none`}
        >
          <div className="relative w-full flex-1 bg-[#EFE7DF] overflow-hidden rounded-[2px]">
            {!imgError ? (
              <img
                src={element.src}
                alt={element.caption || 'Scrapbook Polaroid photograph'}
                referrerPolicy="no-referrer"
                draggable={false}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover pointer-events-none"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 text-[#8B7B74] p-2 text-center">
                <ImageOff className="w-5 h-5" />
                <span className="text-[11px]">Photo unavailable</span>
              </div>
            )}
          </div>
          <input
            type="text"
            value={element.caption}
            readOnly={isReadingMode}
            placeholder={isReadingMode ? '' : 'add a caption...'}
            onChange={(e) => onUpdate(element.id, { caption: e.target.value }, false)}
            onBlur={() => onUpdate(element.id, {}, true)}
            className={`mt-2 w-full bg-transparent text-center font-hand-caveat text-lg leading-tight focus:outline-none ${frame.text} placeholder:text-[#B5A69E]`}
          />
        </div>
      );
    }

    if (element.type === 'note') {
      const fontClass =
        FONT_OPTIONS.find((f) => f.id === element.font)?.className ?? 'font-hand-caveat';
      const inkHex = INK_OPTIONS.find((i) => i.id === element.ink)?.hex ?? '#3B2D28';
      return (
        <div
          className={`w-full h-full border rounded-[3px] p-3.5 polaroid-shadow flex flex-col ${
            NOTE_COLORS[element.noteColor]
          }`}
        >
          <textarea
            value={element.text}
            readOnly={isReadingMode}
            placeholder="Write a small note..."
            onChange={(e) => onUpdate(element.id, { text: e.target.value }, false)}
            onBlur={() => onUpdate(element.id, {}, true)}
            style={{ color: inkHex }}
            className={`w-full h-full resize-none bg-transparent text-[19px] leading-snug focus:outline-none ${fontClass} placeholder:text-[#A99B92]`}
          />
        </div>
      );
    }

    return null;
  };

  return (
    <div
      ref={itemRef}
      onPointerDown={startDrag}
      style={{
        left: `${element.x}px`,
        top: `${element.y}px`,
        width: `${element.width}px`,
        height: `${element.height}px`,
        transform: `rotate(${element.rotation}deg)`,
        zIndex: element.zIndex,
      }}
      className={`absolute group touch-none ${
        isReadingMode ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
      }`}
    >
      {renderContent()}

      {/* Selection Chrome */}
      {isSelected && !isReadingMode && (
        <>
          <div className="absolute -inset-1.5 border-[1.5px] border-dashed border-[#A85D6B] rounded-md pointer-events-none" />

          {/* Top Rotation Handle */}
          <button
            type="button"
            onPointerDown={startRotate}
            title="Drag to rotate"
            aria-label="Rotate item"
            className="absolute -top-8 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border border-[#A85D6B] text-[#A85D6B] shadow-sm flex items-center justify-center hover:bg-[#FDF2F4] cursor-alias"
          >
            <RotateCw className="w-3 h-3" />
          </button>
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-px h-2 bg-[#A85D6B] pointer-events-none" />

          {liveAngle !== null && (
            <div className="absolute -top-14 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-[#362B28] text-white text-[10px] font-medium tabular-nums pointer-events-none whitespace-nowrap">
              {liveAngle}°
            </div>
          )}

          {/* Bottom-Right Resize Handle */}
          <button
            type="button"
            onPointerDown={startResize}
            title="Drag to resize"
            aria-label="Resize item"
            className="absolute -bottom-2.5 -right-2.5 w-5 h-5 rounded-full bg-white border-2 border-[#A85D6B] shadow-sm cursor-nwse-resize hover:scale-110 transition-transform"
          />

          {/* Floating Mini Action Strip */}
          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="no-print absolute -bottom-11 left-1/2 -translate-x-1/2 flex items-center gap-0.5 bg-white/95 backdrop-blur-sm border border-[#E5D9CE] rounded-lg px-1.5 py-1 shadow-md z-50"
          >
            <button
              type="button"
              onClick={() => onBringForward(element.id)}
              title="Bring forward"
              aria-label="Bring forward"
              className="w-7 h-7 rounded flex items-center justify-center text-[#5A4B47] hover:bg-[#F5ECE4] transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onSendBackward(element.id)}
              title="Send backward"
              aria-label="Send backward"
              className="w-7 h-7 rounded flex items-center justify-center text-[#5A4B47] hover:bg-[#F5ECE4] transition-colors"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDuplicate(element.id)}
              title="Duplicate"
              aria-label="Duplicate item"
              className="w-7 h-7 rounded flex items-center justify-center text-[#5A4B47] hover:bg-[#F5ECE4] transition-colors"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            <div className="w-px h-4 bg-[#E6DAD0] mx-0.5" />
            <button
              type="button"
              onClick={() => onDelete(element.id)}
              title="Delete"
              aria-label="Delete item"
              className="w-7 h-7 rounded flex items-center justify-center text-[#B54B5C] hover:bg-[#FCEEEF] transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
