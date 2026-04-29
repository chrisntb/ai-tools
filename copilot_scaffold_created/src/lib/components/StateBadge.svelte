<script lang="ts">
  import { Badge } from '@/components/ui/badge';

  interface Props {
    state: string | string[];
    variant?: 'default' | 'success' | 'warning' | 'error';
  }

  let { state, variant }: Props = $props();

  function getVariant(s: string): 'default' | 'success' | 'warning' | 'destructive' | 'secondary' {
    const lowerState = s.toLowerCase();
    if (
      lowerState.includes('running') ||
      lowerState.includes('allocated') ||
      lowerState.includes('up')
    ) {
      return 'default';
    }
    if (lowerState.includes('idle') || lowerState.includes('pending')) {
      return 'secondary';
    }
    if (lowerState.includes('draining') || lowerState.includes('drained')) {
      return 'warning';
    }
    if (lowerState.includes('down')) {
      return 'destructive';
    }
    return 'secondary';
  }

  const states = $derived(Array.isArray(state) ? state : [state]);
</script>

<div class="flex flex-wrap gap-2">
  {#each states as s}
    <Badge variant={getVariant(s)}>{s}</Badge>
  {/each}
</div>
