<script lang="ts">
  import { mockPartitions } from "$lib/mock-data/openapi-parser";
  import * as Table from "$lib/components/ui/table/index.js";
  import * as Card from "$lib/components/ui/card/index.js";
</script>

<div class="flex flex-col gap-6">
  <div>
    <h1 class="text-3xl font-bold tracking-tight">Partitions</h1>
    <p class="text-muted-foreground">Manage job queuing queues and resource limits.</p>
  </div>

  <Card.Root>
    <Card.Content class="p-0">
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.Head>Partition Name</Table.Head>
            <Table.Head>State</Table.Head>
            <Table.Head>Total CPUs</Table.Head>
            <Table.Head>Max Nodes</Table.Head>
            <Table.Head class="text-right">Max Time</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {#each mockPartitions as partition}
            <Table.Row>
              <Table.Cell class="font-medium">{partition.name}</Table.Cell>
              <Table.Cell>{partition.state_up ? "UP" : "DOWN"}</Table.Cell>
              <Table.Cell>{partition.total_cpus}</Table.Cell>
              <Table.Cell>{partition.maximum_nodes}</Table.Cell>
              <Table.Cell class="text-right">{partition.max_time_str || "UNLIMITED"}</Table.Cell>
            </Table.Row>
          {/each}
        </Table.Body>
      </Table.Root>
    </Card.Content>
  </Card.Root>
</div>
