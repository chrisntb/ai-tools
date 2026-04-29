# Slurm OpenAPI Web App

A modern Svelte web application that renders the Slurm OpenAPI specification with interactive mock data.

## Features

✨ **Interactive Resource Explorer**
- Browse compute nodes, jobs, partitions, accounts, and users
- Real-time status updates with mock data
- Responsive design optimized for desktop and tablet

🎨 **Modern UI**
- Built with Svelte 5 and SvelteKit
- Styled with Tailwind CSS
- shadcn-svelte UI components
- Lucide icons library

📊 **Comprehensive Dashboard**
- Node resource utilization
- Job queue management
- Partition configuration overview
- User and account management

## Project Structure

```
src/
├── routes/
│   ├── +page.svelte              # Home dashboard
│   ├── nodes/+page.svelte        # Nodes resource page
│   ├── jobs/+page.svelte         # Jobs resource page
│   ├── partitions/+page.svelte   # Partitions resource page
│   ├── accounts/+page.svelte     # Accounts resource page
│   ├── users/+page.svelte        # Users resource page
│   └── +layout.svelte            # Root layout
│
├── lib/
│   ├── components/
│   │   ├── ResourceCard.svelte   # Resource summary card
│   │   ├── ResourceTable.svelte  # Dynamic data table
│   │   ├── DetailCard.svelte     # Detail view component
│   │   ├── StateBadge.svelte     # Status badge with theme
│   │   └── ui/                   # shadcn-svelte components
│   │
│   └── mock-data/
│       ├── nodes.ts              # Mock node data
│       ├── jobs.ts               # Mock job data
│       ├── partitions.ts         # Mock partition data
│       ├── accounts.ts           # Mock account data
│       ├── reservations.ts       # Mock reservation data
│       └── users.ts              # Mock user data
│
└── [config files and static assets]
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Basic knowledge of Svelte/TypeScript

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The app runs on `http://localhost:5173` by default when using `npm run dev`.

#### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build optimized production bundle
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint and prettier checks
- `npm run format` - Auto-format code with prettier
- `npm run check` - Type check and validate components
- `npm run test:unit` - Run unit tests with vitest
- `npm run test` - Run tests once and exit

## API Integration

The application currently uses mock data. To integrate with real Slurm API:

1. Update the mock data files in `src/lib/mock-data/` to fetch from actual API endpoints
2. Modify component props to accept real API responses
3. Add error handling and loading states
4. Implement query parameters for filtering and pagination

### Mock Data Files

Each resource type has a corresponding mock data file:

- **Nodes** (`nodes.ts`) - Compute cluster node information
- **Jobs** (`jobs.ts`) - Job queue and execution tracking
- **Partitions** (`partitions.ts`) - Scheduler queue configurations
- **Accounts** (`accounts.ts`) - User accounting information
- **Users** (`users.ts`) - System user details

## Styling

The project uses:
- **Tailwind CSS** for utility-first styling
- **shadcn-svelte** for pre-built UI components
- **Lucide** for consistent iconography

### Colors and Layout
- Primary color: Blue (#2563EB)
- Responsive grid layout
- Mobile-first design approach

## Components

### Core Components

#### ResourceCard
Displays a summary card for a resource type.
```svelte
<ResourceCard
  title="Nodes"
  description="Compute cluster nodes"
  count={10}
/>
```

#### ResourceTable
Dynamic table for displaying tabular data.
```svelte
<ResourceTable
  {columns}
  rows={mockNodes}
/>
```

#### StateBadge
Status badge with semantic color coding.
```svelte
<StateBadge state="RUNNING" />
```

#### DetailCard
Show detailed information about a resource.
```svelte
<DetailCard
  title="Node Details"
  fields={[...]}
/>
```

## Testing

Unit tests are configured with Vitest and Playwright. Add your tests in `src` with `.spec.ts` extension.

```bash
npm run test:unit -- --watch
```

## Performance

The app is optimized for production:
- Tree-shaking removes unused code
- Code splitting for lazy loading
- Minified assets for fast downloads
- Images optimized with next-gen formats

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Modern mobile browsers (iOS Safari 14+, Android Chrome 90+)

## Contributing

1. Follow existing code style and conventions
2. Use TypeScript for all new code
3. Write tests for new features
4. Keep components small and focused
5. Use meaningful commit messages

## License

MIT - Feel free to use this project for any purpose.

## References

- [Svelte Documentation](https://svelte.dev)
- [SvelteKit Guide](https://kit.svelte.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn-svelte](https://shadcn-svelte.com)
- [Lucide Icons](https://lucide.dev)
- [Slurm Documentation](https://slurm.schedmd.com)
- [OpenAPI Specification](https://swagger.io/specification/)
