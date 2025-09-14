# Marinescope Design Guidelines

## Design Approach
**Selected Approach**: Reference-Based Design inspired by modern data platforms like Notion and Linear, with scientific visualization elements from research platforms.

**Key Design Principles**:
- Scientific credibility through clean, professional aesthetics
- Data-first hierarchy emphasizing insights over decoration
- Trustworthy blue-based palette reflecting marine environment
- Intuitive navigation for complex multi-dataset exploration

## Core Design Elements

### Color Palette
**Primary Colors**:
- Deep Ocean Blue: 220 85% 25% (primary brand)
- Marine Blue: 210 70% 45% (secondary)
- Light Marine: 200 40% 85% (backgrounds, light mode)

**Supporting Colors**:
- Data Accent: 180 60% 50% (charts, highlights)
- Success/Positive: 140 50% 45% (healthy ecosystems)
- Warning: 25 75% 55% (alerts, anomalies)

**Dark Mode**:
- Background: 220 15% 8%
- Surface: 220 10% 12%
- Text: 200 5% 90%

### Typography
**Font Stack**: Inter (primary), JetBrains Mono (code/data)
- Headers: 600 weight, 1.2 line height
- Body: 400 weight, 1.6 line height
- Data displays: Mono, 14px, tight spacing

### Layout System
**Spacing Units**: Tailwind 2, 4, 6, 8, 12, 16
- Component padding: p-6
- Section margins: mb-8, mt-12
- Grid gaps: gap-4, gap-6
- Container max-width: max-w-7xl

## Component Library

### Navigation
- Fixed header with marine blue background
- Logo + main navigation (Data, Analytics, Insights, Export)
- Search bar prominently placed
- User account/settings in top-right

### Data Displays
- Card-based layout for datasets (oceanographic, fisheries, biodiversity)
- Table components with sorting/filtering
- Chart containers with consistent padding and borders
- Interactive map components with marine-themed markers

### Forms & Controls
- Clean input fields with subtle marine blue borders
- Dropdown selectors for data sources and time ranges
- Toggle switches for different visualization modes
- Primary CTAs in deep ocean blue, secondary in outlined style

### Dashboards
- Grid-based layout for multiple data visualizations
- Collapsible sidebar for filters and controls
- Full-width header for key metrics
- Responsive breakpoints for mobile/tablet viewing

## Images
**Hero Section**: Large oceanographic satellite image or underwater scene (full viewport height) with data overlay graphics and translucent cards showing key platform capabilities. Use blurred background buttons with white text.

**Data Visualization Placeholders**: Screenshots of marine charts, heatmaps, and biodiversity maps throughout the interface.

**Icon Set**: Heroicons for UI elements, with custom marine-themed icons for different data types (waves for oceanographic, fish for fisheries, DNA helix for biodiversity).

## Key UX Patterns
- Progressive disclosure: Start with overview, drill down to specifics
- Context-aware filtering: Show relevant controls based on selected data
- Real-time updates: Live data feeds with subtle animation indicators
- Export-friendly: Clear download/share options for research use

This design balances scientific credibility with modern web usability, ensuring researchers and analysts can efficiently explore complex marine datasets.