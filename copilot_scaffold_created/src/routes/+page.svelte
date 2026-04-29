<script lang="ts">
  import { Server, Zap, Users, BookOpen, Database, Key } from '@lucide/svelte';
  import ResourceCard from '$lib/components/ResourceCard.svelte';
  import { mockNodes } from '$lib/mock-data/nodes';
  import { mockJobs } from '$lib/mock-data/jobs';
  import { mockPartitions } from '$lib/mock-data/partitions';
  import { mockAccounts } from '$lib/mock-data/accounts';
  import { mockUsers } from '$lib/mock-data/users';

  const resources = [
    {
      title: 'Nodes',
      description: 'Compute cluster nodes',
      count: mockNodes.length,
      icon: 'server',
      href: '/nodes'
    },
    {
      title: 'Jobs',
      description: 'Job queue and history',
      count: mockJobs.length,
      icon: 'zap',
      href: '/jobs'
    },
    {
      title: 'Partitions',
      description: 'Scheduler partitions',
      count: mockPartitions.length,
      icon: 'layers',
      href: '/partitions'
    },
    {
      title: 'Accounts',
      description: 'User accounts',
      count: mockAccounts.length,
      icon: 'building',
      href: '/accounts'
    },
    {
      title: 'Users',
      description: 'System users',
      count: mockUsers.length,
      icon: 'users',
      href: '/users'
    }
  ];
</script>

<div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
  <!-- Header -->
  <header class="border-b border-gray-200 bg-white shadow-sm">
    <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div class="flex items-center gap-3">
        <Server class="h-8 w-8 text-blue-600" />
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Slurm API Explorer</h1>
          <p class="text-gray-600">Workload Manager Resource Dashboard</p>
        </div>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <!-- Hero Section -->
    <div class="mb-12">
      <h2 class="text-2xl font-bold text-gray-900">API Resources</h2>
      <p class="mt-2 text-gray-600">
        Explore the Slurm OpenAPI specification with real-time mock data
      </p>
    </div>

    <!-- Resource Grid -->
    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {#each resources as resource}
        <a
          href={resource.href}
          class="transition-transform hover:scale-105"
        >
          <ResourceCard
            title={resource.title}
            description={resource.description}
            count={resource.count}
          />
        </a>
      {/each}
    </div>

    <!-- API Info Section -->
    <div class="mt-16 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <h3 class="mb-4 text-lg font-semibold text-gray-900">About Slurm</h3>
      <div class="space-y-3 text-gray-600">
        <p>
          <strong>Slurm</strong> is an open-source workload manager used for managing HPC clusters and allocating resources to applications efficiently.
        </p>
        <p>
          This application renders the Slurm REST API specification with mock data, allowing you to explore the available endpoints and data structures.
        </p>
        <p class="text-sm">
          <strong>API Version:</strong> Slurm v0.0.39 / SlurmDB v0.0.44
        </p>
      </div>
    </div>
  </main>
</div>
