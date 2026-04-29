<script lang="ts">
	import { accounts } from '$lib/mock-data';
	import { noValDisplay, formatMinutes } from '$lib/helpers';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Table from '$lib/components/ui/table/index.js';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import { Briefcase, Users } from '@lucide/svelte';
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-bold">Accounts</h1>
		<p class="text-sm text-muted-foreground">{accounts.length} accounts in the accounting database</p>
	</div>

	<Card.Card>
		<Card.CardContent class="p-0">
			<Table.Table>
				<Table.TableHeader>
					<Table.TableRow>
						<Table.TableHead>Account</Table.TableHead>
						<Table.TableHead>Description</Table.TableHead>
						<Table.TableHead>Organization</Table.TableHead>
						<Table.TableHead>Coordinators</Table.TableHead>
						<Table.TableHead>QOS</Table.TableHead>
						<Table.TableHead class="text-right">Shares</Table.TableHead>
						<Table.TableHead class="text-right">Jobs Submitted</Table.TableHead>
						<Table.TableHead class="text-right">CPU Hours</Table.TableHead>
					</Table.TableRow>
				</Table.TableHeader>
				<Table.TableBody>
					{#each accounts as account}
						{@const acctAssoc = account.associations.find((a) => a.user === '')}
						<Table.TableRow>
							<Table.TableCell class="font-medium">
								<div class="flex items-center gap-2">
									<Briefcase class="h-4 w-4 text-muted-foreground" />
									{account.name}
								</div>
							</Table.TableCell>
							<Table.TableCell>{account.description || '-'}</Table.TableCell>
							<Table.TableCell class="text-xs">{account.organization || '-'}</Table.TableCell>
							<Table.TableCell>
								{#if account.coordinators.length > 0}
									<div class="flex flex-wrap gap-1">
										{#each account.coordinators as coord}
											<Badge variant="secondary" class="text-xs">
												{coord.name}
												{#if coord.direct}
													<span class="text-muted-foreground">(direct)</span>
												{/if}
											</Badge>
										{/each}
									</div>
								{:else}
									<span class="text-muted-foreground">-</span>
								{/if}
							</Table.TableCell>
							<Table.TableCell>
								{#if acctAssoc}
									<div class="flex flex-wrap gap-1">
										{#each acctAssoc.qos as q}
											<Badge variant="outline" class="text-xs">{q}</Badge>
										{/each}
									</div>
								{:else}
									-
								{/if}
							</Table.TableCell>
							<Table.TableCell class="text-right">
								{acctAssoc?.shares_raw ?? '-'}
							</Table.TableCell>
							<Table.TableCell class="text-right">
								{acctAssoc?.usage.submitted_jobs.toLocaleString() ?? '-'}
							</Table.TableCell>
							<Table.TableCell class="text-right">
								{acctAssoc ? Math.round(acctAssoc.usage.cpu / 3600).toLocaleString() : '-'}
							</Table.TableCell>
						</Table.TableRow>
					{/each}
				</Table.TableBody>
			</Table.Table>
		</Card.CardContent>
	</Card.Card>

	<h2 class="text-lg font-semibold">Account Details</h2>

	<div class="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
		{#each accounts as account}
			{@const acctAssoc = account.associations.find((a) => a.user === '')}
			{@const userAssocs = account.associations.filter((a) => a.user !== '')}
			<Card.Card>
				<Card.CardHeader>
					<div class="flex items-center justify-between">
						<Card.CardTitle class="flex items-center gap-2">
							<Briefcase class="h-4 w-4" />
							{account.name}
						</Card.CardTitle>
						{#if account.organization}
							<span class="text-xs text-muted-foreground">{account.organization}</span>
						{/if}
					</div>
					{#if account.description}
						<Card.CardDescription>{account.description}</Card.CardDescription>
					{/if}
				</Card.CardHeader>
				<Card.CardContent class="space-y-3">
					{#if acctAssoc}
						<div class="grid grid-cols-2 gap-y-1 text-sm">
							<span class="text-muted-foreground">Parent</span>
							<span>{acctAssoc.parent_account || 'none'}</span>
							<span class="text-muted-foreground">Default QOS</span>
							<span>{acctAssoc.default_qos}</span>
							<span class="text-muted-foreground">Shares</span>
							<span>{acctAssoc.shares_raw}</span>
							<span class="text-muted-foreground">Max Running</span>
							<span>{noValDisplay(acctAssoc.max.jobs.running)}</span>
							<span class="text-muted-foreground">Max Submitted</span>
							<span>{noValDisplay(acctAssoc.max.jobs.submitted)}</span>
							<span class="text-muted-foreground">Max Wall Clock</span>
							<span>{acctAssoc.max.wall_clock.set ? formatMinutes(acctAssoc.max.wall_clock.number) : '-'}</span>
						</div>

						<Separator />

						<div class="grid grid-cols-2 gap-y-1 text-sm">
							<span class="text-muted-foreground">Jobs Submitted</span>
							<span>{acctAssoc.usage.submitted_jobs.toLocaleString()}</span>
							<span class="text-muted-foreground">CPU Hours Used</span>
							<span>{Math.round(acctAssoc.usage.cpu / 3600).toLocaleString()}</span>
						</div>
					{/if}

					{#if userAssocs.length > 0}
						<Separator />
						<div>
							<p class="mb-2 flex items-center gap-1 text-sm text-muted-foreground">
								<Users class="h-3.5 w-3.5" />
								Members ({userAssocs.length})
							</p>
							<div class="flex flex-wrap gap-1">
								{#each userAssocs as ua}
									<Badge variant="secondary" class="text-xs">{ua.user}</Badge>
								{/each}
							</div>
						</div>
					{/if}
				</Card.CardContent>
			</Card.Card>
		{/each}
	</div>
</div>
