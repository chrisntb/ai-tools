<script lang="ts">
  import { Badge } from '@/components/ui/badge';

  interface Props {
    title: string;
    description: string;
    count?: number;
    icon?: string;
    status?: 'success' | 'warning' | 'error' | 'info';
  }

  let { title = '', description = '', count, icon, status = 'info' }: Props = $props();
</script>

<div
  class="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-md"
>
  <div class="flex items-start justify-between">
    <div class="flex-1">
      <h3 class="font-semibold text-gray-900">{title}</h3>
      <p class="mt-1 text-sm text-gray-600">{description}</p>
    </div>
    {#if count !== undefined}
      <Badge class="ml-4">{count}</Badge>
    {/if}
  </div>
</div>
