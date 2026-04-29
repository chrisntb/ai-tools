<script lang="ts">
  import { ArrowLeft } from '@lucide/svelte';
  import ResourceTable from '$lib/components/ResourceTable.svelte';
  import { mockPartitions } from '$lib/mock-data/partitions';

  function formatTime(seconds: number): string {
    if (seconds === 0) return 'Unlimited';
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    if (days > 0) return `${days}d ${hours}h`;
    return `${hours}h`;
  }

  const columns = [
    { key: 'name', label: 'Partition', width: '15%' },
    { key: 'state', label: 'State', width: '10%' },
    { key: 'total_nodes', label: 'Total Nodes', width: '12%' },
    { key: 'allocated_nodes', label: 'Allocated', width: '12%' },
    { key: 'idle_nodes', label: 'Idle', width: '12%' },
    { key: 'total_cpus', label: 'Total CPUs', width: '12%' },
    { key: 'max_time_per_job', label: 'Max Time Limit', width: '15%', format: formatTime },
    { key: 'default', label: 'Default', width: '10%', format: (v: boolean) => v ? 'Yes' : 'No' },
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
          <h1 class="text-2xl font-bold text-gray-900">Partitions</h1>
          <p class="text-gray-600">Scheduler partitions and queues</p>
        </div>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <!-- Summary Stats -->
    <div class="mb-8 grid gap-4 md:grid-cols-3">
      <div class="rounded-lg bg-white p-4 shadow-sm">
        <p class="text-sm text-gray-600">Total Partitions</p>
        <p class="text-3xl font-bold text-gray-900">{mockPartitions.length}</p>
      </div>
      <div class="rounded-lg bg-white p-4 shadow-sm">
        <p class="text-sm text-gray-600">Active Partitions</p>
        <p class="text-3xl font-bold text-green-600">
          {mockPartitions.filter(p => p.state === 'UP').length}
        </p>
      </div>
      <div class="rounded-lg bg-white p-4 shadow-sm">
        <p class="text-sm text-gray-600">Total Allocable CPUs</p>
        <p class="text-3xl font-bold text-blue-600">
          {mockPartitions.reduce((sum, p) => sum + p.total_cpus, 0)}
        </p>
      </div>
    </div>

    <!-- Partitions Table -->
    <div class="rounded-lg bg-white shadow-sm">
      <div class="border-b border-gray-200 p-4">
        <h2 class="text-lg font-semibold text-gray-900">Partitions List</h2>
      </div>
      <ResourceTable {columns} rows={mockPartitions} />
    </div>
  </main>
</div>
