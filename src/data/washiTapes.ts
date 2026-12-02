export interface WashiTapeDef {
  id: string;
  name: string;
  backgroundStyle: string;
  borderColor?: string;
}

export const WASHI_TAPES: WashiTapeDef[] = [
  {
    id: 'washi-blush-gingham',
    name: 'Blush Gingham',
    backgroundStyle: `
      repeating-linear-gradient(0deg, rgba(235, 168, 179, 0.42) 0px, rgba(235, 168, 179, 0.42) 8px, transparent 8px, transparent 16px),
      repeating-linear-gradient(90deg, rgba(235, 168, 179, 0.42) 0px, rgba(235, 168, 179, 0.42) 8px, rgba(253, 246, 247, 0.72) 8px, rgba(253, 246, 247, 0.72) 16px)
    `,
  },
  {
    id: 'washi-lavender-dots',
    name: 'Lavender Polka',
    backgroundStyle: `
      radial-gradient(rgba(255, 255, 255, 0.85) 2.2px, transparent 2.5px) 0 0 / 12px 12px,
      radial-gradient(rgba(255, 255, 255, 0.85) 2.2px, transparent 2.5px) 6px 6px / 12px 12px,
      linear-gradient(135deg, rgba(203, 187, 228, 0.78), rgba(188, 171, 219, 0.78))
    `,
  },
  {
    id: 'washi-sage-stripes',
    name: 'Sage Stripes',
    backgroundStyle: `
      repeating-linear-gradient(
        -45deg,
        rgba(179, 198, 174, 0.72),
        rgba(179, 198, 174, 0.72) 6px,
        rgba(244, 247, 240, 0.82) 6px,
        rgba(244, 247, 240, 0.82) 12px
      )
    `,
  },
  {
    id: 'washi-gold-cream',
    name: 'Cream & Gold Foil',
    backgroundStyle: `
      radial-gradient(rgba(201, 164, 92, 0.72) 1.5px, transparent 2px) 2px 3px / 14px 14px,
      linear-gradient(90deg, rgba(247, 236, 217, 0.85), rgba(242, 228, 204, 0.85))
    `,
  },
  {
    id: 'washi-rose-stripe',
    name: 'Vintage Rose Stripe',
    backgroundStyle: `
      repeating-linear-gradient(
        90deg,
        rgba(227, 176, 184, 0.65) 0px,
        rgba(227, 176, 184, 0.65) 10px,
        rgba(248, 238, 232, 0.78) 10px,
        rgba(248, 238, 232, 0.78) 14px,
        rgba(208, 149, 159, 0.58) 14px,
        rgba(208, 149, 159, 0.58) 17px,
        rgba(248, 238, 232, 0.78) 17px,
        rgba(248, 238, 232, 0.78) 24px
      )
    `,
  },
  {
    id: 'washi-kraft-linen',
    name: 'Kraft Parchment',
    backgroundStyle: `
      repeating-linear-gradient(0deg, rgba(168, 139, 107, 0.12) 0px, rgba(168, 139, 107, 0.12) 1px, transparent 1px, transparent 4px),
      linear-gradient(120deg, rgba(218, 196, 167, 0.76), rgba(206, 180, 148, 0.78))
    `,
  },
  {
    id: 'washi-sky-check',
    name: 'Periwinkle Check',
    backgroundStyle: `
      repeating-linear-gradient(0deg, rgba(169, 191, 224, 0.45) 0px, rgba(169, 191, 224, 0.45) 7px, transparent 7px, transparent 14px),
      repeating-linear-gradient(90deg, rgba(169, 191, 224, 0.45) 0px, rgba(169, 191, 224, 0.45) 7px, rgba(243, 247, 252, 0.75) 7px, rgba(243, 247, 252, 0.75) 14px)
    `,
  },
  {
    id: 'washi-peach-hearts',
    name: 'Blush Grid',
    backgroundStyle: `
      linear-gradient(to right, rgba(201, 137, 148, 0.35) 1px, transparent 1px) 0 0 / 10px 10px,
      linear-gradient(to bottom, rgba(201, 137, 148, 0.35) 1px, transparent 1px) 0 0 / 10px 10px,
      rgba(250, 226, 228, 0.78)
    `,
  },
];

export function getWashiById(id: string): WashiTapeDef {
  return WASHI_TAPES.find((w) => w.id === id) ?? WASHI_TAPES[0];
}
