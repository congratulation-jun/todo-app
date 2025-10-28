# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a collection of standalone, self-contained Chinese-language web applications. Each tool is a single HTML file with embedded CSS and JavaScript, designed to run directly in a browser without dependencies or build processes.

## Project Organization Rules

### Starting a New Project

1. **Create a dedicated project folder**: When starting any new project, immediately create a folder in the `code/` directory with the project name (use lowercase with hyphens, e.g., `my-new-project`)
2. **Store all project files in the folder**: All files related to that project (HTML, CSS, JS, images, data files, etc.) must be stored in the project folder
3. **Use descriptive folder names**: The folder name should clearly indicate what the project is (e.g., `tetris-game`, `image-tools`, `chinese-naming-tool`)

### Ending a Project Session

**IMPORTANT: At the end of each work session, automatically organize and archive all project data:**

1. **Verify all files are in the correct project folder**
2. **Check for any loose files in the root `code/` directory** that should belong to a project
3. **Move any misplaced files to their appropriate project folders**
4. **Ensure the project structure is clean and organized**

### Project Folder Structure

Each project folder should contain:
- All source files (HTML, CSS, JS)
- Any assets (images, fonts, data files)
- Optional: A project-specific README if the project is complex

Example structure:
```
code/
├── CLAUDE.md                    # This file
├── tetris-game/                 # Tetris project
│   ├── tetris.html
│   └── tetris.js
├── todo-app/                    # Todo App project
│   ├── todo-app.html
│   ├── todo-app.css
│   ├── todo-app.js
│   └── todo-app-standalone.html
└── my-new-project/              # New project
    ├── index.html
    └── assets/
        └── style.css
```

## Architecture

### Application Structure

All applications follow a **standalone single-file architecture**:
- Each application is completely self-contained in one `.html` file
- CSS is embedded in `<style>` tags within the `<head>`
- JavaScript is embedded in `<script>` tags before the closing `</body>`
- No external dependencies, frameworks, or build tools required
- All applications use Chinese (zh-CN) as the primary language

### Standalone vs. Modular Versions

Some applications have two versions:
- **Modular version**: HTML, CSS, and JS in separate files (e.g., `todo-app.html`, `todo-app.css`, `todo-app.js`)
- **Standalone version**: Everything combined in one file with `-standalone` suffix (e.g., `todo-app-standalone.html`)

When modifying applications, prefer editing the standalone version if both exist, as it's easier to distribute and use.

## Applications in This Repository

### 1. Tetris Game (`tetris-game/`)
Classic Tetris implementation with:
- Canvas-based rendering (300x600px game board)
- Standard 7 piece types (I, O, T, S, Z, J, L)
- Scoring system with levels and line clearing
- Keyboard controls (arrow keys + space for hard drop)
- Game state management (playing/paused/game over)
- **Files**: `tetris.html`, `tetris.js`

### 2. Gold Miner Game (`gold-miner-game/`)
Single-file mining game with:
- Canvas-based physics simulation
- Hook swinging mechanics with angle-based shooting
- Multiple collectible types (gold, rocks, diamonds) with different values and weights
- Timer-based gameplay (60 seconds)
- Score target system (500 points to win)
- **Files**: `gold-miner.html` (standalone)

### 3. Chinese Naming Tool (`chinese-naming-tool/`)
Name generation tool featuring:
- Comprehensive name database organized by gender and style
- Four naming styles: classic (经典传统), modern (现代时尚), poetic (诗意文雅), simple (简约大方)
- Five Elements (五行: 金木水火土) support
- Name scoring algorithm
- Single and double character name generation
- Detailed meaning explanations for each suggested name
- **Files**: `chinese-naming-tool.html` (standalone)

### 4. Image Processing Toolbox (`image-tools/`)
Multi-tool image processing application:
- **Image Compression**: Client-side image compression using Canvas API (max 1920px width, 0.7 quality)
- **Background Removal**: Placeholder for third-party API integration (remove.bg)
- **Image Recognition**: Placeholder for AI recognition API integration
- **AI Image Generation**: Placeholder for AI generation API integration
- SPA-style navigation between tools
- Drag-and-drop file upload support
- **Files**: `image-tools.html` (standalone)

### 5. Todo App (`todo-app/`)
Full-featured todo list application:
- LocalStorage persistence
- Filter system (all/active/completed)
- Statistics dashboard (total/active/completed counts)
- Modern responsive UI with animations
- XSS protection via HTML escaping
- Event delegation for performance
- **Files**: `todo-app.html`, `todo-app.css`, `todo-app.js`, `todo-app-standalone.html`

## Development Guidelines

### DRY Principle - Don't Repeat Yourself

**CRITICAL: Before writing any new code, always search the existing codebase first.**

1. **Search before coding**: Use `Grep` or `Glob` tools to find similar functionality
2. **Reuse existing code**: If similar code exists in another application, copy and adapt it
3. **Common reusable patterns in this codebase**:
   - Canvas game rendering loops (see Tetris, Gold Miner)
   - Form validation and input handling (see Chinese Naming Tool, Image Tools)
   - LocalStorage data persistence (see Todo App)
   - Drag-and-drop file upload (see Image Tools)
   - Responsive gradient backgrounds and modern UI styling (see all apps)
   - Filter/tab switching logic (see Todo App, Image Tools)
   - Animation patterns (fade-in, slide-up, etc.)

4. **When to extract patterns**: If you're writing the same code a third time, consider if it can be abstracted
5. **Document new patterns**: If you create a useful new pattern, add it to the "Common Patterns" section below

### Running Applications

Simply open any `.html` file in a modern web browser. No build process or server required.

### Testing Applications

For applications with separate files (e.g., Tetris):
1. Ensure all files are in the same directory
2. Open the HTML file in a browser
3. Check browser console for JavaScript errors

For standalone applications:
1. Open the `-standalone.html` file directly in a browser

### Modifying Applications

When editing:
1. **Search for similar code first** (DRY principle above)
2. Maintain the self-contained architecture
3. Keep all Chinese language UI text
4. Test in browser after changes (refresh the page)
5. For canvas-based games, check rendering at different viewport sizes
6. For apps with localStorage, test data persistence across browser sessions

### Common Patterns

**Canvas Initialization** (Tetris, Gold Miner):
```javascript
const canvas = document.getElementById('canvasId');
const ctx = canvas.getContext('2d');
canvas.width = WIDTH;
canvas.height = HEIGHT;
```

**Game Loop Pattern**:
```javascript
function gameLoop(timestamp) {
    if (!gameRunning) return;
    // Update game state
    // Render
    requestAnimationFrame(gameLoop);
}
```

**LocalStorage Persistence** (Todo App):
```javascript
localStorage.setItem('key', JSON.stringify(data));
const data = JSON.parse(localStorage.getItem('key'));
```

## File Organization

Current project structure:
```
code/
├── CLAUDE.md                    # Repository documentation
├── .git/                        # Git repository
├── tetris-game/                 # Tetris game project
│   ├── tetris.html
│   └── tetris.js
├── gold-miner-game/             # Gold Miner game project
│   └── gold-miner.html
├── chinese-naming-tool/         # Chinese naming tool project
│   └── chinese-naming-tool.html
├── image-tools/                 # Image processing toolbox project
│   └── image-tools.html
└── todo-app/                    # Todo application project
    ├── todo-app.html
    ├── todo-app.css
    ├── todo-app.js
    └── todo-app-standalone.html
```

## Browser Compatibility

All applications target modern browsers (Chrome, Firefox, Safari, Edge) with:
- ES6+ JavaScript features
- Canvas API support
- LocalStorage API (for Todo App)
- Flexbox and CSS Grid layouts
- CSS animations and transitions

## Notes

- No Node.js, npm, or build tools required
- No external CDN dependencies
- All applications work offline once loaded
- Designed for desktop and mobile browsers (responsive design)
