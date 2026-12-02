import React from 'react';
import { StickerCategory } from '../types/journal';

export interface StickerDef {
  id: string;
  name: string;
  category: Exclude<StickerCategory, 'all' | 'washi'>;
  defaultWidth: number;
  defaultHeight: number;
  render: () => React.ReactNode;
}

export const STICKERS: StickerDef[] = [
  // FLOWERS
  {
    id: 'flower-rosebud',
    name: 'Blush Rose',
    category: 'flowers',
    defaultWidth: 88,
    defaultHeight: 88,
    render: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <path d="M50 86 C48 70 49 58 50 48" stroke="#7A9472" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M50 70 C36 68 30 58 34 52 C40 53 46 60 50 67Z" fill="#9BB592" stroke="#627B5A" strokeWidth="1.5" />
        <path d="M50 64 C64 62 71 52 66 46 C60 47 54 55 50 62Z" fill="#A9C1A0" stroke="#627B5A" strokeWidth="1.5" />
        <circle cx="50" cy="34" r="19" fill="#F2B8C2" stroke="#C57B89" strokeWidth="1.6" />
        <path d="M35 32 C38 19 62 19 65 32 C61 42 39 42 35 32Z" fill="#F8CFD6" stroke="#C57B89" strokeWidth="1.4" />
        <path d="M41 31 C44 23 56 23 58 31 C56 37 44 37 41 31Z" fill="#E397A5" stroke="#B66877" strokeWidth="1.3" />
        <path d="M46 30 C48 26 53 27 53 31 C52 34 47 33 46 30Z" fill="#CC7989" />
      </svg>
    ),
  },
  {
    id: 'flower-daisy',
    name: 'Cream Daisy',
    category: 'flowers',
    defaultWidth: 84,
    defaultHeight: 84,
    render: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <g transform="translate(50 50)">
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-24"
              rx="8.5"
              ry="17"
              fill="#FFFDF8"
              stroke="#D8CBB8"
              strokeWidth="1.4"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="13" fill="#F4CC6E" stroke="#C89E44" strokeWidth="1.5" />
          <circle cx="-4" cy="-3" r="1.5" fill="#C89E44" />
          <circle cx="4" cy="-2" r="1.5" fill="#C89E44" />
          <circle cx="0" cy="4" r="1.5" fill="#C89E44" />
        </g>
      </svg>
    ),
  },
  {
    id: 'flower-lavender',
    name: 'Lavender Sprig',
    category: 'flowers',
    defaultWidth: 78,
    defaultHeight: 102,
    render: () => (
      <svg viewBox="0 0 90 120" className="w-full h-full">
        <path d="M45 108 Q44 68 47 22" stroke="#789070" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M45 94 Q32 86 28 76 Q38 80 45 90Z" fill="#9BB192" />
        <path d="M46 88 Q60 80 63 70 Q54 74 46 84Z" fill="#9BB192" />
        {[
          [47, 20],
          [40, 29],
          [54, 30],
          [39, 41],
          [54, 42],
          [40, 53],
          [53, 54],
          [42, 65],
          [51, 66],
        ].map(([cx, cy], idx) => (
          <ellipse
            key={idx}
            cx={cx}
            cy={cy}
            rx="6"
            ry="8"
            fill={idx % 2 === 0 ? '#BCA9DC' : '#CEBEE8'}
            stroke="#8B74B2"
            strokeWidth="1.3"
            transform={`rotate(${idx % 2 === 0 ? -18 : 18} ${cx} ${cy})`}
          />
        ))}
      </svg>
    ),
  },
  {
    id: 'flower-sakura',
    name: 'Cherry Blossom',
    category: 'flowers',
    defaultWidth: 82,
    defaultHeight: 82,
    render: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <g transform="translate(50 50)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <path
              key={deg}
              d="M0 0 C-14 -14 -16 -34 -3 -38 L0 -31 L3 -38 C16 -34 14 -14 0 0Z"
              fill="#FAD6DE"
              stroke="#D891A1"
              strokeWidth="1.4"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="8" fill="#F29CB0" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="0"
              x2="0"
              y2="-14"
              stroke="#B55B70"
              strokeWidth="1.3"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
      </svg>
    ),
  },

  // BOWS & RIBBONS
  {
    id: 'bow-blush',
    name: 'Blush Silk Bow',
    category: 'bows',
    defaultWidth: 96,
    defaultHeight: 74,
    render: () => (
      <svg viewBox="0 0 120 90" className="w-full h-full">
        <path d="M56 44 L34 78 L46 73 L53 82 L60 48Z" fill="#F0B7C2" stroke="#BE7887" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M64 44 L86 78 L74 73 L67 82 L60 48Z" fill="#F0B7C2" stroke="#BE7887" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M56 41 C30 14 10 24 14 44 C18 60 40 56 56 45Z" fill="#F7CCD4" stroke="#BE7887" strokeWidth="1.7" />
        <path d="M64 41 C90 14 110 24 106 44 C102 60 80 56 64 45Z" fill="#F7CCD4" stroke="#BE7887" strokeWidth="1.7" />
        <path d="M22 39 C32 36 42 39 50 42" stroke="#BE7887" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d="M98 39 C88 36 78 39 70 42" stroke="#BE7887" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <rect x="52" y="34" width="16" height="16" rx="6" fill="#E89FAD" stroke="#BE7887" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    id: 'bow-lavender',
    name: 'Lavender Ribbon',
    category: 'bows',
    defaultWidth: 96,
    defaultHeight: 76,
    render: () => (
      <svg viewBox="0 0 120 90" className="w-full h-full">
        <path d="M55 46 Q42 66 28 80 Q44 76 58 50Z" fill="#C9B8E4" stroke="#8570A8" strokeWidth="1.6" />
        <path d="M65 46 Q78 66 92 80 Q76 76 62 50Z" fill="#C9B8E4" stroke="#8570A8" strokeWidth="1.6" />
        <path d="M55 40 C26 16 12 30 18 46 C24 58 44 52 55 44Z" fill="#DDD1F0" stroke="#8570A8" strokeWidth="1.7" />
        <path d="M65 40 C94 16 108 30 102 46 C96 58 76 52 65 44Z" fill="#DDD1F0" stroke="#8570A8" strokeWidth="1.7" />
        <circle cx="60" cy="42" r="9" fill="#B5A0D8" stroke="#8570A8" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    id: 'bow-ribbon-banner',
    name: 'Cream Ribbon Banner',
    category: 'bows',
    defaultWidth: 128,
    defaultHeight: 54,
    render: () => (
      <svg viewBox="0 0 160 68" className="w-full h-full">
        <path d="M8 22 L34 22 L34 48 L8 48 L18 35Z" fill="#EADCCF" stroke="#B69E8B" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M152 22 L126 22 L126 48 L152 48 L142 35Z" fill="#EADCCF" stroke="#B69E8B" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="26" y="14" width="108" height="36" rx="4" fill="#FDF8F1" stroke="#B69E8B" strokeWidth="1.6" />
        <rect x="31" y="19" width="98" height="26" rx="2" fill="none" stroke="#D8C3B2" strokeWidth="1" strokeDasharray="3 2" />
        <text x="80" y="37" textAnchor="middle" fill="#6F564B" fontSize="13" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontWeight="600">
          sweet memories
        </text>
      </svg>
    ),
  },

  // BUTTERFLIES
  {
    id: 'butterfly-pink',
    name: 'Blush Butterfly',
    category: 'butterflies',
    defaultWidth: 88,
    defaultHeight: 76,
    render: () => (
      <svg viewBox="0 0 110 95" className="w-full h-full">
        <path d="M53 43 C34 10 8 18 14 41 C18 53 38 52 53 47Z" fill="#F8C8D2" stroke="#BC7A88" strokeWidth="1.6" />
        <path d="M57 43 C76 10 102 18 96 41 C92 53 72 52 57 47Z" fill="#F8C8D2" stroke="#BC7A88" strokeWidth="1.6" />
        <path d="M53 48 C34 52 22 72 34 80 C44 86 52 69 54 52Z" fill="#FBE0E6" stroke="#BC7A88" strokeWidth="1.6" />
        <path d="M57 48 C76 52 88 72 76 80 C66 86 58 69 56 52Z" fill="#FBE0E6" stroke="#BC7A88" strokeWidth="1.6" />
        <circle cx="31" cy="34" r="5" fill="#FFF7F8" opacity="0.85" />
        <circle cx="79" cy="34" r="5" fill="#FFF7F8" opacity="0.85" />
        <rect x="52.5" y="29" width="5" height="34" rx="2.5" fill="#6D5456" />
        <path d="M54 30 Q46 18 40 20" stroke="#6D5456" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M56 30 Q64 18 70 20" stroke="#6D5456" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'butterfly-lavender',
    name: 'Lavender Moth',
    category: 'butterflies',
    defaultWidth: 90,
    defaultHeight: 74,
    render: () => (
      <svg viewBox="0 0 110 90" className="w-full h-full">
        <path d="M53 42 C30 14 10 26 16 46 C22 58 42 52 53 46Z" fill="#D5C6EC" stroke="#8570A9" strokeWidth="1.6" />
        <path d="M57 42 C80 14 100 26 94 46 C88 58 68 52 57 46Z" fill="#D5C6EC" stroke="#8570A9" strokeWidth="1.6" />
        <path d="M53 47 C36 53 26 70 37 76 C46 80 53 64 54 50Z" fill="#E8DEF6" stroke="#8570A9" strokeWidth="1.6" />
        <path d="M57 47 C74 53 84 70 73 76 C64 80 57 64 56 50Z" fill="#E8DEF6" stroke="#8570A9" strokeWidth="1.6" />
        <circle cx="32" cy="39" r="4" fill="#F2D489" stroke="#8570A9" strokeWidth="1" />
        <circle cx="78" cy="39" r="4" fill="#F2D489" stroke="#8570A9" strokeWidth="1" />
        <ellipse cx="55" cy="47" rx="3.5" ry="15" fill="#68577D" />
      </svg>
    ),
  },

  // STARS & HEARTS
  {
    id: 'heart-wax-seal',
    name: 'Heart Wax Seal',
    category: 'stars-hearts',
    defaultWidth: 74,
    defaultHeight: 74,
    render: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <path
          d="M50 11 C61 9 67 16 74 17 C83 18 89 27 87 37 C85 45 92 52 88 61 C84 69 79 75 74 82 C67 90 56 87 49 89 C40 92 31 86 25 81 C18 76 12 69 13 59 C14 50 9 43 13 33 C17 24 23 18 32 16 C40 15 43 12 50 11Z"
          fill="#DA8794"
          stroke="#B4606E"
          strokeWidth="1.8"
        />
        <circle cx="50" cy="50" r="24" fill="none" stroke="#B4606E" strokeWidth="1.4" opacity="0.65" />
        <path
          d="M50 64 C50 64 34 54 34 43 C34 37 39 33 44 33 C47 33 49 35 50 37 C51 35 53 33 56 33 C61 33 66 37 66 43 C66 54 50 64 50 64Z"
          fill="#F4C5CD"
          stroke="#A85261"
          strokeWidth="1.3"
        />
      </svg>
    ),
  },
  {
    id: 'heart-puffy',
    name: 'Pastel Heart',
    category: 'stars-hearts',
    defaultWidth: 70,
    defaultHeight: 68,
    render: () => (
      <svg viewBox="0 0 100 95" className="w-full h-full">
        <path
          d="M50 82 C50 82 14 59 14 34 C14 20 25 12 36 12 C43 12 47 16 50 21 C53 16 57 12 64 12 C75 12 86 20 86 34 C86 59 50 82 50 82Z"
          fill="#F7BEC8"
          stroke="#D38090"
          strokeWidth="2.2"
        />
        <path d="M27 28 C29 22 35 20 39 22" stroke="#FFF9FA" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  {
    id: 'star-cluster',
    name: 'Golden Stars',
    category: 'stars-hearts',
    defaultWidth: 84,
    defaultHeight: 84,
    render: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <path
          d="M46 14 L52 34 L72 34 L56 46 L62 66 L46 54 L30 66 L36 46 L20 34 L40 34 Z"
          fill="#F7DC88"
          stroke="#C59C43"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M78 58 L81 66 L89 66 L83 71 L85 79 L78 74 L71 79 L73 71 L67 66 L75 66 Z"
          fill="#FBE7A6"
          stroke="#C59C43"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M24 68 L26 73 L31 73 L27 76 L28 81 L24 78 L20 81 L21 76 L17 73 L22 73 Z"
          fill="#FBE7A6"
          stroke="#C59C43"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'sparkles-pastel',
    name: 'Twinkle Sparkles',
    category: 'stars-hearts',
    defaultWidth: 74,
    defaultHeight: 74,
    render: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <path d="M44 12 Q47 42 74 44 Q47 47 44 76 Q41 47 14 44 Q41 42 44 12Z" fill="#FBE192" stroke="#C59C43" strokeWidth="1.6" />
        <path d="M77 62 Q79 73 89 74 Q79 76 77 86 Q75 76 65 74 Q75 73 77 62Z" fill="#DFCEF2" stroke="#8C73AE" strokeWidth="1.4" />
        <circle cx="24" cy="24" r="3.5" fill="#F5BAC6" />
      </svg>
    ),
  },

  // CATS
  {
    id: 'cat-sleeping',
    name: 'Sleeping Kitty',
    category: 'cats',
    defaultWidth: 96,
    defaultHeight: 78,
    render: () => (
      <svg viewBox="0 0 120 96" className="w-full h-full">
        <ellipse cx="62" cy="62" rx="36" ry="22" fill="#FFFDF9" stroke="#7A655C" strokeWidth="2" />
        <path d="M88 64 Q108 60 102 47 Q96 42 90 50" fill="none" stroke="#7A655C" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="42" cy="48" r="20" fill="#FFFDF9" stroke="#7A655C" strokeWidth="2" />
        <path d="M26 36 L24 18 L39 29Z" fill="#F5D3B3" stroke="#7A655C" strokeWidth="2" strokeLinejoin="round" />
        <path d="M58 36 L60 18 L45 29Z" fill="#E8B89A" stroke="#7A655C" strokeWidth="2" strokeLinejoin="round" />
        <path d="M54 34 Q63 40 58 51 Q48 48 54 34Z" fill="#E8B89A" opacity="0.7" />
        <path d="M32 49 Q35 52 38 49" stroke="#624E46" strokeWidth="1.7" fill="none" strokeLinecap="round" />
        <path d="M46 49 Q49 52 52 49" stroke="#624E46" strokeWidth="1.7" fill="none" strokeLinecap="round" />
        <circle cx="31" cy="53" r="3" fill="#F6B9C3" />
        <circle cx="53" cy="53" r="3" fill="#F6B9C3" />
        <path d="M40 53 Q42 56 44 53" stroke="#624E46" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <circle cx="76" cy="53" r="7" fill="#E8B89A" opacity="0.6" />
      </svg>
    ),
  },
  {
    id: 'cat-peeking',
    name: 'Peeking Cream Cat',
    category: 'cats',
    defaultWidth: 84,
    defaultHeight: 84,
    render: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <path d="M22 84 C20 56 26 42 50 42 C74 42 80 56 78 84Z" fill="#FBF3E8" stroke="#7D685D" strokeWidth="2" />
        <path d="M28 45 L24 21 L44 35Z" fill="#FBF3E8" stroke="#7D685D" strokeWidth="2" strokeLinejoin="round" />
        <path d="M72 45 L76 21 L56 35Z" fill="#FBF3E8" stroke="#7D685D" strokeWidth="2" strokeLinejoin="round" />
        <path d="M30 41 L28 28 L39 36Z" fill="#F5C3CC" />
        <path d="M70 41 L72 28 L61 36Z" fill="#F5C3CC" />
        <circle cx="39" cy="57" r="2.8" fill="#4E3F38" />
        <circle cx="61" cy="57" r="2.8" fill="#4E3F38" />
        <circle cx="33" cy="63" r="3.5" fill="#F6BCC6" />
        <circle cx="67" cy="63" r="3.5" fill="#F6BCC6" />
        <path d="M47 62 Q50 65 53 62" stroke="#4E3F38" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <line x1="16" y1="58" x2="27" y2="60" stroke="#7D685D" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="16" y1="64" x2="27" y2="64" stroke="#7D685D" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="84" y1="58" x2="73" y2="60" stroke="#7D685D" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="84" y1="64" x2="73" y2="64" stroke="#7D685D" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },

  // COFFEE & TEA
  {
    id: 'coffee-latte',
    name: 'Heart Latte',
    category: 'coffee',
    defaultWidth: 86,
    defaultHeight: 82,
    render: () => (
      <svg viewBox="0 0 110 100" className="w-full h-full">
        <ellipse cx="52" cy="80" rx="38" ry="10" fill="#F4EDE3" stroke="#9B8575" strokeWidth="1.6" />
        <path d="M76 42 C89 42 89 62 75 62" fill="none" stroke="#9B8575" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M26 38 L78 38 C76 68 68 77 52 77 C36 77 28 68 26 38Z" fill="#FFFDF9" stroke="#9B8575" strokeWidth="1.8" />
        <ellipse cx="52" cy="38" rx="26" ry="8" fill="#C99E7A" stroke="#9B8575" strokeWidth="1.6" />
        <path d="M52 43 C52 43 44 38 44 35 C44 33 46 32 48 32 C50 32 51 33 52 34 C53 33 54 32 56 32 C58 32 60 33 60 35 C60 38 52 43 52 43Z" fill="#FFF9F2" />
        <path d="M40 24 Q37 18 41 12" stroke="#C7B6A8" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M54 22 Q51 15 55 9" stroke="#C7B6A8" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'coffee-teacup',
    name: 'Floral Teacup',
    category: 'coffee',
    defaultWidth: 88,
    defaultHeight: 78,
    render: () => (
      <svg viewBox="0 0 110 95" className="w-full h-full">
        <ellipse cx="53" cy="76" rx="40" ry="9" fill="#FBEFF2" stroke="#B68A95" strokeWidth="1.6" />
        <path d="M77 40 C91 40 91 58 76 58" fill="none" stroke="#B68A95" strokeWidth="4" strokeLinecap="round" />
        <path d="M28 36 L78 36 C77 63 66 72 53 72 C40 72 29 63 28 36Z" fill="#FFF7F9" stroke="#B68A95" strokeWidth="1.7" />
        <ellipse cx="53" cy="36" rx="25" ry="7" fill="#E3B391" stroke="#B68A95" strokeWidth="1.5" />
        <circle cx="46" cy="53" r="4" fill="#F1A9B8" />
        <circle cx="59" cy="50" r="3.5" fill="#CBB8E6" />
        <circle cx="53" cy="57" r="2.5" fill="#F3D27A" />
      </svg>
    ),
  },
  {
    id: 'coffee-croissant',
    name: 'Warm Croissant',
    category: 'coffee',
    defaultWidth: 90,
    defaultHeight: 68,
    render: () => (
      <svg viewBox="0 0 120 88" className="w-full h-full">
        <path d="M18 54 C14 36 34 22 60 22 C86 22 106 36 102 54 C96 64 82 60 76 54 C68 58 52 58 44 54 C38 60 24 64 18 54Z" fill="#E9BC7D" stroke="#A6743D" strokeWidth="1.8" />
        <path d="M40 24 Q45 40 44 54" stroke="#A6743D" strokeWidth="1.6" fill="none" />
        <path d="M80 24 Q75 40 76 54" stroke="#A6743D" strokeWidth="1.6" fill="none" />
        <path d="M58 22 Q60 40 60 56" stroke="#A6743D" strokeWidth="1.6" fill="none" />
      </svg>
    ),
  },

  // CUTE DOODLES
  {
    id: 'doodle-envelope',
    name: 'Love Letter',
    category: 'doodles',
    defaultWidth: 92,
    defaultHeight: 72,
    render: () => (
      <svg viewBox="0 0 120 92" className="w-full h-full">
        <rect x="14" y="20" width="92" height="58" rx="5" fill="#FDF8F1" stroke="#9C8476" strokeWidth="1.8" />
        <path d="M14 22 L60 54 L106 22" fill="none" stroke="#9C8476" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M60 57 C60 57 50 51 50 44 C50 40 53 38 56 38 C58 38 59 39 60 41 C61 39 62 38 64 38 C67 38 70 40 70 44 C70 51 60 57 60 57Z" fill="#E397A5" stroke="#B66877" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: 'doodle-stamp',
    name: 'Vintage Air Stamp',
    category: 'doodles',
    defaultWidth: 84,
    defaultHeight: 96,
    render: () => (
      <svg viewBox="0 0 100 116" className="w-full h-full">
        <rect x="10" y="10" width="80" height="96" rx="3" fill="#FAF4EC" stroke="#B4A194" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="18" y="18" width="64" height="80" fill="#F2E4D9" stroke="#C5B0A2" strokeWidth="1.2" />
        <circle cx="50" cy="52" r="18" fill="#E6C3CA" />
        <path d="M50 38 L55 50 L66 50 L57 57 L60 68 L50 61 L40 68 L43 57 L34 50 L45 50 Z" fill="#FDF8F2" />
        <text x="50" y="90" textAnchor="middle" fill="#7D6258" fontSize="9" fontFamily="Cormorant Garamond, serif" letterSpacing="1.5">
          PAR AVION
        </text>
      </svg>
    ),
  },
  {
    id: 'doodle-moon',
    name: 'Dreamy Crescent',
    category: 'doodles',
    defaultWidth: 82,
    defaultHeight: 82,
    render: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <path
          d="M58 18 C38 20 24 37 26 57 C28 76 46 88 66 84 C50 80 41 66 43 49 C45 34 52 24 58 18Z"
          fill="#F5DA8B"
          stroke="#C29C44"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M50 66 Q66 56 80 65 Q88 65 88 73 Q88 80 78 80 L54 80 Q46 80 46 73 Q46 68 50 66Z" fill="#FFFDF9" stroke="#B8A9C9" strokeWidth="1.6" />
        <circle cx="72" cy="34" r="3" fill="#D5C2ED" />
      </svg>
    ),
  },
  {
    id: 'doodle-music',
    name: 'Sweet Melody',
    category: 'doodles',
    defaultWidth: 76,
    defaultHeight: 76,
    render: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <path d="M36 70 L36 26 L74 18 L74 62" fill="none" stroke="#856F96" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="36" y1="36" x2="74" y2="28" stroke="#856F96" strokeWidth="3" />
        <ellipse cx="29" cy="71" rx="9" ry="7" fill="#D6C4EB" stroke="#856F96" strokeWidth="2" transform="rotate(-15 29 71)" />
        <ellipse cx="67" cy="63" rx="9" ry="7" fill="#F2C0CB" stroke="#856F96" strokeWidth="2" transform="rotate(-15 67 63)" />
      </svg>
    ),
  },
];

export function getStickerById(id: string): StickerDef {
  return STICKERS.find((s) => s.id === id) ?? STICKERS[0];
}
