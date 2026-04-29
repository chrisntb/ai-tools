<script lang="ts">
	import Activity from "@lucide/svelte/icons/activity";
	import ArrowRight from "@lucide/svelte/icons/arrow-right";
	import CircleAlert from "@lucide/svelte/icons/circle-alert";
	import Clock3 from "@lucide/svelte/icons/clock-3";
	import Cpu from "@lucide/svelte/icons/cpu";
	import Database from "@lucide/svelte/icons/database";
	import HardDrive from "@lucide/svelte/icons/hard-drive";
	import Server from "@lucide/svelte/icons/server";
	import ShieldCheck from "@lucide/svelte/icons/shield-check";
	import Sparkles from "@lucide/svelte/icons/sparkles";
	import Users from "@lucide/svelte/icons/users";
	import { Button } from "$lib/components/ui/button/index.js";
	import {
		accounts,
		cluster,
		dashboard,
		jobs,
		nodes,
		partitions,
		reservations,
		tres,
		users,
		type SlurmJob,
		type SlurmNode,
		type SlurmPartition,
		type SlurmReservation
	} from "$lib/data/slurm.js";

	type MetricCard = {
		label: string;
		value: string;
		description: string;
		tone: "neutral" | "success" | "warning";
		icon: typeof Activity;
	};

	const metricCards: MetricCard[] = [
		{
			label: "CPU Pressure",
			value: `${Math.round((dashboard.allocatedCpus / dashboard.totalCpus) * 100)}%`,
			description: `${dashboard.allocatedCpus} of ${dashboard.totalCpus} CPUs allocated`,
			tone: "neutral",
			icon: Cpu
		},
		{
			label: "Memory Footprint",
			value: `${Math.round(dashboard.allocatedMemory / 1024)} GB`,
			description: `${Math.round((dashboard.allocatedMemory / dashboard.totalMemory) * 100)}% of cluster RAM in use`,
			tone: "success",
			icon: HardDrive
		},
		{
			label: "Running Jobs",
			value: `${dashboard.runningJobs}`,
			description: `${dashboard.pendingJobs} pending and waiting`,
			tone: "neutral",
			icon: Activity
		},
		{
			label: "Attention Needed",
			value: `${dashboard.flaggedNodes}`,
			description: "Nodes in drain, down, or unknown state",
			tone: "warning",
			icon: CircleAlert
		}
	];

	const quickActions = [
		"Drain unhealthy nodes",
		"Review pending queue",
		"Validate reservation windows"
	];

	const topAccounts = [...accounts]
		.sort(
			(a, b) =>
				(b.associations?.[0]?.usage?.raw_usage ?? 0) - (a.associations?.[0]?.usage?.raw_usage ?? 0)
		)
		.slice(0, 4);

	const nodeUtilization = (node: SlurmNode) =>
		node.cpus === 0 ? 0 : Math.round((node.alloc_cpus / node.cpus) * 100);

	const memoryUtilization = (node: SlurmNode) =>
		node.real_memory === 0 ? 0 : Math.round((node.alloc_memory / node.real_memory) * 100);

	const stateTone = (states: string[]) => {
		if (states.some((state) => ["DOWN", "DRAINING", "DRAINED", "UNKNOWN"].includes(state))) {
			return "warning";
		}

		if (states.some((state) => ["ALLOCATED", "MIXED", "RUNNING"].includes(state))) {
			return "success";
		}

		return "neutral";
	};

	const formatDate = (epoch?: number) =>
		epoch
			? new Intl.DateTimeFormat("en-NZ", {
					month: "short",
					day: "numeric",
					hour: "numeric",
					minute: "2-digit",
					hour12: false,
					timeZone: "Pacific/Auckland"
				}).format(new Date(epoch * 1000))
			: "Not scheduled";

	const formatMinutes = (minutes?: number) => {
		if (!minutes) return "Unset";
		if (minutes >= 60 * 24) return `${Math.round(minutes / (60 * 24))}d`;
		if (minutes >= 60) return `${Math.round(minutes / 60)}h`;
		return `${minutes}m`;
	};

	const jobHeadline = (job: SlurmJob) =>
		job.state_reason ? `${job.job_state.join(", ")}: ${job.state_reason}` : job.job_state.join(", ");

	const partitionState = (partition: SlurmPartition) =>
		partition.partition?.state?.join(", ") ?? "Unknown";

	const reservationWindow = (reservation: SlurmReservation) =>
		`${formatDate(reservation.start_time?.number)} to ${formatDate(reservation.end_time?.number)}`;
</script>

<svelte:head>
	<title>Slurm Cluster Administration Dashboard</title>
	<meta
		name="description"
		content="Mock-backed Slurm administration dashboard built with SvelteKit from the OpenAPI schema."
	/>
</svelte:head>

<div class="dashboard-shell">
	<section class="hero-panel">
		<div class="hero-copy">
			<div class="hero-kicker">
				<Sparkles class="size-4" />
				<span>Slurm Cluster Administration Dashboard</span>
			</div>
			<h1>Operational visibility for the cluster, queue, and accounting plane.</h1>
			<p>
				This mock UI mirrors the Slurm OpenAPI models for nodes, jobs, partitions, reservations,
				accounts, users, and TRES so it can graduate cleanly to live data later.
			</p>
			<div class="hero-meta">
				<div>
					<span>Cluster</span>
					<strong>{cluster.name}</strong>
				</div>
				<div>
					<span>API Model</span>
					<strong>{cluster.apiVersion}</strong>
				</div>
				<div>
					<span>Controller</span>
					<strong>{cluster.controllerVersion}</strong>
				</div>
				<div>
					<span>Last Sync</span>
					<strong>{formatDate(Date.parse(cluster.lastSync) / 1000)}</strong>
				</div>
			</div>
			<div class="hero-actions">
				<Button size="lg" class="bg-[linear-gradient(120deg,var(--color-primary),var(--color-accent))] text-slate-950 hover:opacity-90">
					<ShieldCheck class="size-4" />
					Sync Cluster State
				</Button>
				<Button variant="outline" size="lg" class="border-white/15 bg-white/5 text-white hover:bg-white/10">
					<Database class="size-4" />
					Inspect API Shape
				</Button>
			</div>
		</div>

		<div class="hero-aside">
			<div class="status-card">
				<div class="status-label">
					<Activity class="size-4" />
					Realtime posture
				</div>
				<div class="status-value">{dashboard.runningJobs} active jobs across {nodes.length} nodes</div>
				<p>
					Flagged infrastructure is isolated to {dashboard.flaggedNodes} nodes, while the GPU lane
					remains saturated.
				</p>
			</div>

			<div class="action-list">
				{#each quickActions as action}
					<div class="action-row">
						<span>{action}</span>
						<ArrowRight class="size-4" />
					</div>
				{/each}
			</div>
		</div>
	</section>

	<section class="metrics-grid">
		{#each metricCards as metric}
			<div class={`metric-card tone-${metric.tone}`}>
				<div class="metric-icon">
					<metric.icon class="size-5" />
				</div>
				<div class="metric-label">{metric.label}</div>
				<div class="metric-value">{metric.value}</div>
				<p>{metric.description}</p>
			</div>
		{/each}
	</section>

	<section class="content-grid">
		<div class="panel panel-large">
			<div class="panel-heading">
				<div>
					<span class="eyebrow">Compute fabric</span>
					<h2>Node health and capacity</h2>
				</div>
				<Button variant="outline" size="sm" class="border-border/60 bg-background/60">
					<Server class="size-4" />
					View node inventory
				</Button>
			</div>

			<div class="node-list">
				{#each nodes as node}
					<div class="node-card">
						<div class="node-topline">
							<div>
								<h3>{node.name}</h3>
								<p>{node.hostname} · {node.architecture} · {node.partitions.join(", ")}</p>
							</div>
							<div class={`badge tone-${stateTone(node.state)}`}>{node.state.join(", ")}</div>
						</div>

						<div class="usage-pair">
							<div>
								<div class="usage-label">CPU allocation</div>
								<div class="usage-bar"><span style={`width:${nodeUtilization(node)}%`}></span></div>
								<div class="usage-meta">{node.alloc_cpus}/{node.cpus} CPUs · load {node.cpu_load ?? 0}%</div>
							</div>
							<div>
								<div class="usage-label">Memory allocation</div>
								<div class="usage-bar"><span style={`width:${memoryUtilization(node)}%`}></span></div>
								<div class="usage-meta">
									{Math.round(node.alloc_memory / 1024)} / {Math.round(node.real_memory / 1024)} GB
								</div>
							</div>
						</div>

						<div class="node-footer">
							<span>{node.gres ?? "CPU only"}</span>
							<span>{node.reason ?? "Healthy and schedulable"}</span>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div class="panel">
			<div class="panel-heading">
				<div>
					<span class="eyebrow">Queue state</span>
					<h2>Jobs</h2>
				</div>
				<div class="inline-stat">{jobs.length} total</div>
			</div>

			<div class="compact-list">
				{#each jobs as job}
					<div class="compact-row">
						<div>
							<strong>{job.name}</strong>
							<p>#{job.job_id} · {job.user_name} · {job.partition}</p>
						</div>
						<div class="compact-meta">
							<div class={`badge tone-${stateTone(job.job_state)}`}>{job.job_state[0]}</div>
							<span>{jobHeadline(job)}</span>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div class="panel">
			<div class="panel-heading">
				<div>
					<span class="eyebrow">Scheduling</span>
					<h2>Partitions</h2>
				</div>
				<div class="inline-stat">{partitions.length} lanes</div>
			</div>

			<div class="compact-list">
				{#each partitions as partition}
					<div class="compact-row">
						<div>
							<strong>{partition.name}</strong>
							<p>{partition.nodes?.configured} · {partition.tres?.configured}</p>
						</div>
						<div class="compact-meta">
							<div class={`badge tone-${stateTone(partition.partition?.state ?? [])}`}>
								{partitionState(partition)}
							</div>
							<span>
								Default {formatMinutes(partition.defaults?.time?.number)} · tier {partition.priority?.tier}
							</span>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div class="panel">
			<div class="panel-heading">
				<div>
					<span class="eyebrow">Maintenance windows</span>
					<h2>Reservations</h2>
				</div>
				<div class="inline-stat">{reservations.length} scheduled</div>
			</div>

			<div class="compact-list">
				{#each reservations as reservation}
					<div class="compact-row">
						<div>
							<strong>{reservation.name}</strong>
							<p>{reservation.partition} · {reservation.node_list}</p>
						</div>
						<div class="compact-meta">
							<div class={`badge tone-${stateTone(reservation.flags)}`}>{reservation.flags[0]}</div>
							<span>{reservationWindow(reservation)}</span>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<section class="bottom-grid">
		<div class="panel">
			<div class="panel-heading">
				<div>
					<span class="eyebrow">Accounting</span>
					<h2>Top accounts</h2>
				</div>
				<Users class="size-4 text-[var(--color-accent)]" />
			</div>

			<div class="account-stack">
				{#each topAccounts as account}
					<div class="account-row">
						<div>
							<strong>{account.name}</strong>
							<p>{account.description}</p>
						</div>
						<div class="account-metrics">
							<span>{account.associations?.[0]?.usage?.raw_usage ?? 0}% share used</span>
							<span>{account.associations?.[0]?.qos?.join(", ")}</span>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div class="panel">
			<div class="panel-heading">
				<div>
					<span class="eyebrow">Identity plane</span>
					<h2>Users and roles</h2>
				</div>
				<ShieldCheck class="size-4 text-[var(--color-accent)]" />
			</div>

			<div class="compact-list">
				{#each users as user}
					<div class="compact-row">
						<div>
							<strong>{user.name}</strong>
							<p>Default account {user.default_account ?? "unset"}</p>
						</div>
						<div class="compact-meta">
							<div class={`badge tone-${user.admin_level === "administrator" ? "warning" : "neutral"}`}>
								{user.admin_level ?? "none"}
							</div>
							<span>{user.flags?.join(", ") || "No special flags"}</span>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div class="panel">
			<div class="panel-heading">
				<div>
					<span class="eyebrow">Trackable resources</span>
					<h2>TRES inventory</h2>
				</div>
				<Cpu class="size-4 text-[var(--color-accent)]" />
			</div>

			<div class="tres-grid">
				{#each tres as entry}
					<div class="tres-card">
						<div class="tres-type">{entry.type}</div>
						<div class="tres-name">{entry.name || "cluster-wide"}</div>
						<div class="tres-count">{entry.count ?? "--"}</div>
					</div>
				{/each}
			</div>
		</div>

		<div class="panel callout">
			<div class="panel-heading">
				<div>
					<span class="eyebrow">Schema-first frontend</span>
					<h2>Why this structure works</h2>
				</div>
				<Clock3 class="size-4 text-[var(--color-accent)]" />
			</div>

			<p>
				The dashboard layout tracks the OpenAPI object groups one-to-one, which keeps component
				boundaries aligned with future API fetches and makes it straightforward to add filters,
				detail drawers, and mutations later.
			</p>
			<ul>
				<li>Nodes, jobs, partitions, and reservations map to cluster operations.</li>
				<li>Accounts, users, associations, and TRES map to the SlurmDB side.</li>
				<li>Mock values already respect wrapper fields like `NoValUint32` and `NoValUint64`.</li>
			</ul>
		</div>
	</section>
</div>
