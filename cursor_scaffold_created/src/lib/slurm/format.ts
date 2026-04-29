import type { NoValUint32, NoValUint64 } from './types.js';

export function formatNoValUint32(n: NoValUint32 | undefined, unit?: string): string {
	if (n === undefined) return '—';
	if (!n.set) return '—';
	if (n.infinite) return '∞';
	return unit ? `${n.number} ${unit}` : String(n.number);
}

export function formatNoValUint64AsDateTime(n: NoValUint64 | undefined): string {
	if (n === undefined) return '—';
	if (!n.set) return '—';
	if (n.infinite) return '∞';
	if (n.number <= 0) return '—';
	return new Date(n.number * 1000).toLocaleString();
}

export function formatMemoryMb(mb: number): string {
	if (mb >= 1024) return `${(mb / 1024).toFixed(1)} GiB`;
	return `${mb} MiB`;
}

export function formatNoValMemoryMb(n: NoValUint64 | undefined): string {
	if (n === undefined) return '—';
	if (!n.set) return '—';
	if (n.infinite) return '∞';
	return formatMemoryMb(n.number);
}

export function formatNoValCpus(n: NoValUint32 | undefined): string {
	return formatNoValUint32(n, 'CPUs');
}
