<script lang="ts">
  export interface TableColumn {
    key: string;
    label: string;
    width?: string;
    format?: (value: any) => string;
  }

  interface Props {
    columns: TableColumn[];
    rows: Record<string, any>[];
    loading?: boolean;
  }

  let { columns = [], rows = [], loading = false }: Props = $props();

  function getValueAtPath(obj: any, path: string): any {
    return path.split('.').reduce((current, prop) => current?.[prop], obj);
  }
</script>

<div class="overflow-x-auto">
  <table class="w-full border-collapse">
    <thead>
      <tr class="border-b border-gray-200 bg-gray-50">
        {#each columns as col}
          <th
            class="px-4 py-3 text-left text-sm font-semibold text-gray-900"
            style={col.width ? `width: ${col.width}` : ''}
          >
            {col.label}
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#if loading}
        <tr>
          <td colspan={columns.length} class="px-4 py-8 text-center text-gray-500">
            Loading...
          </td>
        </tr>
      {:else if rows.length === 0}
        <tr>
          <td colspan={columns.length} class="px-4 py-8 text-center text-gray-500">
            No data available
          </td>
        </tr>
      {:else}
        {#each rows as row}
          <tr class="border-b border-gray-100 hover:bg-gray-50">
            {#each columns as col}
              <td class="px-4 py-3 text-sm text-gray-700">
                {col.format ? col.format(getValueAtPath(row, col.key)) : getValueAtPath(row, col.key)}
              </td>
            {/each}
          </tr>
        {/each}
      {/if}
    </tbody>
  </table>
</div>
