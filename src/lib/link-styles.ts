/**
 * Shared class for links inside running text on dark sections. Brief 9
 * (SEO project), 2 December 2026.
 *
 * Indigo-300 (#A5B4FC), underlined, white on hover. Set as a hex value
 * because Tailwind v4's indigo-300 is a slightly different oklch colour.
 *
 * Contrast of #A5B4FC: about 9:1 on slate-900, 8:1 on indigo-950, 5.7:1 on
 * indigo-900 and 5:1 on indigo-800. It falls below the 4.5:1 minimum on
 * indigo-700 (4:1) and indigo-600 (3.2:1), so a dark section that carries
 * in-text links is indigo-800 or darker.
 *
 * Use this rather than a page-local class so dark sections stay consistent.
 */
export const proseLinkOnDark =
  "text-[#A5B4FC] underline underline-offset-2 hover:text-white focus-visible:text-white";
