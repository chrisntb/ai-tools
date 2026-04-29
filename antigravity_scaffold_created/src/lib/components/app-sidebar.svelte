<script lang="ts">
  import * as Sidebar from "$lib/components/ui/sidebar/index.js";
  import {
    Activity,
    Server,
    Layers,
    LayoutDashboard,
    Calendar,
    Users,
    Settings
  } from "lucide-svelte";
  import { page } from "$app/state";

  const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Jobs", href: "/jobs", icon: Activity },
    { name: "Nodes", href: "/nodes", icon: Server },
    { name: "Partitions", href: "/partitions", icon: Layers },
    { name: "Reservations", href: "/#", icon: Calendar },
    { name: "Users & Accounts", href: "/#", icon: Users },
  ];
</script>

<Sidebar.Root>
  <Sidebar.Header>
    <div class="flex items-center gap-2 p-2 px-3">
      <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Server size={18} />
      </div>
      <div class="grid flex-1 text-left text-sm leading-tight">
        <span class="truncate font-semibold">SlurmAI Dashboard</span>
        <span class="truncate text-xs text-muted-foreground">Admin Portal</span>
      </div>
    </div>
  </Sidebar.Header>

  <Sidebar.Content>
    <Sidebar.Group>
      <Sidebar.GroupLabel>Cluster Management</Sidebar.GroupLabel>
      <Sidebar.GroupContent>
        <Sidebar.Menu>
          {#each navigation as item}
            <Sidebar.MenuItem>
              <Sidebar.MenuButton isActive={page.url.pathname === item.href}>
                {#snippet child({ props })}
                  <a href={item.href} {...props} class="flex items-center gap-2">
                    <item.icon class="h-4 w-4" />
                    <span>{item.name}</span>
                  </a>
                {/snippet}
              </Sidebar.MenuButton>
            </Sidebar.MenuItem>
          {/each}
        </Sidebar.Menu>
      </Sidebar.GroupContent>
    </Sidebar.Group>
  </Sidebar.Content>

  <Sidebar.Footer>
    <Sidebar.Menu>
      <Sidebar.MenuItem>
        <Sidebar.MenuButton>
          {#snippet child({ props })}
            <button {...props} class="flex items-center w-full gap-2">
              <Settings class="h-4 w-4" />
              <span>Settings</span>
            </button>
          {/snippet}
        </Sidebar.MenuButton>
      </Sidebar.MenuItem>
    </Sidebar.Menu>
  </Sidebar.Footer>
</Sidebar.Root>
