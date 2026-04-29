<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '$lib/components/ui/table';
	import { licenses } from '$lib/data/mock';

	const totalLicenses = licenses.reduce((s, l) => s + l.total, 0);
	const totalUsed = licenses.reduce((s, l) => s + l.used, 0);
</script>

<div class="space-y-6">
	<div>
		<h2 class="text-2xl font-bold tracking-tight">Licenses</h2>
		<p class="text-muted-foreground">Software license resources — {licenses.length} configured, {totalUsed}/{totalLicenses} in use</p>
	</div>

	<Table>
		<TableHeader>
			<TableRow>
				<TableHead>Name</TableHead>
				<TableHead>Total</TableHead>
				<TableHead>Used</TableHead>
				<TableHead>Free</TableHead>
				<TableHead>Utilization</TableHead>
				<TableHead>Type</TableHead>
			</TableRow>
		</TableHeader>
		<TableBody>
			{#each licenses as license}
				{@const pct = Math.round((license.used / license.total) * 100)}
				<TableRow>
					<TableCell class="font-medium">{license.name}</TableCell>
					<TableCell>{license.total}</TableCell>
					<TableCell>{license.used}</TableCell>
					<TableCell>{license.free}</TableCell>
					<TableCell>
						<div class="flex items-center gap-2">
							<div class="w-24 h-2 rounded-full bg-secondary">
								<div class="h-full rounded-full bg-primary" style="width: {pct}%"></div>
							</div>
							<span class="text-xs text-muted-foreground">{pct}%</span>
						</div>
					</TableCell>
					<TableCell>
						<Badge variant={license.remote ? 'outline' : 'secondary'}>{license.remote ? 'remote' : 'local'}</Badge>
					</TableCell>
				</TableRow>
			{/each}
		</TableBody>
	</Table>

	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
		{#each licenses as license}
			{@const pct = Math.round((license.used / license.total) * 100)}
			<Card>
				<CardHeader class="pb-3">
					<div class="flex items-center justify-between">
						<CardTitle>{license.name}</CardTitle>
						<Badge variant={license.remote ? 'outline' : 'secondary'}>{license.remote ? 'remote' : 'local'}</Badge>
					</div>
					<CardDescription>{license.used} of {license.total} in use</CardDescription>
				</CardHeader>
				<CardContent>
					<div class="space-y-3">
						<div class="h-3 rounded-full bg-secondary">
							<div class="h-full rounded-full bg-primary transition-all" style="width: {pct}%"></div>
						</div>
						<dl class="grid grid-cols-3 gap-2 text-center">
							<div>
								<dt class="text-xs text-muted-foreground">Total</dt>
								<dd class="text-lg font-bold">{license.total}</dd>
							</div>
							<div>
								<dt class="text-xs text-muted-foreground">Used</dt>
								<dd class="text-lg font-bold">{license.used}</dd>
							</div>
							<div>
								<dt class="text-xs text-muted-foreground">Free</dt>
								<dd class="text-lg font-bold text-green-600 dark:text-green-400">{license.free}</dd>
							</div>
						</dl>
					</div>
				</CardContent>
			</Card>
		{/each}
	</div>
</div>
