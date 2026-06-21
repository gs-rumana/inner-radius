export interface InnerRadiusOptions {
  /** Floor for the result, default 0 — radius can't go negative. */
  min?: number;
}

/**
 * Compute a child's border-radius from its parent's radius and padding.
 *
 *   innerRadius = max(min, radius - padding)
 *
 * This is the "concentric corners" rule used by design systems (iOS, Figma):
 * the gap between the parent and child edge is the padding, so the child's
 * radius must shrink by that amount to stay visually concentric.
 *
 * @param radius  Parent (outer) border-radius.
 * @param padding Gap between the parent edge and the child edge.
 */
export function getInnerRadius(
  radius: number,
  padding: number,
  { min = 0 }: InnerRadiusOptions = {},
): number {
  if (!Number.isFinite(radius) || !Number.isFinite(padding)) return min;
  return Math.max(min, radius - padding);
}

/** A value resolved for each of the four corners. */
export type Corners<T = number> = {
  topLeft: T;
  topRight: T;
  bottomRight: T;
  bottomLeft: T;
};

const CORNER_KEYS = ['topLeft', 'topRight', 'bottomRight', 'bottomLeft'] as const;

/**
 * Per-corner variant: each corner subtracts its own padding.
 *
 * `padding` may be a single number (uniform) or a partial {@link Corners}
 * object; any omitted corner defaults to 0 padding (radius unchanged).
 */
export function getInnerRadii(
  radius: number,
  padding: number | Partial<Corners> = 0,
  opts?: InnerRadiusOptions,
): Corners {
  const pad = (key: (typeof CORNER_KEYS)[number]): number =>
    typeof padding === 'number' ? padding : padding[key] ?? 0;

  return {
    topLeft: getInnerRadius(radius, pad('topLeft'), opts),
    topRight: getInnerRadius(radius, pad('topRight'), opts),
    bottomRight: getInnerRadius(radius, pad('bottomRight'), opts),
    bottomLeft: getInnerRadius(radius, pad('bottomLeft'), opts),
  };
}
