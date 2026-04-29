<script lang="ts">
	import { qosEntries } from '$lib/mock-data';
	import { noValDisplay, formatMinutes } from '$lib/helpers';
	import * as Card from '$lib/components/ui/card/index.js';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import { ShieldCheck } from '@lucide/svelte';
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-bold">Quality of Service (QoS)</h1>
		<p class="text-sm text-muted-foreground">{qosEntries.length} QoS levels configured</p>
	</div>

	<div class="grid gap-4 lg:grid-cols-2">
		{#each qosEntries as qos}
			<Card.Card>
				<Card.CardHeader>
					<div class="flex items-center justify-between">
						<Card.CardTitle class="flex items-center gap-2">
							<ShieldCheck class="h-5 w-5" />
							{qos.name}
						</Card.CardTitle>
						<Badge variant="default">Priority {qos.priority}</Badge>
					</div>
					<Card.CardDescription>{qos.description}</Card.CardDescription>
				</Card.CardHeader>
				<Card.CardContent class="space-y-4">
					{#if qos.flags.length > 0}
						<div class="flex flex-wrap gap-1">
							{#each qos.flags as flag}
								<Badge variant="outline" class="text-xs">{flag}</Badge>
							{/each}
						</div>
					{/if}

					<div>
						<p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Per-User Limits</p>
						<div class="grid grid-cols-2 gap-y-1 text-sm">
							<span class="text-muted-foreground">Max Running Jobs</span>
							<span class="text-right">{noValDisplay(qos.max_jobs_per_user)}</span>
							<span class="text-muted-foreground">Max Submitted Jobs</span>
							<span class="text-right">{noValDisplay(qos.max_submit_jobs_per_user)}</span>
							<span class="text-muted-foreground">Max Wall Clock</span>
							<span class="text-right">
								{qos.max_wall_clock.set ? formatMinutes(qos.max_wall_clock.number) : '-'}
							</span>
						</div>
					</div>

					<Separator />

					<div>
						<p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">TRES Limits</p>
						<div class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
							<span class="text-muted-foreground">Per Job</span>
							<span class="font-mono text-xs">{qos.max_tres_per_job || '-'}</span>
							<span class="text-muted-foreground">Per User</span>
							<span class="font-mono text-xs">{qos.max_tres_per_user || '-'}</span>
							{#if qos.min_tres_per_job}
								<span class="text-muted-foreground">Min Per Job</span>
								<span class="font-mono text-xs">{qos.min_tres_per_job}</span>
							{/if}
						</div>
					</div>

					<Separator />

					<div>
						<p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Group Limits</p>
						<div class="grid grid-cols-2 gap-y-1 text-sm">
							<span class="text-muted-foreground">Group Jobs</span>
							<span class="text-right">{noValDisplay(qos.grp_jobs)}</span>
							<span class="text-muted-foreground">Group Submit Jobs</span>
							<span class="text-right">{noValDisplay(qos.grp_submit_jobs)}</span>
							<span class="text-muted-foreground">Group TRES</span>
							<span class="text-right font-mono text-xs">{qos.grp_tres || '-'}</span>
						</div>
					</div>

					<Separator />

					<div>
						<p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Scheduling</p>
						<div class="grid grid-cols-2 gap-y-1 text-sm">
							<span class="text-muted-foreground">Usage Factor</span>
							<span class="text-right">{qos.usage_factor}x</span>
							{#if qos.preempt.length > 0}
								<span class="text-muted-foreground">Preempts</span>
								<div class="flex justify-end gap-1">
									{#each qos.preempt as p}
										<Badge variant="outline" class="text-xs">{p}</Badge>
									{/each}
								</div>
								<span class="text-muted-foreground">Preempt Mode</span>
								<span class="text-right">{qos.preempt_mode}</span>
							{/if}
						</div>
					</div>
				</Card.CardContent>
			</Card.Card>
		{/each}
	</div>
</div>
