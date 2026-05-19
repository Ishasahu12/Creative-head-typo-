# Bauhaus Kinetic Typography Hero

A bold retro Bauhaus-inspired interactive hero section with kinetic typography.

## Features

- **Kinetic Typography**: Each letter responds independently to hover interactions
- **Bauhaus Aesthetic**: Flat colors, geometric composition, experimental typography
- **Smooth Animations**: Spring physics powered by Framer Motion
- **Interactive Experience**: Letters diverge and converge with organic movement
- **Responsive Design**: Scales beautifully across desktop and tablet

## Tech Stack

- React 18
- Framer Motion (animations)
- Tailwind CSS (styling)
- Vite (build tool)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open your browser and navigate to the local development server (typically http://localhost:5173)

## Build

```bash
npm run build
```

## Design Details

### Colors
- Crimson Red: #D72638
- Royal Blue: #1B4DDA
- Mustard Yellow: #F4C542
- Deep Black: #121212
- Retro Orange: #F97316
- Dusty Teal: #2A9D8F
- Olive Green: #7A8B52
- Brick Brown: #8C3B2A

### Typography
- Font: Anton (ultra-condensed display font)
- Fallback: Bebas Neue
- Style: Tall, stretched, artistic, slightly irregular

### Interactions
- Hover over individual letters to see them diverge
- Nearby letters react with subtle shifts and rotations
- Smooth spring physics for organic movement
- Letters converge back to original position on hover out
- Subtle parallax effect follows cursor movement

## Performance

- Uses CSS transforms only (no layout shifts)
- Optimized animation performance
- Smooth 60fps interactions
- Minimal re-renders

## License

MIT
