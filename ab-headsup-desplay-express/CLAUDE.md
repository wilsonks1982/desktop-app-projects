# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Structure

This is an Andar Bahar card game heads-up display application with a frontend-only architecture:

- **frontend/**: Main application using Mithril.js framework
- **database/data/**: Contains game data (roads.json)
- **backend/**: Currently empty directory

## Common Commands

### Development
```bash
cd frontend
npm start          # Build and watch with esbuild
```

### Build System
- Uses esbuild for bundling
- Entry point: `frontend/index.js`
- Output: `frontend/bin/index.js`

## Architecture Overview

### Frontend Stack
- **Framework**: Mithril.js for reactive UI
- **Styling**: Emotion CSS-in-JS library
- **Animation**: Anime.js for UI animations
- **State Management**: Centralized state object in index.js
- **Utilities**: Ramda for functional programming, immutability-helper for state updates

### Game Logic
The application tracks Andar Bahar game results and displays various "roads" (betting pattern visualizations):

- **Bead Road**: Linear sequence of results
- **Big Road**: Primary pattern visualization
- **Derived Roads**: Big Eye, Small, and Cockroach roads calculated from Big Road patterns

### Key Components
- **SvgRoadComponent**: Main visualization component for displaying game roads
- **Road plotting functions**: Located in `frontend/components/roads/`
- **SVG shape components**: Circle, Ring, Slash, Dot for different road types

### State Management
Centralized state in `frontend/index.js` includes:
- Road data structures with items, dimensions, and column matrices
- Game counters and trend percentages
- Betting limits and table configuration

### User Interface
- Keyboard-driven controls (1/2 keys + Enter for results, Backspace/Delete for undo)
- Responsive scaling system that adapts to window size
- Fixed 1920x1080 design scaled to fit viewport
- CSS-in-JS styling with dynamic class generation

### Data Flow
1. Keyboard input triggers result recording
2. `regenerateRoads()` updates all road visualizations
3. State changes trigger Mithril redraws
4. SVG components render updated patterns

## File Organization

- `frontend/index.js`: Main application entry point and state management
- `frontend/components/SvgRoadComponents.js`: Primary visualization component
- `frontend/components/roads/`: Road calculation algorithms
- `frontend/components/`: UI components and utilities
- `frontend/assets/Images/`: Game graphics and backgrounds