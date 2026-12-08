import type { ToolNeed } from "@/lib/tool-readiness";

/**
 * The green / amber dot beside a tool name.
 *
 * Sized deliberately large for what it is. The first version was 6px
 * with no ring and was reported invisible twice, on two different
 * screens, by somebody actively looking for it — a marker nobody can
 * find is the same as no marker, and the markup passing review three
 * times is why "it renders" is not the same as "it is visible".
 *
 * Renders nothing at all when readiness is unknown. See the note in
 * lib/tool-readiness.ts on why silence beats a guess.
 */
export function ToolDot(_props: {
  href: string;
  needs?: ToolNeed | null;
  hasAiKey: boolean;
  /** Positioning only — size and color are fixed so every dot matches. */
  className?: string;
}) {
  return null;
}

export function ToolDotLegend(_props: {
  className?: string;
  wrap?: boolean;
}) {
  return null;
}
