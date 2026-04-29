<script lang="ts">
	import { users } from '$lib/mock-data';
	import { noValDisplay, formatMinutes } from '$lib/helpers';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Table from '$lib/components/ui/table/index.js';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { User } from '@lucide/svelte';

	function adminBadgeVariant(level: string): 'default' | 'secondary' | 'destructive' | 'outline' {
		switch (level) {
			case 'administrator':
				return 'default';
			case 'operator':
				return 'outline';
			default:
				return 'secondary';
		}
	}
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-bold">Users</h1>
		<p class="text-sm text-muted-foreground">{users.length} users in the accounting database</p>
	</div>

	<Card.Card>
		<Card.CardContent class="p-0">
			<Table.Table>
				<Table.TableHeader>
					<Table.TableRow>
						<Table.TableHead>User</Table.TableHead>
						<Table.TableHead>Admin Level</Table.TableHead>
						<Table.TableHead>Default Account</Table.TableHead>
						<Table.TableHead>Default QOS</Table.TableHead>
						<Table.TableHead>QOS</Table.TableHead>
						<Table.TableHead class="text-right">Shares</Table.TableHead>
						<Table.TableHead class="text-right">Max Running</Table.TableHead>
						<Table.TableHead class="text-right">Max Wall</Table.TableHead>
						<Table.TableHead class="text-right">Jobs Submitted</Table.TableHead>
						<Table.TableHead class="text-right">CPU Hours</Table.TableHead>
						<Table.TableHead>Coordinator Of</Table.TableHead>
					</Table.TableRow>
				</Table.TableHeader>
				<Table.TableBody>
					{#each users as user}
						{@const primaryAssoc = user.associations[0]}
						<Table.TableRow>
							<Table.TableCell class="font-medium">
								<div class="flex items-center gap-2">
									<User class="h-4 w-4 text-muted-foreground" />
									{user.name}
								</div>
							</Table.TableCell>
							<Table.TableCell>
								<Badge variant={adminBadgeVariant(user.admin_level)} class="text-xs">
									{user.admin_level}
								</Badge>
							</Table.TableCell>
							<Table.TableCell>
								<Badge variant="outline" class="text-xs">{user.default_account}</Badge>
							</Table.TableCell>
							<Table.TableCell>{primaryAssoc?.default_qos ?? '-'}</Table.TableCell>
							<Table.TableCell>
								{#if primaryAssoc}
									<div class="flex flex-wrap gap-1">
										{#each primaryAssoc.qos as q}
											<Badge variant="outline" class="text-xs">{q}</Badge>
										{/each}
									</div>
								{:else}
									-
								{/if}
							</Table.TableCell>
							<Table.TableCell class="text-right">
								{primaryAssoc?.shares_raw ?? '-'}
							</Table.TableCell>
							<Table.TableCell class="text-right">
								{noValDisplay(primaryAssoc?.max.jobs.running)}
							</Table.TableCell>
							<Table.TableCell class="text-right">
								{primaryAssoc?.max.wall_clock.set
									? formatMinutes(primaryAssoc.max.wall_clock.number)
									: '-'}
							</Table.TableCell>
							<Table.TableCell class="text-right">
								{primaryAssoc?.usage.submitted_jobs.toLocaleString() ?? '-'}
							</Table.TableCell>
							<Table.TableCell class="text-right">
								{primaryAssoc
									? Math.round(primaryAssoc.usage.cpu / 3600).toLocaleString()
									: '-'}
							</Table.TableCell>
							<Table.TableCell>
								{#if user.coordinators.length > 0}
									<div class="flex flex-wrap gap-1">
										{#each user.coordinators as coord}
											<Badge variant="secondary" class="text-xs">{coord.name}</Badge>
										{/each}
									</div>
								{:else}
									<span class="text-muted-foreground">-</span>
								{/if}
							</Table.TableCell>
						</Table.TableRow>
					{/each}
				</Table.TableBody>
			</Table.Table>
		</Card.CardContent>
	</Card.Card>
</div>
