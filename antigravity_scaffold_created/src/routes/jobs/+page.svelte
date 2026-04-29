<script lang="ts">
  import { mockJobs } from "$lib/mock-data/openapi-parser";
  import * as Table from "$lib/components/ui/table/index.js";
  import * as Card from "$lib/components/ui/card/index.js";

  function getStateColor(state: string) {
    switch(state) {
      case 'RUNNING': return 'bg-green-100 text-green-900 dark:bg-green-900/50 dark:text-green-300';
      case 'PENDING': return 'bg-yellow-100 text-yellow-900 dark:bg-yellow-900/50 dark:text-yellow-300';
      case 'FAILED': return 'bg-red-100 text-red-900 dark:bg-red-900/50 dark:text-red-300';
      case 'COMPLETED': return 'bg-zinc-200 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300';
      default: return 'bg-zinc-200 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300';
    }
  }
</script>

<div class="flex flex-col gap-6">
  <div>
    <h1 class="text-3xl font-bold tracking-tight">Jobs</h1>
    <p class="text-muted-foreground">View currently active and recently completed jobs.</p>
  </div>

  <Card.Root>
    <Card.Content class="p-0">
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.Head>Job ID</Table.Head>
            <Table.Head>Name</Table.Head>
            <Table.Head>User</Table.Head>
            <Table.Head>Partition</Table.Head>
            <Table.Head class="text-right">State</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {#each mockJobs as job}
            <Table.Row>
              <Table.Cell class="font-medium">{job.job_id}</Table.Cell>
              <Table.Cell>{job.name}</Table.Cell>
              <Table.Cell>{job.user_name}</Table.Cell>
              <Table.Cell>{job.partition}</Table.Cell>
              <Table.Cell class="text-right">
                <div class={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent ${getStateColor(job.job_state)}`}>
                  {job.job_state}
                </div>
              </Table.Cell>
            </Table.Row>
          {/each}
        </Table.Body>
      </Table.Root>
    </Card.Content>
  </Card.Root>
</div>
