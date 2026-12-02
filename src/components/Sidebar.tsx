import React, { useRef, useState } from 'react';
import {
  BookHeart,
  Camera,
  Check,
  Copy,
  FileText,
  ImagePlus,
  LayoutTemplate,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { STICKERS } from '../data/stickers';
import { COVER_COLOR_MAP, JOURNAL_TEMPLATES, PAPER_OPTIONS } from '../data/templates';
import { WASHI_TAPES } from '../data/washiTapes';
import {
  JournalBook,
  JournalCoverColor,
  JournalTemplate,
  PhotoLibraryItem,
  PolaroidStyle,
  SidebarTab,
  StickerCategory,
} from '../types/journal';

interface SidebarProps {
  isOpen: boolean;
  activeTab: SidebarTab;
  journals: JournalBook[];
  activeJournal: JournalBook;
  activePageId: string;
  photos: PhotoLibraryItem[];
  selectedFrameStyle: PolaroidStyle;
  onCloseMobile: () => void;
  onChangeTab: (tab: SidebarTab) => void;
  onSelectJournal: (journalId: string) => void;
  onCreateJournal: (name: string, coverColor: JournalCoverColor) => void;
  onRenameJournal: (journalId: string, newName: string) => void;
  onDeleteJournal: (journalId: string) => void;
  onSelectPage: (pageId: string) => void;
  onAddPage: () => void;
  onDuplicatePage: (pageId: string) => void;
  onDeletePage: (pageId: string) => void;
  onApplyTemplate: (template: JournalTemplate, asNewPage: boolean) => void;
  onAddSticker: (stickerId: string) => void;
  onAddWashi: (washiId: string) => void;
  onChangeFrameStyle: (style: PolaroidStyle) => void;
  onUploadPhotos: (files: FileList) => void;
  onAddPhotoToPage: (photo: PhotoLibraryItem) => void;
  onDeletePhotoFromLibrary: (photoId: string) => void;
}

const NAV_TABS: { id: SidebarTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'journals', label: 'My Journals', icon: BookHeart },
  { id: 'pages', label: 'Pages', icon: FileText },
  { id: 'templates', label: 'Templates', icon: LayoutTemplate },
  { id: 'stickers', label: 'Stickers', icon: Sparkles },
  { id: 'photos', label: 'Photos', icon: Camera },
];

const STICKER_CATEGORIES: { id: StickerCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'flowers', label: 'Flowers' },
  { id: 'bows', label: 'Bows & Ribbons' },
  { id: 'butterflies', label: 'Butterflies' },
  { id: 'stars-hearts', label: 'Stars & Hearts' },
  { id: 'cats', label: 'Cats' },
  { id: 'coffee', label: 'Coffee & Tea' },
  { id: 'doodles', label: 'Doodles' },
  { id: 'washi', label: 'Washi Tape' },
];

const POLAROID_FRAME_OPTIONS: { id: PolaroidStyle; label: string; swatch: string }[] = [
  { id: 'classic', label: 'Classic Cream', swatch: '#FFFDF9' },
  { id: 'blush', label: 'Blush Pink', swatch: '#FBECEF' },
  { id: 'lavender', label: 'Lavender', swatch: '#F3EFFA' },
  { id: 'vintage', label: 'Vintage Aged', swatch: '#F4EAD8' },
  { id: 'scallop', label: 'Stitched Stamp', swatch: '#FFF7F8' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  activeTab,
  journals,
  activeJournal,
  activePageId,
  photos,
  selectedFrameStyle,
  onCloseMobile,
  onChangeTab,
  onSelectJournal,
  onCreateJournal,
  onRenameJournal,
  onDeleteJournal,
  onSelectPage,
  onAddPage,
  onDuplicatePage,
  onDeletePage,
  onApplyTemplate,
  onAddSticker,
  onAddWashi,
  onChangeFrameStyle,
  onUploadPhotos,
  onAddPhotoToPage,
  onDeletePhotoFromLibrary,
}) => {
  const [newJournalName, setNewJournalName] = useState('');
  const [newJournalCover, setNewJournalCover] = useState<JournalCoverColor>('blush');
  const [editingJournalId, setEditingJournalId] = useState<string | null>(null);
  const [editingNameValue, setEditingNameValue] = useState('');
  const [stickerCategory, setStickerCategory] = useState<StickerCategory>('all');
  const [isDraggingUpload, setIsDraggingUpload] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCreateJournalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newJournalName.trim();
    if (!trimmed) return;
    onCreateJournal(trimmed, newJournalCover);
    setNewJournalName('');
  };

  const handleSaveRename = (journalId: string) => {
    const trimmed = editingNameValue.trim();
    if (trimmed) {
      onRenameJournal(journalId, trimmed);
    }
    setEditingJournalId(null);
  };

  const filteredStickers =
    stickerCategory === 'all'
      ? STICKERS
      : stickerCategory === 'washi'
      ? []
      : STICKERS.filter((s) => s.category === stickerCategory);

  const showWashiSection = stickerCategory === 'all' || stickerCategory === 'washi';

  const sidebarBody = (
    <div className="h-full flex bg-[#FAF6F0] border-r border-[#E6DCD0] select-none">
      {/* Left Vertical Rail */}
      <nav
        aria-label="Stationery sections"
        className="w-[74px] shrink-0 bg-[#F3ECE3] border-r border-[#E6DCD0] py-3 px-1.5 flex flex-col items-center gap-1.5"
      >
        {NAV_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              className={`w-full py-2.5 px-1 rounded-xl flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#A85D6B] ${
                active
                  ? 'bg-white text-[#A85D6B] shadow-xs border border-[#E7DCD2]'
                  : 'text-[#6A5A55] hover:bg-[#EAE1D6] hover:text-[#362B28]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="leading-tight text-center">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Drawer Content Panel */}
      <div className="w-[266px] sm:w-[276px] flex flex-col min-w-0 h-full">
        <div className="h-12 px-4 border-b border-[#EAE0D5] flex items-center justify-between shrink-0">
          <h2 className="font-display text-xl font-semibold text-[#362B28]">
            {NAV_TABS.find((t) => t.id === activeTab)?.label}
          </h2>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close drawer"
            className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-[#6E5F5B] hover:bg-[#EFE6DC]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto stationery-scroll p-3.5 space-y-4">
          {/* 1. MY JOURNALS */}
          {activeTab === 'journals' && (
            <>
              <div className="space-y-2">
                {journals.map((j) => {
                  const cover = COVER_COLOR_MAP[j.coverColor] ?? COVER_COLOR_MAP.blush;
                  const isActive = j.id === activeJournal.id;
                  const isEditing = editingJournalId === j.id;
                  return (
                    <div
                      key={j.id}
                      className={`group rounded-xl border p-2.5 transition-colors ${
                        isActive
                          ? 'bg-white border-[#D6A6AF] shadow-xs'
                          : 'bg-[#FDFBF8] border-[#E8DED4] hover:border-[#D7C9BC]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {/* Mini cloth book spine */}
                        <div
                          className="w-8 h-11 rounded-r-md rounded-l-[2px] shrink-0 relative overflow-hidden border"
                          style={{ backgroundColor: cover.bg, borderColor: cover.border }}
                        >
                          <div
                            className="absolute inset-y-0 left-0 w-2"
                            style={{ backgroundColor: cover.spine }}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          {isEditing ? (
                            <div className="flex items-center gap-1">
                              <input
                                type="text"
                                value={editingNameValue}
                                autoFocus
                                onChange={(e) => setEditingNameValue(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleSaveRename(j.id);
                                  if (e.key === 'Escape') setEditingJournalId(null);
                                }}
                                className="w-full px-1.5 py-0.5 text-sm border border-[#C7B3A8] rounded bg-white focus:outline-none focus:border-[#A85D6B]"
                              />
                              <button
                                type="button"
                                onClick={() => handleSaveRename(j.id)}
                                aria-label="Save journal name"
                                className="p-1 text-[#4E7A56] hover:bg-[#EDF3EA] rounded"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                onSelectJournal(j.id);
                                onCloseMobile();
                              }}
                              className="w-full text-left"
                            >
                              <p className="text-sm font-medium text-[#362B28] truncate">
                                {j.name}
                              </p>
                              <p className="text-xs text-[#7D6D68] mt-0.5 tabular-nums">
                                {j.pages.length} {j.pages.length === 1 ? 'page' : 'pages'} · {cover.name}
                              </p>
                            </button>
                          )}
                        </div>

                        {!isEditing && (
                          <div className="flex items-center gap-0.5 opacity-80 group-hover:opacity-100">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingJournalId(j.id);
                                setEditingNameValue(j.name);
                              }}
                              title="Rename journal"
                              aria-label="Rename journal"
                              className="w-7 h-7 rounded-md flex items-center justify-center text-[#6E5F5B] hover:bg-[#F3ECE4]"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            {journals.length > 1 && (
                              <button
                                type="button"
                                onClick={() => onDeleteJournal(j.id)}
                                title="Delete journal"
                                aria-label="Delete journal"
                                className="w-7 h-7 rounded-md flex items-center justify-center text-[#A95663] hover:bg-[#FCEEEF]"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Create New Journal */}
              <form
                onSubmit={handleCreateJournalSubmit}
                className="pt-3 border-t border-[#E8DED4] space-y-2.5"
              >
                <p className="text-xs font-medium text-[#5E4E4A]">Start a New Journal</p>
                <input
                  type="text"
                  value={newJournalName}
                  onChange={(e) => setNewJournalName(e.target.value)}
                  placeholder="e.g. Summer Memories"
                  className="w-full h-9 px-3 rounded-lg border border-[#DDD0C4] bg-white text-sm text-[#362B28] placeholder:text-[#B4A59B] focus:outline-none focus:border-[#A85D6B]"
                />
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {(Object.keys(COVER_COLOR_MAP) as JournalCoverColor[]).map((colorKey) => {
                      const c = COVER_COLOR_MAP[colorKey];
                      const active = newJournalCover === colorKey;
                      return (
                        <button
                          key={colorKey}
                          type="button"
                          onClick={() => setNewJournalCover(colorKey)}
                          title={c.name}
                          aria-label={`Cover: ${c.name}`}
                          className={`w-5 h-5 rounded-full border transition-transform ${
                            active ? 'ring-2 ring-[#A85D6B] ring-offset-1 scale-110' : ''
                          }`}
                          style={{ backgroundColor: c.bg, borderColor: c.border }}
                        />
                      );
                    })}
                  </div>
                  <button
                    type="submit"
                    disabled={!newJournalName.trim()}
                    className="inline-flex items-center gap-1 h-8 px-3 rounded-lg text-xs font-medium text-white bg-[#A85D6B] hover:bg-[#954E5B] disabled:opacity-45 transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create</span>
                  </button>
                </div>
              </form>
            </>
          )}

          {/* 2. PAGES */}
          {activeTab === 'pages' && (
            <>
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs text-[#7D6D68] truncate">
                  {activeJournal.name} · {activeJournal.pages.length}{' '}
                  {activeJournal.pages.length === 1 ? 'page' : 'pages'}
                </p>
                <button
                  type="button"
                  onClick={onAddPage}
                  className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs font-medium text-white bg-[#A85D6B] hover:bg-[#954E5B] transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Page</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {activeJournal.pages.map((p, idx) => {
                  const isActive = p.id === activePageId;
                  const paperMeta = PAPER_OPTIONS.find((opt) => opt.id === p.paper);
                  const photoCount = p.elements.filter((el) => el.type === 'photo').length;
                  const decoCount = p.elements.length - photoCount;
                  return (
                    <div
                      key={p.id}
                      className={`group rounded-xl border p-2.5 transition-colors ${
                        isActive
                          ? 'bg-white border-[#D6A6AF] shadow-xs'
                          : 'bg-[#FDFBF8] border-[#E8DED4] hover:border-[#D7C9BC]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectPage(p.id);
                            onCloseMobile();
                          }}
                          className="flex-1 min-w-0 flex items-start gap-2.5 text-left"
                        >
                          <div
                            className="w-9 h-12 rounded-[3px] border border-[#DFD2C5] shrink-0 flex items-center justify-center text-[10px] font-display italic text-[#8A7972]"
                            style={{ backgroundColor: paperMeta?.swatchBg ?? '#FDFAF5' }}
                          >
                            {idx + 1}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-[#362B28] truncate">
                              {p.title || 'Untitled Entry'}
                            </p>
                            <p className="text-xs text-[#7D6D68] truncate mt-0.5">
                              {p.dateLabel || 'No date'}
                            </p>
                            <p className="text-[11px] text-[#9A8982] mt-1 tabular-nums">
                              {photoCount} {photoCount === 1 ? 'photo' : 'photos'} · {decoCount}{' '}
                              {decoCount === 1 ? 'item' : 'items'}
                            </p>
                          </div>
                        </button>

                        <div className="flex flex-col gap-0.5 opacity-80 group-hover:opacity-100">
                          <button
                            type="button"
                            onClick={() => onDuplicatePage(p.id)}
                            title="Duplicate page"
                            aria-label="Duplicate page"
                            className="w-7 h-7 rounded-md flex items-center justify-center text-[#6E5F5B] hover:bg-[#F3ECE4]"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          {activeJournal.pages.length > 1 && (
                            <button
                              type="button"
                              onClick={() => onDeletePage(p.id)}
                              title="Delete page"
                              aria-label="Delete page"
                              className="w-7 h-7 rounded-md flex items-center justify-center text-[#A95663] hover:bg-[#FCEEEF]"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* 3. TEMPLATES */}
          {activeTab === 'templates' && (
            <div className="space-y-3">
              <p className="text-xs text-[#7D6D68] leading-relaxed">
                Choose a curated layout to start a fresh page or restyle your current sheet.
              </p>
              {JOURNAL_TEMPLATES.map((tpl) => {
                const paperSwatch =
                  PAPER_OPTIONS.find((p) => p.id === tpl.paper)?.swatchBg ?? '#FDFAF5';
                return (
                  <div
                    key={tpl.id}
                    className="rounded-xl border border-[#E7DCD0] bg-white p-3 space-y-2.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <div
                        className="w-9 h-11 rounded-[3px] border border-[#DDD0C4] shrink-0"
                        style={{ backgroundColor: paperSwatch }}
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-medium text-[#362B28]">{tpl.name}</h3>
                        <p className="text-xs text-[#7D6D68] mt-0.5 leading-snug">{tpl.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onApplyTemplate(tpl, true);
                          onCloseMobile();
                        }}
                        className="flex-1 h-8 rounded-lg text-xs font-medium text-white bg-[#A85D6B] hover:bg-[#954E5B] transition-colors whitespace-nowrap"
                      >
                        New Page
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onApplyTemplate(tpl, false);
                          onCloseMobile();
                        }}
                        className="flex-1 h-8 rounded-lg text-xs font-medium text-[#5A4B47] bg-[#F3ECE4] hover:bg-[#EAE0D5] transition-colors whitespace-nowrap"
                      >
                        Use Here
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 4. STICKERS & WASHI TAPE */}
          {activeTab === 'stickers' && (
            <div className="space-y-3.5">
              <div className="flex flex-wrap gap-1.5">
                {STICKER_CATEGORIES.map((cat) => {
                  const active = stickerCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setStickerCategory(cat.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#A85D6B] text-white'
                          : 'bg-[#F0E8DF] text-[#5E4E4A] hover:bg-[#E7DDD2]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {filteredStickers.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-[#6E5F5B] mb-2">
                    Tap a sticker to place on page
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {filteredStickers.map((sticker) => (
                      <button
                        key={sticker.id}
                        type="button"
                        onClick={() => {
                          onAddSticker(sticker.id);
                          onCloseMobile();
                        }}
                        title={sticker.name}
                        className="aspect-square rounded-xl border border-[#EAE0D5] bg-white hover:border-[#D49CA7] hover:bg-[#FDF8F9] p-2 flex flex-col items-center justify-center transition-all active:scale-95"
                      >
                        <div className="w-12 h-12 sticker-drop">{sticker.render()}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {showWashiSection && (
                <div className="pt-2 border-t border-[#EAE0D5]">
                  <p className="text-xs font-medium text-[#6E5F5B] mb-2">
                    Washi Tape Strips
                  </p>
                  <div className="space-y-2">
                    {WASHI_TAPES.map((washi) => (
                      <button
                        key={washi.id}
                        type="button"
                        onClick={() => {
                          onAddWashi(washi.id);
                          onCloseMobile();
                        }}
                        className="w-full rounded-xl border border-[#EAE0D5] bg-white hover:border-[#D49CA7] p-2.5 flex items-center justify-between gap-2.5 transition-colors active:scale-[0.99]"
                      >
                        <div
                          className="h-5 flex-1 washi-torn-edges opacity-90"
                          style={{ background: washi.backgroundStyle }}
                        />
                        <span className="text-[11px] font-medium text-[#6E5F5B] whitespace-nowrap shrink-0">
                          {washi.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 5. PHOTOS */}
          {activeTab === 'photos' && (
            <div className="space-y-4">
              {/* Upload dropzone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingUpload(true);
                }}
                onDragLeave={() => setIsDraggingUpload(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDraggingUpload(false);
                  if (e.dataTransfer.files?.length) {
                    onUploadPhotos(e.dataTransfer.files);
                  }
                }}
                className={`rounded-xl border-2 border-dashed p-4 text-center transition-colors ${
                  isDraggingUpload
                    ? 'border-[#A85D6B] bg-[#FDF2F4]'
                    : 'border-[#DCCFC2] bg-white/80 hover:border-[#C7B3A8]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files?.length) {
                      onUploadPhotos(e.target.files);
                      e.target.value = '';
                    }
                  }}
                />
                <ImagePlus className="w-6 h-6 text-[#A85D6B] mx-auto mb-1.5" />
                <p className="text-xs text-[#5A4B47] mb-2">
                  Upload personal photos for Polaroid frames
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg text-xs font-medium text-white bg-[#A85D6B] hover:bg-[#954E5B] transition-colors whitespace-nowrap"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Choose Photos</span>
                </button>
              </div>

              {/* Polaroid Frame Picker */}
              <div>
                <p className="text-xs font-medium text-[#5E4E4A] mb-2">Polaroid Frame Style</p>
                <div className="flex flex-wrap gap-1.5">
                  {POLAROID_FRAME_OPTIONS.map((frame) => {
                    const active = selectedFrameStyle === frame.id;
                    return (
                      <button
                        key={frame.id}
                        type="button"
                        onClick={() => onChangeFrameStyle(frame.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-white border-[#A85D6B] text-[#362B28] shadow-xs'
                            : 'bg-[#F5EFE8] border-[#E4D8CC] text-[#6A5A55] hover:bg-white'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-sm border border-[#D4C6BA]"
                          style={{ backgroundColor: frame.swatch }}
                        />
                        <span>{frame.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Photo Library Grid */}
              <div>
                <p className="text-xs font-medium text-[#5E4E4A] mb-2">
                  Tap a photo to pin on page
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {photos.map((photo) => (
                    <div
                      key={photo.id}
                      className="group relative rounded-lg border border-[#E6DAD0] bg-white p-1.5 pb-2 shadow-2xs"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onAddPhotoToPage(photo);
                          onCloseMobile();
                        }}
                        className="w-full text-left focus-visible:outline-2 focus-visible:outline-[#A85D6B]"
                      >
                        <div className="aspect-square w-full rounded-sm overflow-hidden bg-[#F3ECE4]">
                          <img
                            src={photo.src}
                            alt={photo.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                        </div>
                        <p className="text-[11px] text-[#6E5F5B] truncate mt-1.5 px-0.5">
                          {photo.name}
                        </p>
                      </button>
                      {!photo.isSample && (
                        <button
                          type="button"
                          onClick={() => onDeletePhotoFromLibrary(photo.id)}
                          title="Remove from library"
                          aria-label={`Remove ${photo.name}`}
                          className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/90 text-[#A95663] shadow-xs opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Permanent Left Stationery Drawer */}
      <aside className="no-print hidden lg:block h-full shrink-0 z-20">{sidebarBody}</aside>

      {/* Mobile / Tablet Slide-over Drawer */}
      {isOpen && (
        <div className="no-print lg:hidden fixed inset-0 z-40 flex">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-[#362B28]/25 backdrop-blur-[1px]"
          />
          <div className="relative z-50 h-full shadow-xl">{sidebarBody}</div>
        </div>
      )}
    </>
  );
};
