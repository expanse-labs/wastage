// Scales n to "k" or "M". Values just under a million (e.g. 999_950) round up to
// 1000.0 at one decimal, so they roll over to "1.0M" instead of rendering "1000.0k".
function compact(n: number, prefix: string): string | null {
	if (n >= 1_000) {
		const k = (n / 1_000).toFixed(1);
		if (n < 1_000_000 && Number(k) < 1_000) return `${prefix}${k}k`;
		return `${prefix}${(n / 1_000_000).toFixed(1)}M`;
	}
	return null;
}

export function formatNumber(n: number): string {
	return compact(n, '') ?? n.toLocaleString();
}

export function formatCurrency(n: number): string {
	return compact(n, '$') ?? `$${n.toFixed(0)}`;
}
