<script lang="ts">
  import { ArrowLeft, Server } from '@lucide/svelte';
  import { Button } from '$lib/components/ui/button';
  import ResourceTable from '$lib/components/ResourceTable.svelte';
  import StateBadge from '$lib/components/StateBadge.svelte';
  import { mockNodes } from '$lib/mock-data/nodes';

  const columns = [
    { key: 'name', label: 'Node Name', width: '15%' },
    { key: 'hostname', label: 'Hostname', width: '15%' },
    { key: 'address', label: 'Address', width: '12%' },
    { key: 'cpus', label: 'CPUs', width: '8%' },
    { key: 'real_memory', label: 'Memory (MB)', width: '12%', format: (v: number) => v.toLocaleString() },
    { key: 'architecture', label: 'Architecture', width: '12%' },
    { key: 'state', label: 'State', width: '20%', format: (v: string[]) => v.join(', ') },
  ];
</script>

<div class="min-h-screen bg-gray-50">
  <!-- Header -->
  <header class="border-b border-gray-200 bg-white shadow-sm">
    <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div class="flex items-center gap-4">
        <a href="/" class="text-gray-600 hover:text-gray-900">
          <ArrowLeft class="h-6 w-6" />
        </a>
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Compute Nodes</h1>
          <p class="text-gray-600">Cluster compute node status and information</p>
        </div>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <!-- Summary Stats -->
    <div class="mb-8 grid gap-4 md:grid-cols-3">
      <div class="rounded-lg bg-white p-4 shadow-sm">
        <p class="text-sm text-gray-600">Total Nodes</p>
        <p class="text-3xl font-bold text-gray-900">{mockNodes.length}</p>
      </div>
      <div class="rounded-lg bg-white p-4 shadow-sm">
        <p class="text-sm text-gray-600">Allocated</p>
        <p class="text-3xl font-bold text-green-600">
          {mockNodes.filter(n => n.state.includes('ALLOCATED')).length}
        </p>
      </div>
      <div class="rounded-lg bg-white p-4 shadow-sm">
        <p class="text-sm text-gray-600">Idle</p>
        <p class="text-3xl font-bold text-blue-600">
          {mockNodes.filter(n => n.state.includes('IDLE')).length}
        </p>
      </div>
    </div>

    <!-- Nodes Table -->
    <div class="rounded-lg bg-white shadow-sm">
      <div class="border-b border-gray-200 p-4">
        <h2 class="text-lg font-semibold text-gray-900">Nodes List</h2>
      </div>
      <ResourceTable {columns} rows={mockNodes} />
    </div>
  </main>
</div>
