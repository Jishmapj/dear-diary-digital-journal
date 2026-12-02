import React from 'react';
import { BookOpen, Check, Eye, Menu, PencilLine, Plus, Save } from 'lucide-react';

interface HeaderProps {
  journalName: string;
  pageTitle: string;
  isReadingMode: boolean;
  justSaved: boolean;
  onToggleSidebar: () => void;
  onToggleReadingMode: () => void;
  onSaveNow: () => void;
  onAddPage: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  journalName,
  pageTitle,
  isReadingMode,
  justSaved,
  onToggleSidebar,
  onToggleReadingMode,
  onSaveNow,
  onAddPage,
}) => {
  return (
    <header className="no-print h-14 bg-[#FAF6F0]/95 backdrop-blur-sm border-b border-[#E7DDD2] px-4 lg:px-6 flex items-center justify-between gap-4 shrink-0 z-30">
      {/* Zone 1: Brand mark + Mobile menu */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Open stationery drawer"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#5E4E4A] hover:bg-[#EFE6DC] transition-colors focus-visible:outline-2 focus-visible:outline-[#A85D6B]"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <BookOpen className="w-5 h-5 text-[#A85D6B]" aria-hidden="true" />
          <span className="font-display text-2xl font-semibold tracking-tight text-[#362B28]">
            Dear Diary
          </span>
        </div>
      </div>

      {/* Zone 2: Quiet active journal & page context */}
      <div className="hidden md:flex items-center gap-2 text-sm text-[#6E5F5B] min-w-0 max-w-md">
        <span className="truncate font-medium text-[#4D3E3A]">{journalName}</span>
        <span aria-hidden="true" className="text-[#B8A89E]">
          ·
        </span>
        <span className="truncate">{pageTitle || 'Untitled Entry'}</span>
      </div>

      {/* Zone 3: Primary actions */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onToggleReadingMode}
          className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#A85D6B] ${
            isReadingMode
              ? 'bg-[#EAE0F2] text-[#55446B] border border-[#C9B9DC]'
              : 'text-[#5A4B47] hover:bg-[#EFE6DC] border border-transparent'
          }`}
          title={isReadingMode ? 'Return to editing' : 'Preview clean journal page'}
        >
          {isReadingMode ? <PencilLine className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{isReadingMode ? 'Edit Page' : 'Read View'}</span>
        </button>

        <button
          type="button"
          onClick={onSaveNow}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium text-[#5A4B47] bg-[#F3ECE4] hover:bg-[#EAE0D5] border border-[#DFD3C6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#A85D6B]"
        >
          {justSaved ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#4E7A56]" />
              <span>Saved</span>
            </>
          ) : (
            <>
              <Save className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Save</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onAddPage}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-medium text-white bg-[#A85D6B] hover:bg-[#954E5B] transition-colors whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-2 focus-visible:outline-[#A85D6B]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Page</span>
        </button>
      </div>
    </header>
  );
};
