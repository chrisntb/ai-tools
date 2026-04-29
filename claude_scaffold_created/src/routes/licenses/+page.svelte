<script lang="ts">
	import { licenses } from '$lib/mock-data';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Table from '$lib/components/ui/table/index.js';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { ScrollText } from '@lucide/svelte';

	const totalLicenses = licenses.reduce((s, l) => s + l.total, 0);
	const totalUsed = licenses.reduce((s, l) => s + l.used, 0);
	const usagePct = totalLicenses > 0 ? Math.round((totalUsed / totalLicenses) * 100) : 0;
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-bold">Licenses</h1>
		<p class="text-sm text-muted-foreground">{licenses.length} license pools configured</p>
	</div>

	<div class="grid gap-4 sm:grid-cols-3">
		<Card.Card>
			<Card.CardHeader class="pb-2">
				<Card.CardTitle class="text-sm font-medium">Total Licenses</Card.CardTitle>
			</Card.CardHeader>
			<Card.CardContent>
				<div class="text-2xl font-bold">{totalLicenses}</div>
			</Card.CardContent>
		</Card.Card>
		<Card.Card>
			<Card.CardHeader class="pb-2">
				<Card.CardTitle class="text-sm font-medium">In Use</Card.CardTitle>
			</Card.CardHeader>
			<Card.CardContent>
				<div class="text-2xl font-bold">{totalUsed}</div>
				<div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
					<div class="h-full rounded-full bg-primary" style="width: {usagePct}%"></div>
				</div>
				<p class="mt-1 text-xs text-muted-foreground">{usagePct}% utilization</p>
			</Card.CardContent>
		</Card.Card>
		<Card.Card>
			<Card.CardHeader class="pb-2">
				<Card.CardTitle class="text-sm font-medium">Available</Card.CardTitle>
			</Card.CardHeader>
			<Card.CardContent>
				<div class="text-2xl font-bold">{totalLicenses - totalUsed}</div>
			</Card.CardContent>
		</Card.Card>
	</div>

	<Card.Card>
		<Card.CardContent class="p-0">
			<Table.Table>
				<Table.TableHeader>
					<Table.TableRow>
						<Table.TableHead>License</Table.TableHead>
						<Table.TableHead>Type</Table.TableHead>
						<Table.TableHead class="text-right">Total</Table.TableHead>
						<Table.TableHead class="text-right">Used</Table.TableHead>
						<Table.TableHead class="text-right">Free</Table.TableHead>
						<Table.TableHead>Utilization</Table.TableHead>
					</Table.TableRow>
				</Table.TableHeader>
				<Table.TableBody>
					{#each licenses as lic}
						{@const pct = lic.total > 0 ? Math.round((lic.used / lic.total) * 100) : 0}
						<Table.TableRow>
							<Table.TableCell class="font-medium">
								<div class="flex items-center gap-2">
									<ScrollText class="h-4 w-4 text-muted-foreground" />
									{lic.name}
								</div>
							</Table.TableCell>
							<Table.TableCell>
								<Badge variant={lic.remote ? 'outline' : 'secondary'} class="text-xs">
									{lic.remote ? 'remote' : 'local'}
								</Badge>
							</Table.TableCell>
							<Table.TableCell class="text-right">{lic.total}</Table.TableCell>
							<Table.TableCell class="text-right">{lic.used}</Table.TableCell>
							<Table.TableCell class="text-right">{lic.free}</Table.TableCell>
							<Table.TableCell>
								<div class="flex items-center gap-2">
									<div class="h-2 w-24 overflow-hidden rounded-full bg-secondary">
										<div
											class="h-full rounded-full {pct > 80 ? 'bg-destructive' : 'bg-primary'}"
											style="width: {pct}%"
										></div>
									</div>
									<span class="text-xs text-muted-foreground">{pct}%</span>
								</div>
							</Table.TableCell>
						</Table.TableRow>
					{/each}
				</Table.TableBody>
			</Table.Table>
		</Card.CardContent>
	</Card.Card>
</div>
