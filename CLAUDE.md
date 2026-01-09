# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Vintage Vinyl Player - A React-based online music player with a realistic vintage turntable visual interface. Users can drag and drop local audio files to play them with animated turntable visuals.

## Quick Start

```bash
npm install      # Install dependencies (first time only)
npm run dev      # Start development server at http://localhost:5173
```

## Commands

```bash
npm run dev      # Start development server (Vite) - hot reload enabled
npm run build    # Production build to /dist
npm run preview  # Preview production build locally
```

## Architecture

### State Management

The app uses React Context (`PlayerContext`) to manage global state, combining two custom hooks:
- `useAudioPlayer` - Controls HTML5 Audio: play/pause, seek, volume, track loading
- `usePlaylist` - Manages track list, shuffle, repeat modes, navigation

All components access player state via `usePlayer()` hook.

### Key Components

- **Turntable/** - Visual turntable with `VinylRecord` (spinning disc) and `ToneArm` (animated needle)
- **Controls/** - Playback controls: ProgressBar (seekable), VolumeSlider, play/pause/skip buttons
- **DropZone/** - Drag-and-drop file upload using `useDragAndDrop` hook
- **Playlist/** - Track list display with active track indicator

### CSS Approach

- CSS Modules for component-scoped styles (`*.module.css`)
- Global CSS variables in `index.css` for vintage theme colors
- Key animations: vinyl spin (33⅓ RPM = 1.8s rotation), tonearm transition on play/pause

### Audio Flow

1. Files dropped → converted to Object URLs via `URL.createObjectURL()`
2. Track selected → `loadTrack()` sets audio source
3. Play triggered → Audio element plays, `isPlaying` state updates
4. Components react to `isPlaying` for animations (vinyl spin, arm position)
