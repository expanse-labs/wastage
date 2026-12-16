import { describe, expect, it } from 'vitest';
import { formatCurrency, formatNumber } from '../src/lib/format';

const cases: [number, string][] = [
	[0, '0'],
	[500, '500'],
	[1_500, '1.5k'],
	[999_949, '999.9k'],
	[999_950, '1.0M'],
	[999_999, '1.0M'],
	[1_000_000, '1.0M'],
	[2_500_000, '2.5M']
];

describe('formatNumber', () => {
	it.each(cases)('formats %d as %s', (n, expected) => {
		expect(formatNumber(n)).toBe(expected);
	});
});

describe('formatCurrency', () => {
	it.each(cases)('formats %d as $%s', (n, expected) => {
		expect(formatCurrency(n)).toBe(`$${expected}`);
	});
});
