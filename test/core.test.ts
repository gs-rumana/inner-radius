import { describe, it, expect } from 'vitest';
import { getInnerRadius, getInnerRadii } from '../src/core';

describe('getInnerRadius', () => {
  it('subtracts padding from radius', () => {
    expect(getInnerRadius(16, 8)).toBe(8);
  });

  it('clamps to 0 when padding exceeds radius', () => {
    expect(getInnerRadius(8, 16)).toBe(0);
  });

  it('honors a custom min floor', () => {
    expect(getInnerRadius(8, 16, { min: 4 })).toBe(4);
    expect(getInnerRadius(20, 4, { min: 4 })).toBe(16);
  });

  it('returns min for non-finite inputs', () => {
    expect(getInnerRadius(NaN, 8)).toBe(0);
    expect(getInnerRadius(16, Infinity)).toBe(0);
    expect(getInnerRadius(NaN, 8, { min: 2 })).toBe(2);
  });
});

describe('getInnerRadii', () => {
  it('applies uniform padding to all corners', () => {
    expect(getInnerRadii(16, 8)).toEqual({
      topLeft: 8,
      topRight: 8,
      bottomRight: 8,
      bottomLeft: 8,
    });
  });

  it('applies per-corner padding, defaulting omitted corners to 0', () => {
    expect(getInnerRadii(16, { topLeft: 8, bottomRight: 4 })).toEqual({
      topLeft: 8,
      topRight: 16,
      bottomRight: 12,
      bottomLeft: 16,
    });
  });

  it('defaults to zero padding when omitted', () => {
    expect(getInnerRadii(10)).toEqual({
      topLeft: 10,
      topRight: 10,
      bottomRight: 10,
      bottomLeft: 10,
    });
  });
});
