# Quick Start Guide - Slurm OpenAPI Web App

## 🚀 What's Been Built

Your Slurm OpenAPI web application is complete and ready to use! Here's what's included:

### Pages & Features

| Page | Path | Description |
|------|------|-------------|
| **Dashboard** | `/` | Home page with resource overview and quick links |
| **Nodes** | `/nodes` | View compute node status and specifications |
| **Jobs** | `/jobs` | Monitor job queue and execution status |
| **Partitions** | `/partitions` | Explore scheduler partitions and configurations |
| **Accounts** | `/accounts` | Account and organization management information |
| **Users** | `/users` | System user information and permissions |

### Key Data Types

The app includes realistic mock data for:
- **4 Compute Nodes** with varying states (ALLOCATED, IDLE, DOWN)
- **3 Active Jobs** with scheduling information
- **3 Scheduler Partitions** with resource configurations
- **3 Management Accounts** with organizational details
- **4 System Users** with different permission levels

## 📋 Running the App

### Development Mode
```bash
npm run dev
```
Opens on `http://localhost:5173` with hot reload enabled.

### Production Build
```bash
npm run build
npm run preview
```

### Code Quality
```bash
npm run lint        # Check code style
npm run format      # Auto-format code
npm run check       # Type checking
npm run test:unit   # Run tests
```

## 🎯 Next Steps

### 1. **Connect to Real Slurm API**
Update the mock data files to call your Slurm REST API:
```typescript
// src/lib/mock-data/nodes.ts
export async function fetchNodes() {
  const response = await fetch('/slurm/v0.0.39/nodes');
  return response.json();
}
```

### 2. **Add More Details Pages**
Create individual resource detail pages by adding:
```
src/routes/nodes/[name]/+page.svelte
src/routes/jobs/[id]/+page.svelte
```

### 3. **Implement Filtering & Search**
Add query parameters for filtering resources:
```svelte
<input bind:value={searchTerm} placeholder="Filter nodes...">
```

### 4. **Add Charts & Visualizations**
Integrate a charting library (e.g., Chart.js, D3.js) for:
- CPU/Memory usage trends
- Job queue depth over time
- Node utilization patterns

### 5. **Real-time Updates**
Use WebSockets for live status updates:
```typescript
const ws = new WebSocket('ws://localhost:8080/slurm/stream');
ws.onmessage = (event) => {
  nodes = JSON.parse(event.data);
};
```

## 📁 Project Files Overview

### Components (`src/lib/components/`)
- **ResourceCard.svelte** - Summary cards for resources
- **ResourceTable.svelte** - Reusable data table component
- **DetailCard.svelte** - Detailed information display
- **StateBadge.svelte** - Status indicators with color coding

### Mock Data (`src/lib/mock-data/`)
- **nodes.ts** - Compute node information
- **jobs.ts** - Job scheduling data
- **partitions.ts** - Partition configurations
- **accounts.ts** - Account details
- **users.ts** - User information
- **reservations.ts** - Resource reservations

### Routes (`src/routes/`)
Each main resource has a dedicated page for browsing and summary statistics.

## 🎨 Customization

### Change Colors
Edit `src/routes/layout.css` to customize the color scheme.

### Add Navigation Bar
Edit `src/routes/+layout.svelte` to add a persistent navigation component.

### Update Branding
Replace text in `src/routes/+page.svelte` with your organization's branding.

## 🔧 Troubleshooting

### Port 5173 Already in Use
```bash
npm run dev -- --port 3000
```

### Module Not Found Errors
```bash
npm install
npm run prepare
```

### Build Failures
```bash
npm run check  # Identify type errors
npm run lint   # Check code style
```

## 📚 Documentation

- [DEVELOPMENT.md](./DEVELOPMENT.md) - Full development guide
- [CLAUDE.md](./CLAUDE.md) - Project context and requirements
- [SvelteKit Docs](https://kit.svelte.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn-svelte](https://shadcn-svelte.com)

## 💡 Tips

1. **Component Reusability**: Use `ResourceTable` and `ResourceCard` for all listing pages
2. **Type Safety**: Leverage TypeScript interfaces for data consistency
3. **Performance**: The app uses SvelteKit's route-based code splitting automatically
4. **Accessibility**: shadcn-svelte components are WCAG compliant
5. **Testing**: Add `.spec.ts` files alongside components

## 🎓 Learning Resources

As you extend this project, explore:
- Svelte 5 with Runes: Reactive programming made simple
- SvelteKit routing: File-based routing like Next.js
- Tailwind CSS: Utility-first styling
- TypeScript: Type-safe JavaScript for large projects

---

**Ready to go!** Your Slurm API Explorer is now running. Visit `http://localhost:5173` to see it in action! 🎉
