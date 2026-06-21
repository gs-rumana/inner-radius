import { describe, it, expect } from 'vitest';
import { innerRadiusCss } from '../src/css';

describe('innerRadiusCss', () => {
  it('treats numbers as px', () => {
    expect(innerRadiusCss(16, 8)).toBe('max(0px, calc(16px - 8px))');
  });

  it('passes string lengths through unchanged', () => {
    expect(innerRadiusCss('1rem', '0.5rem')).toBe('max(0px, calc(1rem - 0.5rem))');
  });

  it('supports CSS variables', () => {
    expect(innerRadiusCss('var(--r)', 'var(--p)')).toBe(
      'max(0px, calc(var(--r) - var(--p)))',
    );
  });

  it('accepts a custom min', () => {
    expect(innerRadiusCss(16, 8, 2)).toBe('max(2px, calc(16px - 8px))');
    expect(innerRadiusCss(16, 8, '1rem')).toBe('max(1rem, calc(16px - 8px))');
  });
});
