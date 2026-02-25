# Casino Operator Console

## Project Overview

This is an Electron-based desktop application for EGM (Electronic Gaming Machine) banking operations. The app serves as a unified interface for multiple user roles (Attendant, Manager, Admin) within a casino/gaming environment, providing functionality for customer account management, transaction processing, and operational reporting.

## Development Commands

### Building the Application

```bash
# Build both main and renderer processes
npm run build

# Build main process only
npm run build:main

# Build renderer process only
npm run build:renderer

# Watch mode for development
npm run build:watch
npm run build:main:watch
npm run build:renderer:watch
```

### Running the Application

```bash
# Start the built application
npm start

# Start with file watching (for development)
npm start:watch
```

### Development Setup

```bash
# Initial setup after cloning
npm install

# Install NFC dependencies in release directory
cd release/app && npm install && cd ../../

# Rebuild native modules (especially nfc-pcsc)
npm run rebuild
```

### Packaging

```bash
# Package for current platform
npm run package

# Platform-specific packaging
npm run package:windows
npm run package:linux
```

### Utility Commands

```bash
# Clean build artifacts
npm run clean
npm run clean:main
npm run clean:renderer
```

## Architecture Overview

### Main Process (`src/main/`)

- **main.js**: Entry point, window management, NFC reader integration
- **ipc/**: Inter-process communication handlers
- **store/**: Redux store for main process state (separate from renderer)
- **menu.js**: Application menu configuration
- **preload.js**: Preload scripts for renderer security context

### Renderer Process (`src/renderer/`)

- **React + Redux**: Frontend built with React 18, Redux Toolkit, and Chakra UI
- **Role-based routing**: Different interfaces for Attendant/Manager/Admin roles
- **Store structure**: Separate Redux store with slices for different domains
- **Epic middleware**: RxJS-based side effects management with redux-observable

### Key State Management

- **Main process store**: Handles hardware interactions (NFC, card operations)
- **Renderer store**: Manages UI state, user sessions, and business logic
- **IPC communication**: Bidirectional state synchronization between processes

### NFC Integration

- Uses `nfc-pcsc` library for MIFARE card reading
- Card insertion/removal triggers IPC events to renderer
- Supports multiple card types (MIFARE Classic, EV1 1K)

## Code Organization

### Component Structure

- **Pages**: Role-specific screens (AttendantScreen, ManagerScreen, AdminScreen)
- **Common components**: Shared UI components in `pages/Common/`
- **Reusable components**: Generic components in `components/`

### Key Patterns

- **Role-based rendering**: ContentScreen switches views based on user role
- **Redux slices**: Domain-specific state management (user, card, config, etc.)
- **Epic middleware**: Async operations and side effects
- **IPC handlers**: Main process exposes hardware functionality to renderer

### Asset Management

- **Game assets**: Reel symbols and backgrounds in `assets/reels/`
- **Static assets**: Fonts, images, sounds in `assets/`
- **Theme**: Centralized Chakra UI theme configuration

## Important Development Notes

### Security Context

- Renderer process runs with `contextIsolation: false` and `nodeIntegration: true`
- Preload script provides secure API bridge

### Window Management

- Fixed aspect ratio with custom resize behavior
- Supports multi-display setups with external display detection
- Custom maximize/unmaximize logic maintains proportions

### Build System

- TypeScript configuration with strict checking
- Webpack-based build system with separate configs for main/renderer
- Output directory: `release/app/dist/`

### Hardware Dependencies

- NFC reader support is critical for card operations
- Requires `nfc-pcsc` native module rebuild after installation
- Linux compatibility considerations for lsb_release detection
