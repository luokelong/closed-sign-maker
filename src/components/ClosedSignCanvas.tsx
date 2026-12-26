import React from 'react';
import type { HostTier, PaperConfig, ThemeId, ThemeOption } from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Low-ink monochrome corner arcs & crisp black type',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#71717A]'],
  },
  {
    id: 'sky-ribbon',
    name: 'Sky Ribbon',
    description: 'Sky-blue concentric corner ribbons & bold display type',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#43A2D4]', 'bg-[#63676B]'],
  },
  {
    id: 'classic-serif',
    name: 'Classic Serif',
    description: 'Navy & antique gold double frame with formal serif type',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1B365D]', 'bg-[#A6864B]'],
  },
  {
    id: 'warm-studio',
    name: 'Warm Studio',
    description: 'Warm sand paper with terracotta ribbons & espresso ink',
    isPro: true,
    swatchClasses: ['bg-[#FAF5EE]', 'bg-[#C66B4E]', 'bg-[#3A2B24]'],
  },
];

interface SignThemePalette {
  pageFill: string;
  motifStyle: 'ribbon-arcs' | 'hairline-arcs' | 'classic-frame';
  arcStroke: string;
  arcCount: number;
  arcStrokeWidth: number;
  outerFrameStroke: string | null;
  innerFrameStroke: string | null;
  accentStroke: string;
  leadInFill: string;
  headlineFill: string;
  bodyFill: string;
  reopenFill: string;
  businessFill: string;
  mutedFill: string;
  leadInFont: string;
  headlineFont: string;
  bodyFont: string;
}

const THEME_PALETTES: Record<ThemeId, SignThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    motifStyle: 'hairline-arcs',
    arcStroke: '#27272A',
    arcCount: 5,
    arcStrokeWidth: 1.6,
    outerFrameStroke: null,
    innerFrameStroke: null,
    accentStroke: '#18181B',
    leadInFill: '#52525B',
    headlineFill: '#111111',
    bodyFill: '#3F3F46',
    reopenFill: '#111111',
    businessFill: '#18181B',
    mutedFill: '#52525B',
    leadInFont: '"Times", Georgia, serif',
    headlineFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'sky-ribbon': {
    pageFill: '#FFFFFF',
    motifStyle: 'ribbon-arcs',
    arcStroke: '#43A2D4',
    arcCount: 7,
    arcStrokeWidth: 8.5,
    outerFrameStroke: null,
    innerFrameStroke: null,
    accentStroke: '#43A2D4',
    leadInFill: '#63676B',
    headlineFill: '#43A2D4',
    bodyFill: '#4B5563',
    reopenFill: '#1F2937',
    businessFill: '#374151',
    mutedFill: '#6B7280',
    leadInFont: '"Times", Georgia, serif',
    headlineFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'classic-serif': {
    pageFill: '#FFFFFF',
    motifStyle: 'classic-frame',
    arcStroke: '#1B365D',
    arcCount: 0,
    arcStrokeWidth: 0,
    outerFrameStroke: '#1B365D',
    innerFrameStroke: '#A6864B',
    accentStroke: '#A6864B',
    leadInFill: '#495D7A',
    headlineFill: '#1B365D',
    bodyFill: '#334155',
    reopenFill: '#1B365D',
    businessFill: '#1B365D',
    mutedFill: '#64748B',
    leadInFont: '"Times", Georgia, serif',
    headlineFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
  },
  'warm-studio': {
    pageFill: '#FAF5EE',
    motifStyle: 'ribbon-arcs',
    arcStroke: '#C66B4E',
    arcCount: 7,
    arcStrokeWidth: 8.5,
    outerFrameStroke: null,
    innerFrameStroke: null,
    accentStroke: '#C66B4E',
    leadInFill: '#785B4C',
    headlineFill: '#3A2B24',
    bodyFill: '#5C4438',
    reopenFill: '#C66B4E',
    businessFill: '#3A2B24',
    mutedFill: '#785B4C',
    leadInFont: '"Times", Georgia, serif',
    headlineFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
};

function estimateTextWidthUnits(text: string): number {
  let units = 0;
  for (const ch of text) {
    if (ch === ' ') {
      units += 0.3;
    } else if ("Ili1!.,:;|'jt".includes(ch)) {
      units += 0.34;
    } else if ('frJL-()[]/'.includes(ch)) {
      units += 0.46;
    } else if ('MW@%&#'.includes(ch)) {
      units += 0.94;
    } else if (ch >= 'A' && ch <= 'Z') {
      units += 0.72;
    } else {
      units += 0.55;
    }
  }
  return Math.max(1, units);
}

function fitFontSize(
  text: string,
  maxWidthPt: number,
  maxPt: number,
  minPt: number,
  boldFactor = 1.04
): number {
  const units = estimateTextWidthUnits(text) * boldFactor;
  const computed = Math.floor(maxWidthPt / units);
  return Math.max(minPt, Math.min(maxPt, computed));
}

function wrapTextLines(
  rawText: string,
  maxWidthPt: number,
  fontSize: number,
  maxLines: number,
  boldFactor = 1.0
): string[] {
  const cleaned = rawText.trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return [];
  }

  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  const fits = (candidate: string) =>
    estimateTextWidthUnits(candidate) * fontSize * boldFactor <= maxWidthPt;

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (!current || fits(next)) {
      current = next;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) {
        break;
      }
    }
  }

  if (current) {
    // Gather any remaining words if we exited early on the final line
    const consumedWordCount = lines.reduce(
      (sum, line) => sum + line.split(' ').length,
      0
    );
    const remaining = words.slice(consumedWordCount).join(' ');
    let finalLine = remaining || current;
    while (finalLine.length > 4 && !fits(`${finalLine}…`)) {
      if (fits(finalLine)) {
        break;
      }
      finalLine = finalLine.slice(0, -1).trimEnd();
    }
    if (!fits(finalLine)) {
      finalLine = `${finalLine.slice(0, Math.max(1, finalLine.length - 1)).trimEnd()}…`;
    } else if (remaining && finalLine.length < remaining.length) {
      finalLine = `${finalLine}…`;
    }
    lines.push(finalLine);
  }

  return lines.slice(0, maxLines);
}

export interface ClosedSignCanvasProps {
  leadIn: string;
  headline: string;
  reason: string;
  reopenTime: string;
  businessName: string;
  contactInfo: string;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function ClosedSignCanvas({
  leadIn,
  headline,
  reason,
  reopenTime,
  businessName,
  contactInfo,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: ClosedSignCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const centerX = widthPt / 2;
  const scale = widthPt / 612;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const safeTextW = innerW - 36;

  // Build corner concentric arc radii for ribbon & ink-saver themes
  const arcRadii: number[] =
    palette.motifStyle === 'ribbon-arcs'
      ? [124, 141, 158, 175, 192, 209, 226].map((r) => Number((r * scale).toFixed(2)))
      : palette.motifStyle === 'hairline-arcs'
        ? [136, 154, 172, 190, 208].map((r) => Number((r * scale).toFixed(2)))
        : [];
  const arcStrokeWidth = Number((palette.arcStrokeWidth * scale).toFixed(2));

  // Normalize user copy
  const displayLeadIn = leadIn.trim();
  const displayHeadline = headline.trim() || 'CLOSED';
  const displayReason = reason.trim();
  const displayReopen = reopenTime.trim();
  const displayBusiness = businessName.trim();
  const displayContact = contactInfo.trim();

  const hasDetails = Boolean(
    displayReason || displayReopen || displayBusiness || displayContact
  );

  // Typography sizing (fits cleanly inside safe width without overflow)
  const leadInFontSize = displayLeadIn
    ? fitFontSize(displayLeadIn, safeTextW * 0.86, 22, 13, 1.08)
    : 0;

  const headlineMaxPt =
    themeId === 'classic-serif'
      ? hasDetails
        ? 84
        : 94
      : hasDetails
        ? 92
        : 104;
  const headlineFontSize = fitFontSize(
    displayHeadline,
    safeTextW * 0.94,
    headlineMaxPt,
    34,
    themeId === 'classic-serif' ? 1.02 : 1.06
  );

  const reasonFontSize = 16;
  const reasonLineHeight = 23;
  const reasonLines = displayReason
    ? wrapTextLines(displayReason, safeTextW * 0.84, reasonFontSize, 2, 1.0)
    : [];

  const reopenFontSize = 18;
  const reopenLineHeight = 25;
  const reopenLines = displayReopen
    ? wrapTextLines(displayReopen, safeTextW * 0.86, reopenFontSize, 2, 1.06)
    : [];

  const businessFontSize = displayBusiness
    ? fitFontSize(displayBusiness, safeTextW * 0.82, 13.5, 10.5, 1.12)
    : 0;

  const contactFontSize = 12;
  const contactLineHeight = 18;
  const contactLines = displayContact
    ? wrapTextLines(displayContact, safeTextW * 0.84, contactFontSize, 2, 1.0)
    : [];

  // Calculate total vertical height of active blocks for balanced optical centering
  interface LayoutMetrics {
    leadInY: number;
    headlineY: number;
    dividerY: number | null;
    reasonStartY: number | null;
    reopenStartY: number | null;
    businessY: number | null;
    contactStartY: number | null;
  }

  let cursor = 0;
  let leadInOffset = 0;
  if (displayLeadIn) {
    leadInOffset = leadInFontSize;
    cursor = leadInOffset + Math.round(headlineFontSize * 0.2);
  }

  const headlineOffset = cursor + Math.round(headlineFontSize * 0.82);
  cursor = headlineOffset;

  let dividerOffset: number | null = null;
  let reasonOffset: number | null = null;
  let reopenOffset: number | null = null;
  let businessOffset: number | null = null;
  let contactOffset: number | null = null;

  if (hasDetails) {
    cursor += 32;
    dividerOffset = cursor;
    cursor += 30;

    if (reasonLines.length > 0) {
      reasonOffset = cursor + reasonFontSize;
      cursor = reasonOffset + (reasonLines.length - 1) * reasonLineHeight;
      if (reopenLines.length > 0) {
        cursor += 16;
      }
    }

    if (reopenLines.length > 0) {
      reopenOffset = cursor + reopenFontSize;
      cursor = reopenOffset + (reopenLines.length - 1) * reopenLineHeight;
    }

    if (displayBusiness || contactLines.length > 0) {
      if (reasonLines.length > 0 || reopenLines.length > 0) {
        cursor += 34;
      }
      if (displayBusiness) {
        businessOffset = cursor + businessFontSize;
        cursor = businessOffset;
        if (contactLines.length > 0) {
          cursor += 8;
        }
      }
      if (contactLines.length > 0) {
        contactOffset = cursor + contactFontSize;
        cursor = contactOffset + (contactLines.length - 1) * contactLineHeight;
      }
    }
  }

  const totalBlockHeight = cursor;
  // Center optically slightly above geometric midpoint (48.5%) and clamp clear of corner arcs
  const idealTopY = heightPt * 0.485 - totalBlockHeight / 2;
  const minSafeTopY = marginPt + 132;
  const maxSafeBottomY = heightPt - marginPt - 118;
  const startY = Math.max(
    minSafeTopY,
    Math.min(idealTopY, maxSafeBottomY - totalBlockHeight)
  );

  const layout: LayoutMetrics = {
    leadInY: startY + leadInOffset,
    headlineY: startY + headlineOffset,
    dividerY: dividerOffset !== null ? startY + dividerOffset : null,
    reasonStartY: reasonOffset !== null ? startY + reasonOffset : null,
    reopenStartY: reopenOffset !== null ? startY + reopenOffset : null,
    businessY: businessOffset !== null ? startY + businessOffset : null,
    contactStartY: contactOffset !== null ? startY + contactOffset : null,
  };

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const footerWatermarkY =
    palette.motifStyle === 'classic-frame' ? innerY + innerH - 15 : heightPt - 24;

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${displayLeadIn ? `${displayLeadIn} ` : ''}${displayHeadline} printable sign`}
      >
        {/* Flat Page Background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Concentric Quarter-Circle Corner Arcs (Ink Saver, Sky Ribbon, Warm Studio) */}
        {arcRadii.length > 0 ? (
          <g>
            {/* Top-left corner arcs */}
            {arcRadii.map((r, index) => (
              <path
                key={`tl-${index}`}
                d={`M ${r} 0 A ${r} ${r} 0 0 1 0 ${r}`}
                fill="none"
                stroke={palette.arcStroke}
                strokeWidth={arcStrokeWidth}
                strokeLinecap="butt"
              />
            ))}

            {/* Bottom-right corner arcs */}
            {arcRadii.map((r, index) => {
              const xStart = Number((widthPt - r).toFixed(2));
              const yEnd = Number((heightPt - r).toFixed(2));
              return (
                <path
                  key={`br-${index}`}
                  d={`M ${xStart} ${heightPt} A ${r} ${r} 0 0 1 ${widthPt} ${yEnd}`}
                  fill="none"
                  stroke={palette.arcStroke}
                  strokeWidth={arcStrokeWidth}
                  strokeLinecap="butt"
                />
              );
            })}
          </g>
        ) : null}

        {/* Classic Serif Double-Rule Frame with Minimalist Corner Squares */}
        {palette.motifStyle === 'classic-frame' &&
        palette.outerFrameStroke &&
        palette.innerFrameStroke ? (
          <g>
            <rect
              x={innerX}
              y={innerY}
              width={innerW}
              height={innerH}
              fill="none"
              stroke={palette.outerFrameStroke}
              strokeWidth={1.6}
            />
            <rect
              x={innerX + 6}
              y={innerY + 6}
              width={innerW - 12}
              height={innerH - 12}
              fill="none"
              stroke={palette.innerFrameStroke}
              strokeWidth={0.75}
            />
            {/* Four subtle corner square accents */}
            <rect x={innerX + 4} y={innerY + 4} width={4} height={4} fill={palette.innerFrameStroke} />
            <rect
              x={innerX + innerW - 8}
              y={innerY + 4}
              width={4}
              height={4}
              fill={palette.innerFrameStroke}
            />
            <rect
              x={innerX + 4}
              y={innerY + innerH - 8}
              width={4}
              height={4}
              fill={palette.innerFrameStroke}
            />
            <rect
              x={innerX + innerW - 8}
              y={innerY + innerH - 8}
              width={4}
              height={4}
              fill={palette.innerFrameStroke}
            />
          </g>
        ) : null}

        {/* Lead-In Phrase (e.g. SORRY, WE ARE) */}
        {displayLeadIn ? (
          <text
            x={centerX}
            y={layout.leadInY}
            fill={palette.leadInFill}
            fontFamily={palette.leadInFont}
            fontSize={leadInFontSize}
            fontWeight={700}
            letterSpacing={1.6}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayLeadIn}
          </text>
        ) : null}

        {/* Main Display Headline (e.g. CLOSED) */}
        <text
          x={centerX}
          y={layout.headlineY}
          fill={palette.headlineFill}
          fontFamily={palette.headlineFont}
          fontSize={headlineFontSize}
          fontWeight={700}
          letterSpacing={themeId === 'classic-serif' ? 3 : 1.5}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {displayHeadline}
        </text>

        {/* Minimalist Accent Divider (only rendered when optional closure details exist) */}
        {layout.dividerY !== null ? (
          <line
            x1={centerX - 38}
            y1={layout.dividerY}
            x2={centerX + 38}
            y2={layout.dividerY}
            stroke={palette.accentStroke}
            strokeWidth={themeId === 'classic-serif' ? 1.5 : 2.25}
          />
        ) : null}

        {/* Optional Closure Reason / Message */}
        {layout.reasonStartY !== null && reasonLines.length > 0 ? (
          <g>
            {reasonLines.map((line, index) => (
              <text
                key={`reason-${index}`}
                x={centerX}
                y={layout.reasonStartY! + index * reasonLineHeight}
                fill={palette.bodyFill}
                fontFamily={palette.bodyFont}
                fontSize={reasonFontSize}
                fontWeight={400}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {line}
              </text>
            ))}
          </g>
        ) : null}

        {/* Optional Reopening Date & Time */}
        {layout.reopenStartY !== null && reopenLines.length > 0 ? (
          <g>
            {reopenLines.map((line, index) => (
              <text
                key={`reopen-${index}`}
                x={centerX}
                y={layout.reopenStartY! + index * reopenLineHeight}
                fill={palette.reopenFill}
                fontFamily={palette.bodyFont}
                fontSize={reopenFontSize}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {line}
              </text>
            ))}
          </g>
        ) : null}

        {/* Optional Business Name */}
        {layout.businessY !== null && displayBusiness ? (
          <text
            x={centerX}
            y={layout.businessY}
            fill={palette.businessFill}
            fontFamily={palette.leadInFont}
            fontSize={businessFontSize}
            fontWeight={700}
            letterSpacing={1.2}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayBusiness}
          </text>
        ) : null}

        {/* Optional Contact Information */}
        {layout.contactStartY !== null && contactLines.length > 0 ? (
          <g>
            {contactLines.map((line, index) => (
              <text
                key={`contact-${index}`}
                x={centerX}
                y={layout.contactStartY! + index * contactLineHeight}
                fill={palette.mutedFill}
                fontFamily={palette.bodyFont}
                fontSize={contactFontSize}
                fontWeight={400}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {line}
              </text>
            ))}
          </g>
        ) : null}

        {/* Conditional Free-Tier Watermark (Free themes only, hidden on Pro tier & all Pro themes) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={footerWatermarkY}
            fill="#9CA3AF"
            fontFamily={palette.bodyFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
