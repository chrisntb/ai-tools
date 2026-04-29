<script lang="ts">
  import { ArrowLeft } from '@lucide/svelte';
  import ResourceTable from '$lib/components/ResourceTable.svelte';
  import { mockAccounts } from '$lib/mock-data/accounts';

  const columns = [
    { key: 'name', label: 'Account Name', width: '20%' },
    { key: 'organization', label: 'Organization', width: '30%' },
    { key: 'description', label: 'Description', width: '50%' },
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
          <h1 class="text-2xl font-bold text-gray-900">Accounts</h1>
          <p class="text-gray-600">Accounting accounts (slurmdb)</p>
        </div>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <!-- Summary Stats -->
    <div class="rounded-lg bg-white p-4 shadow-sm mb-8">
      <p class="text-sm text-gray-600">Total Accounts</p>
      <p class="text-3xl font-bold text-gray-900">{mockAccounts.length}</p>
    </div>

    <!-- Accounts Table -->
    <div class="rounded-lg bg-white shadow-sm">
      <div class="border-b border-gray-200 p-4">
        <h2 class="text-lg font-semibold text-gray-900">Accounts List</h2>
      </div>
      <ResourceTable {columns} rows={mockAccounts} />
    </div>
  </main>
</div>
