import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FONT_OPTIONS, FONT_SIZE_MAP, INK_OPTIONS, PAPER_OPTIONS } from '../data/templates';
import { CanvasElement, JournalPage } from '../types/journal';
import { CanvasItem } from './CanvasItem';

interface JournalPageCanvasProps {
  page: JournalPage;
  pageIndex: number;
  totalPages: number;
  selectedElementId: string | null;
  isReadingMode: boolean;
  bodyTextareaRef: React.RefObject<HTMLTextAreaElement | null>;
  onSelectElement: (id: string | null) => void;
  onUpdatePageMeta: (patch: Partial<Pick<JournalPage, 'title' | 'dateLabel' | 'body'>>) => void;
  onUpdateElement: (id: string, patch: Partial<CanvasElement>, commitHistory?: boolean) => void;
  onDeleteElement: (id: string) => void;
  onDuplicateElement: (id: string) => void;
  onBringForward: (id: string) => void;
  onSendBackward: (id: string) => void;
  onPrevPage: () => void;
  onNextPage: () => void;
}

const LOGICAL_WIDTH = 720;
const LOGICAL_HEIGHT = 930;

export const JournalPageCanvas: React.FC<JournalPageCanvasProps> = ({
  page,
  pageIndex,
  totalPages,
  selectedElementId,
  isReadingMode,
  bodyTextareaRef,
  onSelectElement,
  onUpdatePageMeta,
  onUpdateElement,
  onDeleteElement,
  onDuplicateElement,
  onBringForward,
  onSendBackward,
  onPrevPage,
  onNextPage,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const available = el.clientWidth;
      if (available > 0 && available < LOGICAL_WIDTH) {
        setScale(Math.max(0.42, available / LOGICAL_WIDTH));
      } else {
        setScale(1);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const paperClass =
    PAPER_OPTIONS.find((p) => p.id === page.paper)?.className ?? 'paper-cream';
  const fontClass =
    FONT_OPTIONS.find((f) => f.id === page.font)?.className ?? 'font-hand-caveat';
  const inkHex = INK_OPTIONS.find((i) => i.id === page.ink)?.hex ?? '#3B2D28';
  const sizeSpec = FONT_SIZE_MAP[page.fontSize] ?? FONT_SIZE_MAP.md;

  const isLinedOrParchment = page.paper === 'lined' || page.paper === 'parchment';

  return (
    <div ref={containerRef} className="w-full flex flex-col items-center">
      {/* Scaled wrapper preserves true physical page proportions on mobile and desktop */}
      <div
        style={{
          width: `${Math.round(LOGICAL_WIDTH * scale)}px`,
          height: `${Math.round(LOGICAL_HEIGHT * scale)}px`,
        }}
        className="relative"
      >
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onSelectElement(null);
            }
          }}
          style={{
            width: `${LOGICAL_WIDTH}px`,
            height: `${LOGICAL_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className={`relative rounded-[4px] border border-[#E4D9CC] journal-sheet-shadow overflow-hidden transition-colors duration-200 ${paperClass}`}
        >
          {/* Subtle left journal binding holes / stitching accent for lined diary */}
          {page.paper === 'lined' && (
            <div
              aria-hidden="true"
              className="absolute left-5 top-12 bottom-12 flex flex-col justify-between pointer-events-none opacity-45"
            >
              {[0, 1, 2, 3, 4].map((dot) => (
                <span
                  key={dot}
                  className="w-2.5 h-2.5 rounded-full bg-[#E3D7CA] border border-[#C9B9A9] shadow-inner"
                />
              ))}
            </div>
          )}

          {/* Direct Writing Layer */}
          <div
            onClick={() => onSelectElement(null)}
            className="relative z-1 h-full flex flex-col pt-12 pb-12 px-16"
          >
            {/* Date Stamp */}
            <input
              type="text"
              value={page.dateLabel}
              readOnly={isReadingMode}
              aria-label="Entry date"
              placeholder={isReadingMode ? '' : 'Add a date...'}
              onChange={(e) => onUpdatePageMeta({ dateLabel: e.target.value })}
              style={{ color: inkHex }}
              className={`w-full bg-transparent text-sm tracking-wide opacity-75 focus:outline-none focus:opacity-100 mb-1.5 ${
                page.font === 'lora' ? 'font-hand-lora italic' : 'font-hand-patrick'
              } placeholder:text-[#B3A398]`}
            />

            {/* Main Handwritten Heading */}
            <input
              type="text"
              value={page.title}
              readOnly={isReadingMode}
              aria-label="Page heading"
              placeholder={isReadingMode ? '' : 'Page heading...'}
              onChange={(e) => onUpdatePageMeta({ title: e.target.value })}
              style={{ color: inkHex }}
              className={`w-full bg-transparent text-4xl leading-tight font-semibold focus:outline-none mb-4 pb-2 border-b border-dashed border-[#DFD2C5]/70 ${fontClass} placeholder:text-[#BFB0A4]`}
            />

            {/* Main Direct Journal Body */}
            <textarea
              ref={bodyTextareaRef}
              value={page.body}
              readOnly={isReadingMode}
              aria-label="Journal entry text"
              placeholder={
                isReadingMode
                  ? ''
                  : 'Dear Diary...\n\nStart writing your thoughts directly on this page, or add stickers, washi tape, and Polaroids from the stationery drawer.'
              }
              onChange={(e) => onUpdatePageMeta({ body: e.target.value })}
              style={{
                color: inkHex,
                fontSize: `${sizeSpec.px}px`,
                lineHeight: isLinedOrParchment ? '36px' : `${sizeSpec.lineHeight}px`,
              }}
              className={`w-full flex-1 resize-none bg-transparent focus:outline-none stationery-scroll ${fontClass} placeholder:text-[#C1B3A7]`}
            />
          </div>

          {/* Interactive Scrapbook Overlay Layer (Stickers, Washi Tape, Polaroids, Notes) */}
          <div className="absolute inset-0 pointer-events-none z-10">
            {page.elements.map((el) => (
              <div key={el.id} className="pointer-events-auto">
                <CanvasItem
                  element={el}
                  isSelected={selectedElementId === el.id}
                  isReadingMode={isReadingMode}
                  canvasScale={scale}
                  onSelect={(id) => onSelectElement(id)}
                  onUpdate={onUpdateElement}
                  onDelete={onDeleteElement}
                  onDuplicate={onDuplicateElement}
                  onBringForward={onBringForward}
                  onSendBackward={onSendBackward}
                />
              </div>
            ))}
          </div>

          {/* Subtle Corner Page Number */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 right-7 text-xs font-display italic text-[#9C8B81] pointer-events-none select-none tabular-nums"
          >
            p. {pageIndex + 1}
          </div>
        </div>
      </div>

      {/* Bottom Page Flipper */}
      <div className="no-print mt-4 flex items-center justify-center gap-4 text-xs text-[#6E5F5B]">
        <button
          type="button"
          onClick={onPrevPage}
          disabled={pageIndex <= 0}
          className="inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-[#E2D6CA] bg-[#FAF6F0] hover:bg-[#F1E8DE] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Previous</span>
        </button>

        <span className="tabular-nums font-medium text-[#544642]">
          Page {pageIndex + 1} of {totalPages}
        </span>

        <button
          type="button"
          onClick={onNextPage}
          disabled={pageIndex >= totalPages - 1}
          className="inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-[#E2D6CA] bg-[#FAF6F0] hover:bg-[#F1E8DE] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap"
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
