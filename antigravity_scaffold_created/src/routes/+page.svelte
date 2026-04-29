<script lang="ts">
  import { mockJobs, mockNodes, mockPartitions } from "$lib/mock-data/openapi-parser";
  import * as Card from "$lib/components/ui/card/index.js";
  import { Activity, Server, Layers, Cpu } from "lucide-svelte";
  
  const activeJobs = mockJobs.filter(j => j.job_state === "RUNNING").length;
  const idleNodes = mockNodes.filter(n => n.state === "idle").length;
  const downNodes = mockNodes.filter(n => n.state === "down").length;
  
</script>

<div class="flex flex-col gap-6">
  <div>
    <h1 class="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
    <p class="text-muted-foreground">Welcome to the Slurm Administration Dashboard.</p>
  </div>

  <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
    <Card.Root>
      <Card.Header class="flex flex-row items-center justify-between pb-2">
        <Card.Title class="text-sm font-medium">Total Nodes</Card.Title>
        <Server class="h-4 w-4 text-muted-foreground" />
      </Card.Header>
      <Card.Content>
        <div class="text-2xl font-bold">{mockNodes.length}</div>
        <p class="text-xs text-muted-foreground">
          {idleNodes} idle, {downNodes} down
        </p>
      </Card.Content>
    </Card.Root>

    <Card.Root>
      <Card.Header class="flex flex-row items-center justify-between pb-2">
        <Card.Title class="text-sm font-medium">Active Jobs</Card.Title>
        <Activity class="h-4 w-4 text-muted-foreground" />
      </Card.Header>
      <Card.Content>
        <div class="text-2xl font-bold">{activeJobs}</div>
        <p class="text-xs text-muted-foreground">
          Out of {mockJobs.length} total tracked jobs
        </p>
      </Card.Content>
    </Card.Root>

    <Card.Root>
      <Card.Header class="flex flex-row items-center justify-between pb-2">
        <Card.Title class="text-sm font-medium">Partitions</Card.Title>
        <Layers class="h-4 w-4 text-muted-foreground" />
      </Card.Header>
      <Card.Content>
        <div class="text-2xl font-bold">{mockPartitions.length}</div>
        <p class="text-xs text-muted-foreground">
          Active partitions configured
        </p>
      </Card.Content>
    </Card.Root>

    <Card.Root>
      <Card.Header class="flex flex-row items-center justify-between pb-2">
        <Card.Title class="text-sm font-medium">System Load</Card.Title>
        <Cpu class="h-4 w-4 text-muted-foreground" />
      </Card.Header>
      <Card.Content>
        <div class="text-2xl font-bold">~42%</div>
        <p class="text-xs text-muted-foreground">
          Average CPU utilization
        </p>
      </Card.Content>
    </Card.Root>
  </div>

  <div class="grid flex-1 gap-4 lg:grid-cols-2">
    <Card.Root>
      <Card.Header>
        <Card.Title>Recent Jobs</Card.Title>
        <Card.Description>Latest jobs submitted to the scheduler.</Card.Description>
      </Card.Header>
      <Card.Content>
        <div class="space-y-4">
          {#each mockJobs.slice(0, 5) as job}
            <div class="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
              <div>
                <p class="text-sm font-medium">{job.name}</p>
                <p class="text-xs text-muted-foreground">Job ID: {job.job_id}</p>
              </div>
              <div class="text-sm font-medium">
                {job.job_state}
              </div>
            </div>
          {/each}
        </div>
      </Card.Content>
    </Card.Root>

    <Card.Root>
      <Card.Header>
        <Card.Title>Node Status</Card.Title>
        <Card.Description>Nodes currently requiring attention.</Card.Description>
      </Card.Header>
      <Card.Content>
        <div class="space-y-4">
          {#each mockNodes.filter(n => n.state !== 'idle' && n.state !== 'allocated').slice(0, 5) as node}
            <div class="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
              <div>
                <p class="text-sm font-medium">{node.name}</p>
                <p class="text-xs text-muted-foreground text-destructive">{node.reason || 'No reason provided'}</p>
              </div>
              <div class="text-sm font-medium">
                {node.state}
              </div>
            </div>
          {/each}
          {#if mockNodes.filter(n => n.state !== 'idle' && n.state !== 'allocated').length === 0}
            <p class="text-sm text-muted-foreground">All nodes operating normally.</p>
          {/if}
        </div>
      </Card.Content>
    </Card.Root>
  </div>
</div>
