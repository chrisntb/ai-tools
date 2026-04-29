<script lang="ts">
	import Activity from '@lucide/svelte/icons/activity';
	import Building2 from '@lucide/svelte/icons/building-2';
	import Cpu from '@lucide/svelte/icons/cpu';
	import HardDrive from '@lucide/svelte/icons/hard-drive';
	import LayoutDashboard from '@lucide/svelte/icons/layout-dashboard';
	import Layers from '@lucide/svelte/icons/layers';
	import ListTodo from '@lucide/svelte/icons/list-todo';
	import Server from '@lucide/svelte/icons/server';
	import Shapes from '@lucide/svelte/icons/shapes';
	import Users from '@lucide/svelte/icons/users';
	import { Badge, type BadgeVariant } from '$lib/components/ui/badge/index.js';
	import { Button } from '$lib/components/ui/button/index.js';
	import {
		Card,
		CardContent,
		CardDescription,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import {
		Table,
		TableBody,
		TableCell,
		TableHead,
		TableHeader,
		TableRow
	} from '$lib/components/ui/table/index.js';
	import { Tabs, TabsContent, TabsList, TabsTrigger } from '$lib/components/ui/tabs/index.js';
	import {
		formatMemoryMb,
		formatNoValCpus,
		formatNoValUint32,
		formatNoValUint64AsDateTime,
		MOCK_CLUSTER_NAME,
		mockAccountsResponse,
		mockJobsResponse,
		mockNodesResponse,
		mockPartitionsResponse,
		mockTresResponse,
		mockUsersResponse,
		type DbUserAdminLevel,
		type JobState,
		type NodeState,
		type PartitionSchedulerState
	} from '$lib/slurm/index.js';

	let tab = $state('overview');

	const nodes = $derived(mockNodesResponse.nodes ?? []);
	const jobs = $derived(mockJobsResponse.jobs ?? []);
	const partitions = $derived(mockPartitionsResponse.partitions ?? []);
	const accounts = $derived(mockAccountsResponse.accounts ?? []);
	const users = $derived(mockUsersResponse.users ?? []);
	const tresList = $derived(mockTresResponse.tres ?? []);

	const nodesNotDown = $derived(nodes.filter((n) => !n.state.includes('DOWN')).length);
	const jobsRunning = $derived(jobs.filter((j) => j.job_state.includes('RUNNING')).length);
	const jobsPending = $derived(jobs.filter((j) => j.job_state.includes('PENDING')).length);
	const partitionsUp = $derived(
		partitions.filter((p) => p.partition?.state?.includes('UP')).length
	);

	function jobStateVariant(state: JobState): BadgeVariant {
		switch (state) {
			case 'RUNNING':
				return 'default';
			case 'PENDING':
				return 'secondary';
			case 'COMPLETED':
				return 'outline';
			case 'FAILED':
			case 'CANCELLED':
			case 'NODE_FAIL':
			case 'TIMEOUT':
				return 'destructive';
			default:
				return 'outline';
		}
	}

	function nodeStateVariant(state: NodeState): BadgeVariant {
		switch (state) {
			case 'IDLE':
				return 'secondary';
			case 'ALLOCATED':
			case 'MIXED':
			case 'COMPLETING':
				return 'default';
			case 'DRAINING':
			case 'DOWN':
			case 'DRAINED':
				return 'destructive';
			default:
				return 'outline';
		}
	}

	function partitionStateVariant(state: PartitionSchedulerState): BadgeVariant {
		switch (state) {
			case 'UP':
				return 'default';
			case 'DRAIN':
				return 'secondary';
			case 'DOWN':
			case 'INACTIVE':
				return 'destructive';
			default:
				return 'outline';
		}
	}

	function primaryJobState(states: JobState[]): JobState {
		return states[0] ?? 'PENDING';
	}

	function primaryNodeState(states: NodeState[]): NodeState {
		return states[0] ?? 'UNKNOWN';
	}

	function adminLevelVariant(level: DbUserAdminLevel | undefined): BadgeVariant {
		switch (level) {
			case 'administrator':
				return 'default';
			case 'operator':
				return 'secondary';
			default:
				return 'outline';
		}
	}

	function coordinatorNames(coords: { name: string }[] | undefined): string {
		if (!coords?.length) return '—';
		return coords.map((c) => c.name).join(', ');
	}

	function formatCpuSeconds(n: number | undefined): string {
		if (n == null) return '—';
		if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M CPU·s`;
		if (n >= 1000) return `${(n / 1000).toFixed(1)}k CPU·s`;
		return `${Math.round(n)} CPU·s`;
	}
</script>

<svelte:head>
	<title>Slurm — {MOCK_CLUSTER_NAME}</title>
	<meta
		name="description"
		content="Slurm cluster administration dashboard (mock data from OpenAPI schemas)"
	/>
</svelte:head>

<div class="mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
	<header class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
		<div class="space-y-1">
			<div class="flex items-center gap-2 text-sm font-medium text-muted-foreground">
				<Server class="size-4" aria-hidden="true" />
				Slurm REST API · mock data
			</div>
			<h1 class="text-3xl font-semibold tracking-tight">Cluster administration</h1>
			<p class="max-w-2xl text-sm text-muted-foreground">
				Dashboard shaped by <code class="rounded bg-muted px-1 py-0.5 text-xs"
					>slurm-openapi-full.json</code
				>
				schemas. Replace mock imports with live
				<code class="rounded bg-muted px-1 py-0.5 text-xs">/slurm/v0.0.39</code> and
				<code class="rounded bg-muted px-1 py-0.5 text-xs">/slurmdb/v0.0.44</code> calls when you wire
				a controller.
			</p>
		</div>
		<div class="flex flex-wrap items-center gap-2">
			<Button
				variant="outline"
				size="sm"
				href="https://slurm.schedmd.com/"
				target="_blank"
				rel="noreferrer"
			>
				Slurm docs
			</Button>
			<Button size="sm" variant="secondary" disabled title="Submit job (not implemented)"
				>Submit job</Button
			>
		</div>
	</header>

	<section class="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Cluster summary">
		<Card class="py-4" size="sm">
			<CardHeader class="pb-2">
				<CardDescription class="flex items-center gap-2">
					<HardDrive class="size-3.5" aria-hidden="true" />
					Nodes (not DOWN)
				</CardDescription>
				<CardTitle class="text-2xl tabular-nums">{nodesNotDown}</CardTitle>
			</CardHeader>
			<CardContent class="text-xs text-muted-foreground">
				{nodes.length} total in mock · cluster
				<span class="font-medium text-foreground">{MOCK_CLUSTER_NAME}</span>
			</CardContent>
		</Card>
		<Card class="py-4" size="sm">
			<CardHeader class="pb-2">
				<CardDescription class="flex items-center gap-2">
					<Activity class="size-3.5" aria-hidden="true" />
					Running jobs
				</CardDescription>
				<CardTitle class="text-2xl tabular-nums">{jobsRunning}</CardTitle>
			</CardHeader>
			<CardContent class="text-xs text-muted-foreground"
				>{jobs.length} jobs in mock queue snapshot</CardContent
			>
		</Card>
		<Card class="py-4" size="sm">
			<CardHeader class="pb-2">
				<CardDescription class="flex items-center gap-2">
					<ListTodo class="size-3.5" aria-hidden="true" />
					Pending jobs
				</CardDescription>
				<CardTitle class="text-2xl tabular-nums">{jobsPending}</CardTitle>
			</CardHeader>
			<CardContent class="text-xs text-muted-foreground"
				>Waiting on resources or dependencies</CardContent
			>
		</Card>
		<Card class="py-4" size="sm">
			<CardHeader class="pb-2">
				<CardDescription class="flex items-center gap-2">
					<Shapes class="size-3.5" aria-hidden="true" />
					Partitions UP
				</CardDescription>
				<CardTitle class="text-2xl tabular-nums">{partitionsUp}</CardTitle>
			</CardHeader>
			<CardContent class="text-xs text-muted-foreground">
				{partitions.length} partitions in mock · states from
				<code class="text-foreground">partition.state</code>
			</CardContent>
		</Card>
	</section>

	<Tabs bind:value={tab} class="w-full gap-4">
		<TabsList
			variant="line"
			class="w-full justify-start overflow-x-auto **:data-[slot=badge]:border **:data-[slot=badge]:border-border **:data-[slot=badge]:bg-card **:data-[slot=badge]:text-muted-foreground"
		>
			<TabsTrigger value="overview" class="gap-1.5">
				<LayoutDashboard class="size-4 opacity-60" aria-hidden="true" />
				Overview
			</TabsTrigger>
			<TabsTrigger value="nodes" class="gap-1.5">
				<HardDrive class="size-4 opacity-60" aria-hidden="true" />
				Nodes
				<Badge variant="outline" class="ml-1">{nodes.length}</Badge>
			</TabsTrigger>
			<TabsTrigger value="jobs" class="gap-1.5">
				<ListTodo class="size-4 opacity-60" aria-hidden="true" />
				Jobs
				<Badge variant="outline" class="ml-1">{jobs.length}</Badge>
			</TabsTrigger>
			<TabsTrigger value="partitions" class="gap-1.5">
				<Cpu class="size-4 opacity-60" aria-hidden="true" />
				Partitions
				<Badge variant="outline" class="ml-1">{partitions.length}</Badge>
			</TabsTrigger>
			<TabsTrigger value="accounts" class="gap-1.5">
				<Building2 class="size-4 opacity-60" aria-hidden="true" />
				Accounts
				<Badge variant="outline" class="ml-1">{accounts.length}</Badge>
			</TabsTrigger>
			<TabsTrigger value="users" class="gap-1.5">
				<Users class="size-4 opacity-60" aria-hidden="true" />
				Users
				<Badge variant="outline" class="ml-1">{users.length}</Badge>
			</TabsTrigger>
			<TabsTrigger value="tres" class="gap-1.5">
				<Layers class="size-4 opacity-60" aria-hidden="true" />
				TRES
				<Badge variant="outline" class="ml-1">{tresList.length}</Badge>
			</TabsTrigger>
		</TabsList>

		<TabsContent value="overview" class="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle>OpenAPI-driven UI</CardTitle>
					<CardDescription>
						Types in <code class="rounded bg-muted px-1 py-0.5 text-xs">src/lib/slurm/types.ts</code
						>
						mirror Slurm scheduler types (<code class="rounded bg-muted px-1 py-0.5 text-xs"
							>Node</code
						>,
						<code class="rounded bg-muted px-1 py-0.5 text-xs">Job</code>,
						<code class="rounded bg-muted px-1 py-0.5 text-xs">Partition</code>) and SlurmDB types (<code
							class="rounded bg-muted px-1 py-0.5 text-xs">DbAccount</code
						>,
						<code class="rounded bg-muted px-1 py-0.5 text-xs">DbUser</code>,
						<code class="rounded bg-muted px-1 py-0.5 text-xs">DbTres</code>). Mock payloads are the
						documented JSON examples from the same specification file.
					</CardDescription>
				</CardHeader>
				<CardContent class="space-y-4 text-sm">
					<p class="text-muted-foreground">
						Use the tabs above to inspect nodes, jobs, partitions, accounting accounts, users, and
						trackable resources (TRES). Timestamp fields follow the API convention: Unix epoch
						seconds inside <code class="rounded bg-muted px-1 py-0.5 text-xs">NoValUint64</code>
						objects (<code class="rounded bg-muted px-1 py-0.5 text-xs">set</code>,
						<code class="rounded bg-muted px-1 py-0.5 text-xs">infinite</code>,
						<code class="rounded bg-muted px-1 py-0.5 text-xs">number</code>).
					</p>
					<Separator />
					<dl class="grid gap-3 sm:grid-cols-2">
						<div>
							<dt class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
								Scheduler base
							</dt>
							<dd class="font-mono text-sm">/slurm/v0.0.39</dd>
						</div>
						<div>
							<dt class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
								Accounting base
							</dt>
							<dd class="font-mono text-sm">/slurmdb/v0.0.44</dd>
						</div>
					</dl>
				</CardContent>
			</Card>
		</TabsContent>

		<TabsContent value="nodes">
			<Card>
				<CardHeader>
					<CardTitle>Nodes</CardTitle>
					<CardDescription>
						<code class="rounded bg-muted px-1 py-0.5 text-xs">GET /slurm/v0.0.39/nodes</code> ·
						<code class="rounded bg-muted px-1 py-0.5 text-xs">NodesResponse</code>
					</CardDescription>
				</CardHeader>
				<CardContent class="p-0 sm:px-6">
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>Name</TableHead>
								<TableHead>State</TableHead>
								<TableHead class="text-right">CPUs</TableHead>
								<TableHead class="text-right">Alloc / total RAM</TableHead>
								<TableHead class="hidden lg:table-cell">Partitions</TableHead>
								<TableHead class="hidden xl:table-cell">Load</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{#each nodes as node (node.name)}
								<TableRow>
									<TableCell class="font-medium">
										<div>{node.name}</div>
										<div class="text-xs text-muted-foreground">{node.architecture}</div>
									</TableCell>
									<TableCell>
										<div class="flex flex-wrap gap-1">
											{#each node.state as s (s)}
												<Badge variant={nodeStateVariant(s)}>{s}</Badge>
											{/each}
										</div>
										{#if node.reason}
											<p class="mt-1 max-w-xs text-xs text-muted-foreground">{node.reason}</p>
										{/if}
									</TableCell>
									<TableCell class="text-right tabular-nums">
										{node.alloc_cpus} / {node.cpus}
									</TableCell>
									<TableCell class="text-right text-xs tabular-nums">
										{formatMemoryMb(node.alloc_memory)} / {formatMemoryMb(node.real_memory)}
									</TableCell>
									<TableCell class="hidden max-w-xs truncate text-muted-foreground lg:table-cell">
										{node.partitions.join(', ')}
									</TableCell>
									<TableCell class="hidden text-right tabular-nums xl:table-cell">
										{node.cpu_load != null ? `${node.cpu_load}%` : '—'}
									</TableCell>
								</TableRow>
							{/each}
						</TableBody>
					</Table>
				</CardContent>
			</Card>
		</TabsContent>

		<TabsContent value="jobs">
			<Card>
				<CardHeader>
					<CardTitle>Jobs</CardTitle>
					<CardDescription>
						<code class="rounded bg-muted px-1 py-0.5 text-xs">GET /slurm/v0.0.39/jobs</code> ·
						<code class="rounded bg-muted px-1 py-0.5 text-xs">JobsResponse</code>
					</CardDescription>
				</CardHeader>
				<CardContent class="p-0 sm:px-6">
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>ID</TableHead>
								<TableHead>Name</TableHead>
								<TableHead>State</TableHead>
								<TableHead>User</TableHead>
								<TableHead>Partition</TableHead>
								<TableHead class="text-right">CPUs</TableHead>
								<TableHead class="hidden lg:table-cell">Submitted</TableHead>
								<TableHead class="hidden xl:table-cell">Started</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{#each jobs as job (job.job_id)}
								<TableRow>
									<TableCell class="font-mono tabular-nums">{job.job_id}</TableCell>
									<TableCell class="font-medium">{job.name}</TableCell>
									<TableCell>
										<Badge variant={jobStateVariant(primaryJobState(job.job_state))}>
											{primaryJobState(job.job_state)}
										</Badge>
										{#if job.state_reason}
											<p class="mt-1 max-w-[14rem] text-xs text-muted-foreground">
												{job.state_reason}
											</p>
										{/if}
									</TableCell>
									<TableCell>{job.user_name}</TableCell>
									<TableCell>{job.partition}</TableCell>
									<TableCell class="text-right">{formatNoValCpus(job.cpus)}</TableCell>
									<TableCell class="hidden text-xs text-muted-foreground lg:table-cell">
										{formatNoValUint64AsDateTime(job.submit_time)}
									</TableCell>
									<TableCell class="hidden text-xs text-muted-foreground xl:table-cell">
										{formatNoValUint64AsDateTime(job.start_time)}
									</TableCell>
								</TableRow>
							{/each}
						</TableBody>
					</Table>
				</CardContent>
			</Card>
		</TabsContent>

		<TabsContent value="partitions">
			<Card>
				<CardHeader>
					<CardTitle>Partitions</CardTitle>
					<CardDescription>
						<code class="rounded bg-muted px-1 py-0.5 text-xs">GET /slurm/v0.0.39/partitions</code>
						·
						<code class="rounded bg-muted px-1 py-0.5 text-xs">PartitionsResponse</code>
					</CardDescription>
				</CardHeader>
				<CardContent class="p-0 sm:px-6">
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>Name</TableHead>
								<TableHead>State</TableHead>
								<TableHead class="text-right">Nodes</TableHead>
								<TableHead class="text-right">CPUs</TableHead>
								<TableHead class="hidden md:table-cell">QoS</TableHead>
								<TableHead class="hidden lg:table-cell">Default time</TableHead>
								<TableHead class="hidden xl:table-cell">TRES</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{#each partitions as part (part.name)}
								<TableRow>
									<TableCell class="font-medium">{part.name}</TableCell>
									<TableCell>
										{#if part.partition?.state}
											<div class="flex flex-wrap gap-1">
												{#each part.partition.state as st (st)}
													<Badge variant={partitionStateVariant(st)}>{st}</Badge>
												{/each}
											</div>
										{:else}
											<span class="text-muted-foreground">—</span>
										{/if}
									</TableCell>
									<TableCell class="text-right tabular-nums">
										{part.nodes?.total ?? '—'}
									</TableCell>
									<TableCell class="text-right tabular-nums">
										{part.cpus?.total ?? '—'}
									</TableCell>
									<TableCell class="hidden text-xs text-muted-foreground md:table-cell">
										{part.qos?.assigned ?? part.qos?.allowed ?? '—'}
									</TableCell>
									<TableCell class="hidden text-xs text-muted-foreground lg:table-cell">
										{formatNoValUint32(part.defaults?.time, 'min')}
									</TableCell>
									<TableCell
										class="hidden max-w-[min(28rem,50vw)] truncate font-mono text-xs text-muted-foreground xl:table-cell"
									>
										{part.tres?.configured ?? '—'}
									</TableCell>
								</TableRow>
							{/each}
						</TableBody>
					</Table>
				</CardContent>
			</Card>
		</TabsContent>

		<TabsContent value="accounts">
			<Card>
				<CardHeader>
					<CardTitle>Accounts</CardTitle>
					<CardDescription>
						<code class="rounded bg-muted px-1 py-0.5 text-xs">GET /slurmdb/v0.0.44/accounts/</code>
						·
						<code class="rounded bg-muted px-1 py-0.5 text-xs">DbAccountsResponse</code>
					</CardDescription>
				</CardHeader>
				<CardContent class="p-0 sm:px-6">
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>Name</TableHead>
								<TableHead>Description</TableHead>
								<TableHead class="hidden md:table-cell">Organization</TableHead>
								<TableHead class="hidden lg:table-cell">Coordinators</TableHead>
								<TableHead class="text-right">Associations</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{#each accounts as acct (acct.name)}
								<TableRow>
									<TableCell class="font-medium">{acct.name}</TableCell>
									<TableCell class="max-w-[14rem] text-xs text-muted-foreground">
										{acct.description ?? '—'}
									</TableCell>
									<TableCell class="hidden text-xs text-muted-foreground md:table-cell">
										{acct.organization ?? '—'}
									</TableCell>
									<TableCell class="hidden text-xs text-muted-foreground lg:table-cell">
										{coordinatorNames(acct.coordinators)}
									</TableCell>
									<TableCell class="text-right tabular-nums">
										{acct.associations?.length ?? 0}
									</TableCell>
								</TableRow>
							{/each}
						</TableBody>
					</Table>
				</CardContent>
			</Card>
		</TabsContent>

		<TabsContent value="users">
			<Card>
				<CardHeader>
					<CardTitle>Users</CardTitle>
					<CardDescription>
						<code class="rounded bg-muted px-1 py-0.5 text-xs">GET /slurmdb/v0.0.44/users/</code> ·
						<code class="rounded bg-muted px-1 py-0.5 text-xs">DbUsersResponse</code>
					</CardDescription>
				</CardHeader>
				<CardContent class="p-0 sm:px-6">
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>User</TableHead>
								<TableHead>Default account</TableHead>
								<TableHead>Admin</TableHead>
								<TableHead class="text-right">Assocs</TableHead>
								<TableHead class="hidden text-right lg:table-cell"
									>CPU used (primary assoc)</TableHead
								>
								<TableHead class="hidden text-right xl:table-cell">Jobs submitted</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{#each users as u (u.name)}
								<TableRow>
									<TableCell class="font-medium">{u.name}</TableCell>
									<TableCell class="text-muted-foreground">{u.default_account ?? '—'}</TableCell>
									<TableCell>
										<Badge variant={adminLevelVariant(u.admin_level)}>
											{u.admin_level ?? 'none'}
										</Badge>
									</TableCell>
									<TableCell class="text-right tabular-nums">
										{u.associations?.length ?? 0}
									</TableCell>
									<TableCell
										class="hidden text-right text-xs text-muted-foreground tabular-nums lg:table-cell"
									>
										{formatCpuSeconds(u.associations?.[0]?.usage?.cpu)}
									</TableCell>
									<TableCell
										class="hidden text-right text-xs text-muted-foreground tabular-nums xl:table-cell"
									>
										{u.associations?.[0]?.usage?.submitted_jobs ?? '—'}
									</TableCell>
								</TableRow>
							{/each}
						</TableBody>
					</Table>
				</CardContent>
			</Card>
		</TabsContent>

		<TabsContent value="tres">
			<Card>
				<CardHeader>
					<CardTitle>Trackable resources (TRES)</CardTitle>
					<CardDescription>
						<code class="rounded bg-muted px-1 py-0.5 text-xs">GET /slurmdb/v0.0.44/tres/</code> ·
						<code class="rounded bg-muted px-1 py-0.5 text-xs">DbTresResponse</code>
					</CardDescription>
				</CardHeader>
				<CardContent class="p-0 sm:px-6">
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead class="text-right">ID</TableHead>
								<TableHead>Type</TableHead>
								<TableHead>Name</TableHead>
								<TableHead class="hidden md:table-cell">Notes</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{#each tresList as t (t.id)}
								<TableRow>
									<TableCell class="text-right font-mono tabular-nums">{t.id}</TableCell>
									<TableCell>
										<Badge variant="outline">{t.type}</Badge>
									</TableCell>
									<TableCell class="font-mono text-sm">
										{t.name ? t.name : '—'}
									</TableCell>
									<TableCell class="hidden text-xs text-muted-foreground md:table-cell">
										{#if t.type === 'gres' && t.name}
											Generic resource subtype
										{:else if t.type === 'license'}
											License resource
										{:else if t.type === 'cpu' || t.type === 'mem' || t.type === 'node'}
											Cluster-wide {t.type} tracking
										{:else}
											—
										{/if}
									</TableCell>
								</TableRow>
							{/each}
						</TableBody>
					</Table>
				</CardContent>
			</Card>
		</TabsContent>
	</Tabs>
</div>
