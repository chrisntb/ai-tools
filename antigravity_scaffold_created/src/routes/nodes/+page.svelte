<script lang="ts">
  import { mockNodes } from "$lib/mock-data/openapi-parser";
  import * as Table from "$lib/components/ui/table/index.js";
  import * as Card from "$lib/components/ui/card/index.js";
  import { Badge } from "$lib/components/ui/badge/index.js";

  function getStateColor(state: string) {
    if (state === 'idle') return 'bg-zinc-200 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300';
    if (state === 'allocated') return 'bg-blue-100 text-blue-900 dark:bg-blue-900/50 dark:text-blue-300';
    if (state === 'down' || state === 'drained') return 'bg-red-100 text-red-900 dark:bg-red-900/50 dark:text-red-300';
    return 'default';
  }
</script>

<div class="flex flex-col gap-6">
  <div>
    <h1 class="text-3xl font-bold tracking-tight">Nodes</h1>
    <p class="text-muted-foreground">Manage and view the compute nodes in your cluster.</p>
  </div>

  <Card.Root>
    <Card.Content class="p-0">
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.Head>Name</Table.Head>
            <Table.Head>State</Table.Head>
            <Table.Head>CPUs</Table.Head>
            <Table.Head>Memory (MB)</Table.Head>
            <Table.Head class="text-right">OS</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {#each mockNodes as node}
            <Table.Row>
              <Table.Cell class="font-medium">{node.name}</Table.Cell>
              <Table.Cell>
                <div class={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent ${getStateColor(node.state)}`}>
                  {node.state}
                </div>
              </Table.Cell>
              <Table.Cell>{node.cpus || node.cores}</Table.Cell>
              <Table.Cell>{node.real_memory || node.alloc_memory}</Table.Cell>
              <Table.Cell class="text-right">{node.operating_system}</Table.Cell>
            </Table.Row>
          {/each}
        </Table.Body>
      </Table.Root>
    </Card.Content>
  </Card.Root>
</div>
