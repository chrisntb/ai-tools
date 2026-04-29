<script lang="ts">
  import { Badge } from '@/components/ui/badge';

  interface Props {
    title: string;
    fields: Array<{
      label: string;
      value: any;
      format?: (v: any) => string;
    }>;
  }

  let { title = '', fields = [] }: Props = $props();
</script>

<div class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
  <h2 class="mb-4 text-xl font-semibold text-gray-900">{title}</h2>
  <div class="space-y-3">
    {#each fields as field}
      <div class="flex items-center justify-between border-b border-gray-100 pb-3 last:border-0">
        <span class="text-sm font-medium text-gray-600">{field.label}</span>
        <span class="text-sm text-gray-900">
          {field.format ? field.format(field.value) : field.value || 'N/A'}
        </span>
      </div>
    {/each}
  </div>
</div>
