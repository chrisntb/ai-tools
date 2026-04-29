<script lang="ts">
  import { ArrowLeft, Zap } from '@lucide/svelte';
  import ResourceTable from '$lib/components/ResourceTable.svelte';
  import DetailCard from '$lib/components/DetailCard.svelte';
  import StateBadge from '$lib/components/StateBadge.svelte';
  import { mockJobs } from '$lib/mock-data/jobs';

  function formatTime(timestamp: number): string {
    if (timestamp === 0) return 'Not started';
    return new Date(timestamp * 1000).toLocaleString();
  }

  function formatDuration(start: number, end: number): string {
    if (start === 0) return '-';
    const duration = (end || Math.floor(Date.now() / 1000)) - start;
    const hours = Math.floor(duration / 3600);
    const minutes = Math.floor((duration % 3600) / 60);
    return `${hours}h ${minutes}m`;
  }

  const columns = [
    { key: 'id', label: 'Job ID', width: '10%' },
    { key: 'name', label: 'Job Name', width: '15%' },
    { key: 'user_name', label: 'User', width: '10%' },
    { key: 'account', label: 'Account', width: '12%' },
    { key: 'partition', label: 'Partition', width: '10%' },
    { key: 'num_cpus', label: 'CPUs', width: '8%' },
    { key: 'num_nodes', label: 'Nodes', width: '8%' },
    { key: 'state', label: 'State', width: '15%' },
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
          <h1 class="text-2xl font-bold text-gray-900">Jobs</h1>
          <p class="text-gray-600">Job queue and history</p>
        </div>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <!-- Summary Stats -->
    <div class="mb-8 grid gap-4 md:grid-cols-4">
      <div class="rounded-lg bg-white p-4 shadow-sm">
        <p class="text-sm text-gray-600">Total Jobs</p>
        <p class="text-3xl font-bold text-gray-900">{mockJobs.length}</p>
      </div>
      <div class="rounded-lg bg-white p-4 shadow-sm">
        <p class="text-sm text-gray-600">Running</p>
        <p class="text-3xl font-bold text-green-600">
          {mockJobs.filter(j => j.state === 'RUNNING').length}
        </p>
      </div>
      <div class="rounded-lg bg-white p-4 shadow-sm">
        <p class="text-sm text-gray-600">Pending</p>
        <p class="text-3xl font-bold text-blue-600">
          {mockJobs.filter(j => j.state === 'PENDING').length}
        </p>
      </div>
      <div class="rounded-lg bg-white p-4 shadow-sm">
        <p class="text-sm text-gray-600">Total CPUs Used</p>
        <p class="text-3xl font-bold text-purple-600">
          {mockJobs.reduce((sum, j) => sum + j.num_cpus, 0)}
        </p>
      </div>
    </div>

    <!-- Jobs Table -->
    <div class="rounded-lg bg-white shadow-sm">
      <div class="border-b border-gray-200 p-4">
        <h2 class="text-lg font-semibold text-gray-900">Jobs List</h2>
      </div>
      <ResourceTable {columns} rows={mockJobs} />
    </div>
  </main>
</div>
