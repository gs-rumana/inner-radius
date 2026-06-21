import { useMemo } from 'react';
import { getInnerRadius, type InnerRadiusOptions } from './core';

/**
 * React hook: memoized inner radius from a parent radius and padding.
 *
 * @example
 *   const r = useInnerRadius(16, 8); // 8
 *   <div style={{ borderRadius: r }} />
 */
export function useInnerRadius(
  radius: number,
  padding: number,
  opts?: InnerRadiusOptions,
): number {
  return useMemo(
    () => getInnerRadius(radius, padding, opts),
    [radius, padding, opts?.min],
  );
}
