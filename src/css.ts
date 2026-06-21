/**
 * Emit a CSS expression for the inner radius.
 *
 * Numbers are treated as `px`; strings pass through unchanged, so any CSS
 * length works (`"1rem"`, `"var(--r)"`, `"clamp(...)"`). The CSS `max()`
 * floor keeps the result from going below `min`.
 *
 * @example
 *   innerRadiusCss(16, 8)            // "max(0px, calc(16px - 8px))"
 *   innerRadiusCss("var(--r)", "1rem") // "max(0px, calc(var(--r) - 1rem))"
 */
export function innerRadiusCss(
  radius: number | string,
  padding: number | string,
  min: number | string = 0,
): string {
  const len = (v: number | string): string => (typeof v === 'number' ? `${v}px` : v);
  return `max(${len(min)}, calc(${len(radius)} - ${len(padding)}))`;
}
