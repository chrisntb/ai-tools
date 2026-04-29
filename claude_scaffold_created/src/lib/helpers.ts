import type { NoVal } from './types';

export function formatMemory(mb: number): string {
	if (mb >= 1048576) return `${(mb / 1048576).toFixed(1)} TB`;
	if (mb >= 1024) return `${(mb / 1024).toFixed(0)} GB`;
	return `${mb} MB`;
}

export function formatMinutes(minutes: number): string {
	if (minutes >= 1440) {
		const days = Math.floor(minutes / 1440);
		const hours = Math.floor((minutes % 1440) / 60);
		return hours > 0 ? `${days}d ${hours}h` : `${days}d`;
	}
	if (minutes >= 60) {
		const hours = Math.floor(minutes / 60);
		const mins = minutes % 60;
		return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
	}
	return `${minutes}m`;
}

export function noValDisplay(val: NoVal | undefined): string {
	if (!val || !val.set) return '-';
	if (val.infinite) return '∞';
	return val.number.toLocaleString();
}

export function formatTimestamp(val: NoVal | undefined): string {
	if (!val || !val.set) return '-';
	return new Date(val.number * 1000).toLocaleString();
}

export function stateColor(state: string): 'default' | 'secondary' | 'destructive' | 'outline' {
	switch (state) {
		case 'ALLOCATED':
		case 'RUNNING':
			return 'default';
		case 'IDLE':
		case 'COMPLETED':
			return 'secondary';
		case 'MIXED':
		case 'DRAINING':
		case 'DRAINED':
		case 'PENDING':
		case 'SUSPENDED':
			return 'outline';
		case 'DOWN':
		case 'FAILED':
		case 'CANCELLED':
		case 'TIMEOUT':
		case 'NODE_FAIL':
			return 'destructive';
		default:
			return 'secondary';
	}
}
