export type PaperStyle =
  | 'cream'
  | 'lined'
  | 'dotted'
  | 'grid'
  | 'parchment'
  | 'blush'
  | 'lavender';

export type HandwritingFont =
  | 'caveat'
  | 'patrick'
  | 'homemade'
  | 'indie'
  | 'lora';

export type InkColor =
  | 'espresso'
  | 'rosewood'
  | 'plum'
  | 'sage'
  | 'charcoal'
  | 'indigo';

export type FontSizeOption = 'sm' | 'md' | 'lg' | 'xl';

export type PolaroidStyle = 'classic' | 'blush' | 'lavender' | 'vintage' | 'scallop';

export type SidebarTab = 'journals' | 'pages' | 'templates' | 'stickers' | 'photos';

export type StickerCategory =
  | 'all'
  | 'flowers'
  | 'bows'
  | 'butterflies'
  | 'stars-hearts'
  | 'cats'
  | 'coffee'
  | 'doodles'
  | 'washi';

export interface BaseCanvasElement {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  zIndex: number;
}

export interface StickerElement extends BaseCanvasElement {
  type: 'sticker';
  stickerId: string;
}

export interface WashiElement extends BaseCanvasElement {
  type: 'washi';
  washiId: string;
}

export interface PhotoElement extends BaseCanvasElement {
  type: 'photo';
  src: string;
  caption: string;
  frameStyle: PolaroidStyle;
}

export interface NoteElement extends BaseCanvasElement {
  type: 'note';
  text: string;
  noteColor: 'cream' | 'blush' | 'lavender' | 'sage';
  font: HandwritingFont;
  ink: InkColor;
}

export type CanvasElement =
  | StickerElement
  | WashiElement
  | PhotoElement
  | NoteElement;

export interface JournalPage {
  id: string;
  title: string;
  dateLabel: string;
  body: string;
  paper: PaperStyle;
  font: HandwritingFont;
  fontSize: FontSizeOption;
  ink: InkColor;
  elements: CanvasElement[];
  updatedAt: number;
}

export type JournalCoverColor = 'blush' | 'lavender' | 'cream' | 'sage' | 'cocoa';

export interface JournalBook {
  id: string;
  name: string;
  coverColor: JournalCoverColor;
  pages: JournalPage[];
  createdAt: number;
}

export interface PhotoLibraryItem {
  id: string;
  name: string;
  src: string;
  isSample?: boolean;
  addedAt: number;
}

export interface DiaryWorkspaceState {
  journals: JournalBook[];
  activeJournalId: string;
  activePageId: string;
  photos: PhotoLibraryItem[];
}

export type TemplateElement =
  | Omit<StickerElement, 'id'>
  | Omit<WashiElement, 'id'>
  | Omit<PhotoElement, 'id'>
  | Omit<NoteElement, 'id'>;

export interface JournalTemplate {
  id: string;
  name: string;
  subtitle: string;
  paper: PaperStyle;
  font: HandwritingFont;
  fontSize: FontSizeOption;
  ink: InkColor;
  title: string;
  dateLabel: string;
  body: string;
  elements: TemplateElement[];
}
