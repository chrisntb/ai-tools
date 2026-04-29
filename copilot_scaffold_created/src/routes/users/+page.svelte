<script lang="ts">
  import { ArrowLeft } from '@lucide/svelte';
  import ResourceTable from '$lib/components/ResourceTable.svelte';
  import { mockUsers } from '$lib/mock-data/users';

  const columns = [
    { key: 'name', label: 'Username', width: '20%' },
    { key: 'uid', label: 'User ID', width: '15%' },
    { key: 'admin_level', label: 'Admin Level', width: '25%' },
    { key: 'default_account', label: 'Default Account', width: '40%' },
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
          <h1 class="text-2xl font-bold text-gray-900">Users</h1>
          <p class="text-gray-600">System users (slurmdb)</p>
        </div>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <!-- Summary Stats -->
    <div class="mb-8 grid gap-4 md:grid-cols-3">
      <div class="rounded-lg bg-white p-4 shadow-sm">
        <p class="text-sm text-gray-600">Total Users</p>
        <p class="text-3xl font-bold text-gray-900">{mockUsers.length}</p>
      </div>
      <div class="rounded-lg bg-white p-4 shadow-sm">
        <p class="text-sm text-gray-600">Administrators</p>
        <p class="text-3xl font-bold text-red-600">
          {mockUsers.filter(u => u.admin_level === 'Administrator').length}
        </p>
      </div>
      <div class="rounded-lg bg-white p-4 shadow-sm">
        <p class="text-sm text-gray-600">Regular Users</p>
        <p class="text-3xl font-bold text-blue-600">
          {mockUsers.filter(u => u.admin_level === 'None').length}
        </p>
      </div>
    </div>

    <!-- Users Table -->
    <div class="rounded-lg bg-white shadow-sm">
      <div class="border-b border-gray-200 p-4">
        <h2 class="text-lg font-semibold text-gray-900">Users List</h2>
      </div>
      <ResourceTable {columns} rows={mockUsers} />
    </div>
  </main>
</div>
