import React from 'react';
import { Calendar, Heading, StickyNote, Undo2 } from 'lucide-react';
import { FONT_OPTIONS, FONT_SIZE_MAP, INK_OPTIONS, PAPER_OPTIONS } from '../data/templates';
import { FontSizeOption, HandwritingFont, InkColor, PaperStyle } from '../types/journal';

interface PaperToolbarProps {
  paper: PaperStyle;
  font: HandwritingFont;
  fontSize: FontSizeOption;
  ink: InkColor;
  canUndo: boolean;
  onChangePaper: (paper: PaperStyle) => void;
  onChangeFont: (font: HandwritingFont) => void;
  onChangeFontSize: (size: FontSizeOption) => void;
  onChangeInk: (ink: InkColor) => void;
  onInsertHeading: () => void;
  onInsertDate: () => void;
  onAddStickyNote: () => void;
  onUndo: () => void;
}

export const PaperToolbar: React.FC<PaperToolbarProps> = ({
  paper,
  font,
  fontSize,
  ink,
  canUndo,
  onChangePaper,
  onChangeFont,
  onChangeFontSize,
  onChangeInk,
  onInsertHeading,
  onInsertDate,
  onAddStickyNote,
  onUndo,
}) => {
  return (
    <div className="no-print w-full max-w-[760px] mx-auto mb-4 bg-[#FAF6F0]/95 backdrop-blur-sm border border-[#E5DAD0] rounded-xl px-3.5 py-2.5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-y-2.5 gap-x-4">
        {/* Paper Swatches */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-medium text-[#7A6B66] whitespace-nowrap">Paper</span>
          <div className="flex items-center gap-1.5" role="group" aria-label="Paper style">
            {PAPER_OPTIONS.map((option) => {
              const active = option.id === paper;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onChangePaper(option.id)}
                  title={option.name}
                  aria-label={`Paper: ${option.name}`}
                  aria-pressed={active}
                  className={`w-6 h-6 rounded-full border transition-transform focus-visible:outline-2 focus-visible:outline-[#A85D6B] ${
                    active
                      ? 'border-[#A85D6B] ring-2 ring-[#A85D6B]/30 scale-110'
                      : 'border-[#CFC2B6] hover:scale-105'
                  }`}
                  style={{ backgroundColor: option.swatchBg }}
                />
              );
            })}
          </div>
        </div>

        {/* Font Family + Size */}
        <div className="flex items-center gap-2 shrink-0">
          <label htmlFor="diary-font-select" className="sr-only">
            Handwriting font
          </label>
          <select
            id="diary-font-select"
            value={font}
            onChange={(e) => onChangeFont(e.target.value as HandwritingFont)}
            className="h-8 px-2.5 rounded-lg border border-[#DDD0C4] bg-white/80 text-xs font-medium text-[#463935] focus:outline-none focus:border-[#A85D6B]"
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>

          <div
            className="flex items-center bg-[#EFE8DF] p-0.5 rounded-lg border border-[#E3D8CC]"
            role="group"
            aria-label="Font size"
          >
            {(Object.keys(FONT_SIZE_MAP) as FontSizeOption[]).map((sz) => {
              const active = sz === fontSize;
              return (
                <button
                  key={sz}
                  type="button"
                  onClick={() => onChangeFontSize(sz)}
                  className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#362B28] shadow-xs'
                      : 'text-[#6E5F5B] hover:text-[#362B28]'
                  }`}
                >
                  {FONT_SIZE_MAP[sz].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ink Colors */}
        <div className="flex items-center gap-1.5 shrink-0" role="group" aria-label="Ink color">
          <span className="text-[11px] font-medium text-[#7A6B66] mr-0.5 whitespace-nowrap">Ink</span>
          {INK_OPTIONS.map((item) => {
            const active = item.id === ink;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeInk(item.id)}
                title={item.name}
                aria-label={`Ink: ${item.name}`}
                aria-pressed={active}
                className={`w-5 h-5 rounded-full transition-transform focus-visible:outline-2 focus-visible:outline-[#A85D6B] ${
                  active ? 'ring-2 ring-offset-1 ring-[#A85D6B] scale-110' : 'hover:scale-105'
                }`}
                style={{ backgroundColor: item.hex }}
              />
            );
          })}
        </div>

        {/* Quick Insert & Undo */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onInsertHeading}
            title="Insert a section heading into your entry"
            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs font-medium text-[#544642] hover:bg-[#EFE6DC] transition-colors whitespace-nowrap shrink-0"
          >
            <Heading className="w-3.5 h-3.5 text-[#A85D6B]" />
            <span>Heading</span>
          </button>

          <button
            type="button"
            onClick={onInsertDate}
            title="Stamp today's date"
            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs font-medium text-[#544642] hover:bg-[#EFE6DC] transition-colors whitespace-nowrap shrink-0"
          >
            <Calendar className="w-3.5 h-3.5 text-[#7B6992]" />
            <span>Date</span>
          </button>

          <button
            type="button"
            onClick={onAddStickyNote}
            title="Pin a handwritten note card onto the page"
            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs font-medium text-[#544642] hover:bg-[#EFE6DC] transition-colors whitespace-nowrap shrink-0"
          >
            <StickyNote className="w-3.5 h-3.5 text-[#9C7D50]" />
            <span>Note</span>
          </button>

          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title="Undo last change"
            aria-label="Undo last change"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#544642] hover:bg-[#EFE6DC] disabled:opacity-35 disabled:pointer-events-none transition-colors shrink-0"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
