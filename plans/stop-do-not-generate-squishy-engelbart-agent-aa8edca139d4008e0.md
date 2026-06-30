# Plan: Ticgetz Gold Figma Design File

## Objective
Create a complete Figma design file named "Ticgetz Gold Redesign v1" using the available Figma MCP tools.

## Available Tools
- `mcp__plugin_make_figma-make-mcp__create_new_file` — create a new Figma file
- `mcp__plugin_make_figma-make-mcp__create_make_theme` — generate a theme/design system document
- The `use_figma` and `generate_figma_design` tools are referenced in the plugin description but may be invoked differently

## Execution Plan

### Step 1: Generate the design theme
Use `create_make_theme` to establish the design language:
- Premium dark mode
- Gold accent (#C9A84C)
- Apple Wallet / Wealthfront inspiration
- Inter typography

### Step 2: Create the Figma file
Use `create_new_file` (or `generate_figma_design`) to create the "Ticgetz Gold Redesign v1" file with all 7 pages:

1. **Page 1 — Cover** (1440×960): Title, subtitle, date
2. **Page 2 — Information Architecture**: App hierarchy diagram
3. **Page 3 — User Flow**: Swimlane flow diagram
4. **Page 4 — Wireframes**: 6 mobile wireframes (390×844, grayscale)
5. **Page 5 — Design System**: Color swatches, typography, components
6. **Page 6 — High-Fidelity Screens**: 6 polished screens
7. **Page 7 — Prototype**: Connection documentation + wired interactions

### Step 3: Return the Figma file URL

## Design Decisions
- Dark backgrounds: #0A0A0B (base), #141416 (card), #1C1C1F (elevated)
- Gold: #C9A84C (primary), #E8C97A (light)
- Text: #F5F5F0 (primary), #9999A0 (secondary)
- Status: #34C759 (positive), #FF3B30 (negative)
- Typography: Inter, scales at 32/24/18/14/12
- Border: #2A2A30 subtle card borders
- 6 key screens: Main Dashboard, Gold Dashboard, Buy Gold, Sell Gold, Buy Success, Sell Success
