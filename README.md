# Map Pin Board

A modern, interactive map-based pinboard application with advanced features including drag-to-resize bottom sheets, hover interactions, and seamless map navigation. Built with React, TypeScript, and Leaflet for the Wobitech Developer Assessment.

![Map Pin Board]

## Features

### Core Features
- **Interactive Map**: Click anywhere on the map to drop a pin with automatic coordinates capture
- **Pin List**: Dynamic list view showing all pins with coordinates and reverse-geocoded addresses
- **Delete Functionality**: Remove pins from both the list and map
- **Reverse Geocoding**: Automatic address lookup using OpenStreetMap Nominatim API
- **Modern UI Design**: Clean, professional interface with floating sidebar styled using TailwindCSS

### Advanced Features
- **Draggable Pins**: Drag and drop pins to reposition them on the map with live updates
- **localStorage Persistence**: Pins are automatically saved and restored on page reload
- **Hover Interactions**:
  - Hover over pins on the map to see tooltips with coordinates
  - Hover over items in the pin list to highlight corresponding pins on the map
  - Custom tooltip with absolute positioning for pixel-perfect placement
- **Map Navigation**: Click on any pin in the list to smoothly fly to its location on the map
- **Pin Selection & Highlighting**:
  - Click pins to select and highlight them (blue color)
  - Hovering over pins shows gray highlight state
  - Selection is cleared on hover for better UX
- **Animated Transitions**: Smooth animations for pin drops, list changes, map movements, and interactions

### Responsive Design
- **Desktop**: Floating sidebar on the left with info overlay
- **Mobile Portrait**:
  - Bottom sheet design with drag-to-resize functionality
  - Drag handle for intuitive height adjustment (30%, 50%, 80% snap points)
  - Header bar with app branding
  - Full-width interface optimized for touch
- **Mobile Landscape**:
  - Compact sidebar on the left (same as desktop)
  - Optimized for landscape viewing
- **Tablet**: Adaptive layout with medium-width sidebar (340px)

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS 4** - Utility-first CSS framework for styling
- **React-Leaflet** - Map component library
- **Leaflet** - Interactive maps
- **OpenStreetMap Nominatim API** - Reverse geocoding
- **Lucide React** - Icon library

## Installation

### Prerequisites
- Node.js 18+ and npm

### Setup

1. **Clone or download the repository**
   ```bash
   cd map-pin-board
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## Usage

### Adding Pins
- **Click** anywhere on the map to drop a new pin
- The pin will appear immediately with a bounce animation
- Address is fetched automatically via reverse geocoding
- New pins appear at the top of the pin list

### Interacting with Pins
- **Hover** over pins on the map to see tooltips with coordinates
- **Hover** over items in the pin list to highlight the corresponding pin on the map
- **Click** on any pin in the list to fly to its location on the map with smooth animation
- **Drag** pins on the map to reposition them (address updates automatically)
- **Delete** pins by clicking the circular red trash icon in the list

### Pin States
- **Default**: Dark gray pin icon
- **Hovered**: Medium gray pin icon with drop shadow
- **Selected**: Blue pin icon with glow effect and bounce animation

### Mobile Usage

#### Portrait Mode
- **Bottom Sheet**: Pin list appears as a draggable bottom sheet
- **Drag Handle**: Gray bar at the top - drag up or down to resize
- **Snap Points**:
  - 30% - Small peek view
  - 50% - Medium view (default)
  - 80% - Full view
- **Header**: "Map Pinboard" header bar at the top
- **Touch**: Tap anywhere on the map to add pins
- **Navigate**: Tap pins in the list to view them on the map

#### Landscape Mode
- **Sidebar**: Compact floating sidebar on the left (same as desktop)
- **Full Map**: Maximum map viewing area
- **Info Overlay**: Helper text in bottom-right corner

### Data Persistence
- All pins are automatically saved to localStorage
- Pins persist across browser sessions
- No manual save required

## Project Structure

```
map-pin-board/
├── public/
│   ├── MapPin.svg          # Custom pin icon
│   └── BG-Image.jpg        # Background image asset
├── src/
│   ├── components/
│   │   ├── MapView.tsx     # Map component with Leaflet
│   │   └── PinList.tsx     # Pin list sidebar component
│   ├── hooks/
│   │   └── usePins.ts      # Custom hook for pin management
│   ├── types/
│   │   └── index.ts        # TypeScript type definitions
│   ├── utils/
│   │   └── geocoding.ts    # Reverse geocoding utilities
│   ├── App.tsx             # Main application component
│   ├── App.css             # App styles
│   ├── index.css           # Global styles with Tailwind
│   └── main.tsx            # Application entry point
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## Deployment

### Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Netlify
1. Install Netlify CLI: `npm i -g netlify-cli`
2. Run: `netlify deploy --prod`
3. Point to the `dist/` directory

Or use the Vercel/Netlify web interface to deploy directly from your Git repository.

## Key Technical Implementations

### Custom Tooltip System
- Absolute positioning calculated from map coordinates
- Uses Leaflet's `latLngToContainerPoint` for pixel-perfect placement
- Updates dynamically on map zoom and pan
- Custom styling with fade-in animations

### Drag-to-Resize Bottom Sheet
- Touch event handling for smooth dragging
- Real-time height updates during drag
- Smart snap points (30%, 50%, 80%)
- Smooth transitions with CSS easing
- Touch action prevention for better mobile UX

### State Management
- Centralized pin state with custom hooks (`usePins`)
- Separate states for hover, selection, and drag interactions
- localStorage persistence with automatic sync
- Window resize listeners for responsive calculations

### Map Interactions
- Custom `MapCenterController` component for flyTo animations
- Bidirectional sync between list and map
- Event handlers for click, drag, hover, and touch
- Proper cleanup of event listeners

## Code Quality & Best Practices

- **TypeScript**: Full type safety throughout the application with strict mode
- **Component Modularity**: Separated concerns with reusable, single-responsibility components
- **Custom Hooks**: Encapsulated state management logic in reusable hooks
- **Error Handling**: Graceful fallbacks for API failures and network issues
- **Performance**:
  - Efficient rendering with React best practices
  - Debounced resize handlers
  - Conditional rendering based on device orientation
- **Accessibility**: ARIA labels, semantic HTML, and keyboard navigation support
- **Responsive Design**: Mobile-first approach with TailwindCSS utility classes and dynamic styling
- **Clean Code**: Consistent formatting, meaningful variable names, and commented logic
- **TailwindCSS**: Utility-first CSS approach for rapid UI development with custom configurations

## API Usage

This application uses the OpenStreetMap Nominatim API for reverse geocoding:
- **Endpoint**: `https://nominatim.openstreetmap.org/reverse`
- **Rate Limit**: Please use responsibly (max 1 request/second recommended)
- **No API key required**

## Browser Support

### Desktop
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Mobile
- iOS Safari (iOS 14+) 
- Chrome Mobile (Android 8+) 
- Samsung Internet 

### Notes
- Touch events are optimized for mobile devices
- Drag-to-resize requires touch-enabled devices
- CSS animations work best on modern browsers

## Development Notes

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Implemented Enhancements 
- Hover interactions on both map and list
- Map navigation on pin list click
- Custom tooltip with absolute positioning
- Drag-to-resize bottom sheet for mobile
- Responsive design for all screen sizes
- Pin state management (default, hover, selected)
- Smooth map animations (flyTo)

