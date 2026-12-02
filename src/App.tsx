import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { JournalPageCanvas } from './components/JournalPageCanvas';
import { PaperToolbar } from './components/PaperToolbar';
import { Sidebar } from './components/Sidebar';
import { getStickerById } from './data/stickers';
import { DEFAULT_WORKSPACE } from './data/templates';
import {
  CanvasElement,
  DiaryWorkspaceState,
  FontSizeOption,
  HandwritingFont,
  InkColor,
  JournalBook,
  JournalCoverColor,
  JournalPage,
  JournalTemplate,
  PaperStyle,
  PhotoLibraryItem,
  PolaroidStyle,
  SidebarTab,
} from './types/journal';
import {
  compressImageFile,
  createId,
  formatTodayLabel,
  loadWorkspace,
  saveWorkspace,
} from './utils/storage';

const MAX_HISTORY = 25;

export default function App() {
  const [workspace, setWorkspace] = useState<DiaryWorkspaceState>(() => {
    return loadWorkspace() ?? DEFAULT_WORKSPACE;
  });
  const [activeTab, setActiveTab] = useState<SidebarTab>('stickers');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [selectedFrameStyle, setSelectedFrameStyle] = useState<PolaroidStyle>('classic');
  const [isReadingMode, setIsReadingMode] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [undoStack, setUndoStack] = useState<JournalPage[]>([]);

  const bodyTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const activeJournal = useMemo(() => {
    return (
      workspace.journals.find((j) => j.id === workspace.activeJournalId) ??
      workspace.journals[0]
    );
  }, [workspace]);

  const activePageIndex = useMemo(() => {
    const idx = activeJournal.pages.findIndex((p) => p.id === workspace.activePageId);
    return idx >= 0 ? idx : 0;
  }, [activeJournal, workspace.activePageId]);

  const activePage = activeJournal.pages[activePageIndex] ?? activeJournal.pages[0];

  const showNotice = useCallback((msg: string) => {
    setNotice(msg);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 2800);
    return () => window.clearTimeout(timer);
  }, [notice]);

  // Auto-save to localStorage whenever workspace changes
  useEffect(() => {
    const ok = saveWorkspace(workspace);
    if (!ok) {
      showNotice('Storage limit reached. Try removing older uploaded photos.');
    }
  }, [workspace, showNotice]);

  // Clear undo stack when switching pages
  useEffect(() => {
    setUndoStack([]);
    setSelectedElementId(null);
  }, [activePage?.id]);

  const pushHistory = useCallback((pageSnapshot: JournalPage) => {
    setUndoStack((prev) => [...prev.slice(-(MAX_HISTORY - 1)), structuredClone(pageSnapshot)]);
  }, []);

  const updateActivePage = useCallback(
    (updater: (page: JournalPage) => JournalPage, recordHistory = true) => {
      setWorkspace((prev) => {
        const journalIdx = prev.journals.findIndex((j) => j.id === prev.activeJournalId);
        const safeJIdx = journalIdx >= 0 ? journalIdx : 0;
        const targetJournal = prev.journals[safeJIdx];
        const pageIdx = targetJournal.pages.findIndex((p) => p.id === prev.activePageId);
        const safePIdx = pageIdx >= 0 ? pageIdx : 0;
        const currentPage = targetJournal.pages[safePIdx];

        if (recordHistory) {
          pushHistory(currentPage);
        }

        const updatedPage = {
          ...updater(currentPage),
          updatedAt: Date.now(),
        };

        const nextJournals = prev.journals.map((j, ji) =>
          ji === safeJIdx
            ? {
                ...j,
                pages: j.pages.map((p, pi) => (pi === safePIdx ? updatedPage : p)),
              }
            : j
        );

        return {
          ...prev,
          journals: nextJournals,
        };
      });
    },
    [pushHistory]
  );

  const handleUndo = useCallback(() => {
    if (undoStack.length === 0) return;
    const previousPage = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    setWorkspace((prev) => ({
      ...prev,
      journals: prev.journals.map((j) =>
        j.id === activeJournal.id
          ? {
              ...j,
              pages: j.pages.map((p) => (p.id === activePage.id ? previousPage : p)),
            }
          : j
      ),
    }));
    setSelectedElementId(null);
  }, [undoStack, activeJournal.id, activePage.id]);

  const handleSaveNow = () => {
    const ok = saveWorkspace(workspace);
    if (ok) {
      setJustSaved(true);
      window.setTimeout(() => setJustSaved(false), 1800);
    } else {
      showNotice('Could not save — browser storage is full.');
    }
  };

  // Journal actions
  const handleSelectJournal = (journalId: string) => {
    const target = workspace.journals.find((j) => j.id === journalId);
    if (!target) return;
    setWorkspace((prev) => ({
      ...prev,
      activeJournalId: target.id,
      activePageId: target.pages[0]?.id ?? prev.activePageId,
    }));
  };

  const handleCreateJournal = (name: string, coverColor: JournalCoverColor) => {
    const firstPageId = createId('page');
    const newJournal: JournalBook = {
      id: createId('journal'),
      name,
      coverColor,
      createdAt: Date.now(),
      pages: [
        {
          id: firstPageId,
          title: 'First Page',
          dateLabel: formatTodayLabel(),
          body: '',
          paper: 'cream',
          font: 'caveat',
          fontSize: 'md',
          ink: 'espresso',
          elements: [],
          updatedAt: Date.now(),
        },
      ],
    };
    setWorkspace((prev) => ({
      ...prev,
      journals: [...prev.journals, newJournal],
      activeJournalId: newJournal.id,
      activePageId: firstPageId,
    }));
    showNotice(`Created "${name}"`);
  };

  const handleRenameJournal = (journalId: string, newName: string) => {
    setWorkspace((prev) => ({
      ...prev,
      journals: prev.journals.map((j) => (j.id === journalId ? { ...j, name: newName } : j)),
    }));
  };

  const handleDeleteJournal = (journalId: string) => {
    if (workspace.journals.length <= 1) return;
    const remaining = workspace.journals.filter((j) => j.id !== journalId);
    const nextActive =
      workspace.activeJournalId === journalId ? remaining[0] : activeJournal;
    setWorkspace((prev) => ({
      ...prev,
      journals: remaining,
      activeJournalId: nextActive.id,
      activePageId: nextActive.pages[0]?.id ?? prev.activePageId,
    }));
  };

  // Page actions
  const handleSelectPage = (pageId: string) => {
    setWorkspace((prev) => ({
      ...prev,
      activePageId: pageId,
    }));
  };

  const handleAddPage = () => {
    const newPage: JournalPage = {
      id: createId('page'),
      title: 'Untitled Entry',
      dateLabel: formatTodayLabel(),
      body: '',
      paper: activePage.paper,
      font: activePage.font,
      fontSize: activePage.fontSize,
      ink: activePage.ink,
      elements: [],
      updatedAt: Date.now(),
    };
    setWorkspace((prev) => ({
      ...prev,
      activePageId: newPage.id,
      journals: prev.journals.map((j) =>
        j.id === activeJournal.id ? { ...j, pages: [...j.pages, newPage] } : j
      ),
    }));
    setIsReadingMode(false);
  };

  const handleDuplicatePage = (pageId: string) => {
    const source = activeJournal.pages.find((p) => p.id === pageId);
    if (!source) return;
    const copy: JournalPage = {
      ...structuredClone(source),
      id: createId('page'),
      title: `${source.title || 'Untitled'} (Copy)`,
      elements: source.elements.map((el) => ({ ...el, id: createId('el') })),
      updatedAt: Date.now(),
    };
    setWorkspace((prev) => ({
      ...prev,
      activePageId: copy.id,
      journals: prev.journals.map((j) =>
        j.id === activeJournal.id ? { ...j, pages: [...j.pages, copy] } : j
      ),
    }));
  };

  const handleDeletePage = (pageId: string) => {
    if (activeJournal.pages.length <= 1) return;
    const nextPages = activeJournal.pages.filter((p) => p.id !== pageId);
    const nextActivePageId =
      workspace.activePageId === pageId ? nextPages[0].id : workspace.activePageId;
    setWorkspace((prev) => ({
      ...prev,
      activePageId: nextActivePageId,
      journals: prev.journals.map((j) =>
        j.id === activeJournal.id ? { ...j, pages: nextPages } : j
      ),
    }));
  };

  const handleApplyTemplate = (template: JournalTemplate, asNewPage: boolean) => {
    const stampedElements: CanvasElement[] = template.elements.map((el) => ({
      ...(el as CanvasElement),
      id: createId('el'),
    }));

    if (asNewPage) {
      const newPage: JournalPage = {
        id: createId('page'),
        title: template.title,
        dateLabel: template.dateLabel,
        body: template.body,
        paper: template.paper,
        font: template.font,
        fontSize: template.fontSize,
        ink: template.ink,
        elements: stampedElements,
        updatedAt: Date.now(),
      };
      setWorkspace((prev) => ({
        ...prev,
        activePageId: newPage.id,
        journals: prev.journals.map((j) =>
          j.id === activeJournal.id ? { ...j, pages: [...j.pages, newPage] } : j
        ),
      }));
    } else {
      updateActivePage((page) => ({
        ...page,
        title: template.title,
        dateLabel: template.dateLabel,
        body: template.body,
        paper: template.paper,
        font: template.font,
        fontSize: template.fontSize,
        ink: template.ink,
        elements: stampedElements,
      }));
    }
    setIsReadingMode(false);
    showNotice(`Applied "${template.name}"`);
  };

  // Canvas element placement & manipulation
  const nextZIndex = useMemo(() => {
    const maxZ = activePage.elements.reduce((acc, el) => Math.max(acc, el.zIndex), 1);
    return maxZ + 1;
  }, [activePage.elements]);

  const handleAddSticker = (stickerId: string) => {
    const def = getStickerById(stickerId);
    const id = createId('el');
    const offset = (activePage.elements.length % 5) * 18;
    const newEl: CanvasElement = {
      id,
      type: 'sticker',
      stickerId: def.id,
      x: 470 + offset,
      y: 220 + offset,
      width: def.defaultWidth,
      height: def.defaultHeight,
      rotation: Math.round((Math.random() - 0.5) * 16),
      zIndex: nextZIndex,
    };
    updateActivePage((p) => ({ ...p, elements: [...p.elements, newEl] }));
    setSelectedElementId(id);
    setIsReadingMode(false);
  };

  const handleAddWashi = (washiId: string) => {
    const id = createId('el');
    const offset = (activePage.elements.length % 4) * 20;
    const newEl: CanvasElement = {
      id,
      type: 'washi',
      washiId,
      x: 440 + offset,
      y: 160 + offset,
      width: 148,
      height: 28,
      rotation: Math.round((Math.random() - 0.5) * 14),
      zIndex: nextZIndex,
    };
    updateActivePage((p) => ({ ...p, elements: [...p.elements, newEl] }));
    setSelectedElementId(id);
    setIsReadingMode(false);
  };

  const handleAddNote = () => {
    const id = createId('el');
    const colors = ['cream', 'blush', 'lavender', 'sage'] as const;
    const noteColor = colors[activePage.elements.length % colors.length];
    const newEl: CanvasElement = {
      id,
      type: 'note',
      text: '',
      noteColor,
      font: activePage.font,
      ink: activePage.ink,
      x: 430,
      y: 260,
      width: 210,
      height: 175,
      rotation: -2,
      zIndex: nextZIndex,
    };
    updateActivePage((p) => ({ ...p, elements: [...p.elements, newEl] }));
    setSelectedElementId(id);
    setIsReadingMode(false);
  };

  const handleAddPhotoToPage = useCallback(
    (photo: PhotoLibraryItem) => {
      const id = createId('el');
      const offset = (activePage.elements.length % 4) * 18;
      const newEl: CanvasElement = {
        id,
        type: 'photo',
        src: photo.src,
        caption: photo.name.replace(/\.[^/.]+$/, '').slice(0, 28),
        frameStyle: selectedFrameStyle,
        x: 430 + offset,
        y: 150 + offset,
        width: 210,
        height: 248,
        rotation: Math.round((Math.random() - 0.5) * 10),
        zIndex: nextZIndex,
      };
      updateActivePage((p) => ({ ...p, elements: [...p.elements, newEl] }));
      setSelectedElementId(id);
      setIsReadingMode(false);
    },
    [activePage.elements.length, nextZIndex, selectedFrameStyle, updateActivePage]
  );

  const handleUploadPhotos = async (files: FileList) => {
    const fileArray = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (fileArray.length === 0) {
      showNotice('Please select valid image files.');
      return;
    }

    try {
      const uploadedItems: PhotoLibraryItem[] = [];
      for (const file of fileArray) {
        const compressedSrc = await compressImageFile(file);
        uploadedItems.push({
          id: createId('photo'),
          name: file.name.replace(/\.[^/.]+$/, '') || 'Memory',
          src: compressedSrc,
          addedAt: Date.now(),
        });
      }

      setWorkspace((prev) => ({
        ...prev,
        photos: [...uploadedItems, ...prev.photos],
      }));

      // Automatically pin the first uploaded photo onto the active page
      if (uploadedItems[0]) {
        handleAddPhotoToPage(uploadedItems[0]);
      }
      showNotice(
        uploadedItems.length === 1
          ? 'Photo pinned to your page!'
          : `${uploadedItems.length} photos added to your tray!`
      );
    } catch {
      showNotice('Could not process one of the selected images.');
    }
  };

  const handleDeletePhotoFromLibrary = (photoId: string) => {
    setWorkspace((prev) => ({
      ...prev,
      photos: prev.photos.filter((p) => p.id !== photoId),
    }));
  };

  const handleUpdateElement = useCallback(
    (id: string, patch: Partial<CanvasElement>, commitHistory = false) => {
      updateActivePage(
        (page) => ({
          ...page,
          elements: page.elements.map((el) =>
            el.id === id ? ({ ...el, ...patch } as CanvasElement) : el
          ),
        }),
        commitHistory
      );
    },
    [updateActivePage]
  );

  const handleDeleteElement = useCallback(
    (id: string) => {
      updateActivePage((page) => ({
        ...page,
        elements: page.elements.filter((el) => el.id !== id),
      }));
      setSelectedElementId((prev) => (prev === id ? null : prev));
    },
    [updateActivePage]
  );

  const handleDuplicateElement = useCallback(
    (id: string) => {
      const source = activePage.elements.find((el) => el.id === id);
      if (!source) return;
      const newId = createId('el');
      const copy: CanvasElement = {
        ...structuredClone(source),
        id: newId,
        x: source.x + 24,
        y: source.y + 24,
        zIndex: nextZIndex,
      };
      updateActivePage((page) => ({
        ...page,
        elements: [...page.elements, copy],
      }));
      setSelectedElementId(newId);
    },
    [activePage.elements, nextZIndex, updateActivePage]
  );

  const handleBringForward = useCallback(
    (id: string) => {
      updateActivePage((page) => {
        const maxZ = page.elements.reduce((m, el) => Math.max(m, el.zIndex), 1);
        return {
          ...page,
          elements: page.elements.map((el) =>
            el.id === id ? { ...el, zIndex: maxZ + 1 } : el
          ),
        };
      });
    },
    [updateActivePage]
  );

  const handleSendBackward = useCallback(
    (id: string) => {
      updateActivePage((page) => ({
        ...page,
        elements: page.elements.map((el) =>
          el.id === id ? { ...el, zIndex: Math.max(1, el.zIndex - 1) } : el
        ),
      }));
    },
    [updateActivePage]
  );

  // Quick text inserts
  const handleInsertHeading = () => {
    const textarea = bodyTextareaRef.current;
    const snippet = '\n— Little Highlights —\n';
    if (textarea) {
      const start = textarea.selectionStart ?? activePage.body.length;
      const end = textarea.selectionEnd ?? activePage.body.length;
      const nextBody =
        activePage.body.slice(0, start) + snippet + activePage.body.slice(end);
      updateActivePage((p) => ({ ...p, body: nextBody }));
      window.requestAnimationFrame(() => {
        textarea.focus();
        const pos = start + snippet.length;
        textarea.setSelectionRange(pos, pos);
      });
    } else {
      updateActivePage((p) => ({ ...p, body: p.body + snippet }));
    }
    setIsReadingMode(false);
  };

  const handleInsertDate = () => {
    const today = formatTodayLabel();
    updateActivePage((p) => ({ ...p, dateLabel: today }));
    showNotice('Stamped today’s date');
  };

  // Keyboard shortcuts for selected canvas elements
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName;
      const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';

      if (e.key === 'Escape') {
        setSelectedElementId(null);
        return;
      }

      if (!selectedElementId || isTyping || isReadingMode) return;

      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        handleDeleteElement(selectedElementId);
      } else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        const step = e.shiftKey ? 12 : 3;
        const el = activePage.elements.find((item) => item.id === selectedElementId);
        if (!el) return;
        const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
        const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;
        handleUpdateElement(el.id, { x: el.x + dx, y: el.y + dy }, true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    selectedElementId,
    isReadingMode,
    activePage.elements,
    handleDeleteElement,
    handleUpdateElement,
  ]);

  return (
    <div className="h-screen w-full flex flex-col overflow-hidden desk-backdrop text-[#362B28]">
      <Header
        journalName={activeJournal.name}
        pageTitle={activePage.title}
        isReadingMode={isReadingMode}
        justSaved={justSaved}
        onToggleSidebar={() => setIsMobileSidebarOpen((v) => !v)}
        onToggleReadingMode={() => {
          setIsReadingMode((v) => !v);
          setSelectedElementId(null);
        }}
        onSaveNow={handleSaveNow}
        onAddPage={handleAddPage}
      />

      <div className="flex-1 flex min-h-0 relative">
        <Sidebar
          isOpen={isMobileSidebarOpen}
          activeTab={activeTab}
          journals={workspace.journals}
          activeJournal={activeJournal}
          activePageId={activePage.id}
          photos={workspace.photos}
          selectedFrameStyle={selectedFrameStyle}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          onChangeTab={setActiveTab}
          onSelectJournal={handleSelectJournal}
          onCreateJournal={handleCreateJournal}
          onRenameJournal={handleRenameJournal}
          onDeleteJournal={handleDeleteJournal}
          onSelectPage={handleSelectPage}
          onAddPage={handleAddPage}
          onDuplicatePage={handleDuplicatePage}
          onDeletePage={handleDeletePage}
          onApplyTemplate={handleApplyTemplate}
          onAddSticker={handleAddSticker}
          onAddWashi={handleAddWashi}
          onChangeFrameStyle={setSelectedFrameStyle}
          onUploadPhotos={handleUploadPhotos}
          onAddPhotoToPage={handleAddPhotoToPage}
          onDeletePhotoFromLibrary={handleDeletePhotoFromLibrary}
        />

        {/* Center Journal Workspace */}
        <main
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedElementId(null);
            }
          }}
          className="flex-1 overflow-y-auto stationery-scroll px-3 sm:px-6 lg:px-10 py-5 pb-14 flex flex-col items-center"
        >
          {!isReadingMode && (
            <PaperToolbar
              paper={activePage.paper}
              font={activePage.font}
              fontSize={activePage.fontSize}
              ink={activePage.ink}
              canUndo={undoStack.length > 0}
              onChangePaper={(paper: PaperStyle) =>
                updateActivePage((p) => ({ ...p, paper }))
              }
              onChangeFont={(font: HandwritingFont) =>
                updateActivePage((p) => ({ ...p, font }))
              }
              onChangeFontSize={(fontSize: FontSizeOption) =>
                updateActivePage((p) => ({ ...p, fontSize }))
              }
              onChangeInk={(ink: InkColor) =>
                updateActivePage((p) => ({ ...p, ink }))
              }
              onInsertHeading={handleInsertHeading}
              onInsertDate={handleInsertDate}
              onAddStickyNote={handleAddNote}
              onUndo={handleUndo}
            />
          )}

          <JournalPageCanvas
            page={activePage}
            pageIndex={activePageIndex}
            totalPages={activeJournal.pages.length}
            selectedElementId={selectedElementId}
            isReadingMode={isReadingMode}
            bodyTextareaRef={bodyTextareaRef}
            onSelectElement={setSelectedElementId}
            onUpdatePageMeta={(patch) =>
              updateActivePage((p) => ({ ...p, ...patch }), false)
            }
            onUpdateElement={handleUpdateElement}
            onDeleteElement={handleDeleteElement}
            onDuplicateElement={handleDuplicateElement}
            onBringForward={handleBringForward}
            onSendBackward={handleSendBackward}
            onPrevPage={() => {
              if (activePageIndex > 0) {
                handleSelectPage(activeJournal.pages[activePageIndex - 1].id);
              }
            }}
            onNextPage={() => {
              if (activePageIndex < activeJournal.pages.length - 1) {
                handleSelectPage(activeJournal.pages[activePageIndex + 1].id);
              }
            }}
          />
        </main>

        {/* Quiet Stationery Toast Notice */}
        {notice && (
          <div
            role="status"
            aria-live="polite"
            className="no-print fixed bottom-5 right-5 z-50 bg-[#362B28] text-[#FAF6F0] text-xs font-medium px-4 py-2.5 rounded-xl shadow-lg"
          >
            {notice}
          </div>
        )}
      </div>
    </div>
  );
}
