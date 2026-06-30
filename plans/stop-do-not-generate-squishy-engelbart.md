# Ticgetz Gold — Figma Design Deliverables Plan

## Context

Ticgetz is a ticket-booking app that also hosts a gold investment product ("Ticgetz Gold") powered by Augmont. The current Gold UI is functional but feels like a utility app — flat, inconsistent with premium fintech expectations, and light on trust signals. The brief calls for a visual redesign only (no changes to business logic or navigation paths) toward a premium dark-mode wealth-management aesthetic — think Apple Wallet × Amex × Wealthfront.

The deliverable is **entirely within Figma**: wireframes, user-flow diagrams, information architecture, high-fidelity screens, and prototype connections. No source code.

---

## Screens Observed (Current State)

From the five screenshots provided:

| # | Screen | Key Content |
|---|--------|-------------|
| 1 | Main Dashboard | Ticket app home; Gold banner/tab entry point |
| 2 | Gold Dashboard (top) | KYC banner, portfolio card, live market rates, buy/sell CTAs |
| 3 | Gold Dashboard (bottom) | Products, redeem options (Sell/Delivery/Jewellery), transactions |
| 4 | Buy Gold (top) | Metal selector, Buy By toggle, quantity input, quick-select chips, order summary |
| 5 | Buy Gold (bottom) | Order summary cont'd, trust chips, current holdings, live rates panel |

---

## Information Architecture

```
Ticgetz App
└── Main Dashboard (tab bar: Home / Gold / Profile)
    └── GOLD TAB
        └── Gold Dashboard
            ├── Portfolio Hero Card
            │   ├── Total Value (₹)
            │   ├── Gold Holdings (gm)
            │   ├── Silver Holdings (gm)
            │   ├── Today's Change (%)
            │   ├── Lifetime Returns (%)
            │   └── Last Updated
            ├── Live Market Rates
            │   ├── Gold Buy / Sell price
            │   ├── Silver Buy / Sell price
            │   ├── Live status pill
            │   └── Last updated timestamp
            ├── Quick Actions (4 cards)
            │   ├── Buy Gold  →  Buy Gold screen
            │   ├── Sell Gold  →  Sell Gold screen
            │   ├── Physical Delivery  →  (out of scope)
            │   └── Transactions  →  (out of scope)
            ├── Gold & Silver Products (horizontal scroll)
            │   └── Augmont product cards (5g, 2g, 20g coins…)
            ├── Redeem Options
            │   ├── Sell for Cash
            │   ├── Physical Delivery
            │   └── Jewellery Exchange (Soon)
            └── Transactions (tab: Buy | Sell)
                └── Transaction history list

Buy Gold Screen
    ├── Metal Selector (Gold / Silver pill)
    ├── Live Rate header
    ├── Buy By toggle (Amount ₹ | Quantity gm)
    ├── Input field
    ├── Quick-select chips (0.1 / 0.5 / 1 / 5 / 10 gm)
    ├── Order Summary card
    │   ├── You will get (gm)
    │   ├── Rate
    │   ├── Amount
    │   ├── GST (3%)
    │   └── Total
    ├── Trust indicator strip (BIS-certified · Insured vault · Sell anytime)
    ├── Current Holdings panel
    └── CTA: "Proceed to Pay"

Sell Gold Screen
    ├── Available Holdings display
    ├── Sell Quantity input
    ├── Current Rate
    ├── Receivable Amount
    ├── Settlement info (T+2 / bank account)
    ├── Transaction Summary card
    └── CTA: "Proceed to Sell"

Buy Success Screen
    ├── Success animation / checkmark
    ├── Gold added: X gm
    ├── Updated total holdings
    ├── Transaction ID + date
    └── CTA: "Back to Portfolio"

Sell Success Screen
    ├── Success animation / checkmark
    ├── Amount credited: ₹X
    ├── Updated total holdings
    ├── Settlement timeline
    └── CTA: "Back to Portfolio"
```

---

## User Flow Diagram (Prototype Connections)

```
[Main Dashboard]
      │  tap "Gold" tab
      ▼
[Gold Dashboard]
   ├──── tap "Buy Gold" ──────► [Buy Gold]
   │                                │
   │                           fill amount
   │                                │
   │                           tap "Proceed to Pay"
   │                                │
   │                                ▼
   │                         [Buy Success Screen]
   │                                │
   │                           tap "Back to Portfolio"
   │                                │
   │◄───────────────────────────────┘
   │
   └──── tap "Sell Gold" ─────► [Sell Gold]
                                     │
                                fill quantity
                                     │
                                tap "Proceed to Sell"
                                     │
                                     ▼
                             [Sell Success Screen]
                                     │
                                tap "Back to Portfolio"
                                     │
         [Gold Dashboard] ◄──────────┘
```

---

## Design System Structure (to define inside Figma)

### Color Tokens
| Token | Value | Usage |
|-------|-------|-------|
| `surface/base` | `#0A0A0B` | App background |
| `surface/card` | `#141416` | Card backgrounds |
| `surface/elevated` | `#1C1C1F` | Elevated panels |
| `surface/overlay` | `#242428` | Input fields, chips |
| `gold/primary` | `#C9A84C` | Primary gold accent |
| `gold/light` | `#E8C97A` | Highlights, active states |
| `gold/muted` | `#8A6D2F` | Subdued gold |
| `text/primary` | `#F5F5F0` | Headings, values |
| `text/secondary` | `#9999A0` | Labels, secondary info |
| `text/tertiary` | `#555560` | Disabled, placeholders |
| `positive` | `#34C759` | Gains, success states |
| `negative` | `#FF3B30` | Losses, sell accents |
| `border/subtle` | `#2A2A30` | Card borders |

### Typography Scale
| Role | Size | Weight | Usage |
|------|------|--------|-------|
| Display | 32/36 | 600 | Portfolio value |
| Heading 1 | 24/28 | 600 | Section titles |
| Heading 2 | 18/24 | 600 | Card headings |
| Body | 14/20 | 400 | General content |
| Caption | 12/16 | 400 | Labels, timestamps |
| Micro | 10/14 | 500 | Chips, badges |

Font: **Inter** (primary) + **SF Pro** fallback

### Component Inventory
| Component | Variants | Notes |
|-----------|----------|-------|
| Portfolio Hero Card | default / expanded | Full-width, dark card with gold gradient strip |
| Market Rate Card | gold / silver | Two-column price display with live pill |
| Quick Action Card | buy / sell / delivery / history | Square icon card, premium feel |
| Product Card | coin / bar | Horizontal scroll, image + metadata |
| Redeem Option Card | active / coming-soon | Icon + label + arrow |
| Trust Signal Strip | 3 items | Horizontal scrollable pills |
| Metal Selector Pill | gold-active / silver-active | Segmented control |
| Input Field | empty / filled / error | Dark, large touch target |
| Quick Chip | default / selected | Amount preset button |
| Order Summary Card | empty / filled | Line-item breakdown |
| Transaction Row | buy / sell | Date + amount + status |
| CTA Button | primary / disabled | Full-width, gold fill |
| Success State | buy / sell | Icon + headline + summary |
| Live Status Pill | live / paused | Pulsing dot indicator |
| Trust Badge | text only | Augmont / BIS / Insured labels |

---

## Figma File Structure

```
Ticgetz Gold Redesign
├── 📋 Cover Page
│   └── File title, version, date
│
├── 🗺️ 01 — Information Architecture
│   └── Hierarchical diagram (components as boxes)
│
├── 🔄 02 — User Flow
│   └── Swimlane flow diagram with all 6 screens + decision nodes
│
├── 📐 03 — Wireframes (Low Fidelity)
│   ├── WF-01: Main Dashboard
│   ├── WF-02: Gold Dashboard
│   ├── WF-03: Buy Gold
│   ├── WF-04: Sell Gold
│   ├── WF-05: Buy Success
│   └── WF-06: Sell Success
│
├── 🎨 04 — Design System
│   ├── Color Tokens
│   ├── Typography Scale
│   ├── Spacing Scale
│   ├── Elevation / Shadow Tokens
│   └── Component Library (all components listed above)
│
├── 📱 05 — High Fidelity Screens
│   ├── HF-01: Main Dashboard
│   ├── HF-02: Gold Dashboard (full scroll)
│   ├── HF-03: Buy Gold (full scroll)
│   ├── HF-04: Sell Gold (full scroll)
│   ├── HF-05: Buy Success
│   └── HF-06: Sell Success
│
└── 🔗 06 — Prototype (Clickable)
    └── Interactive flow with all 6 connections wired
```

---

## Prototype Connections Detail

| From | Trigger | To | Transition |
|------|---------|-----|------------|
| Main Dashboard → Gold tab | Tap "Gold" tab bar item | Gold Dashboard | Slide up |
| Gold Dashboard → Buy Gold CTA | Tap "Buy Gold" action card | Buy Gold | Slide left (push) |
| Gold Dashboard → Sell Gold CTA | Tap "Sell Gold" action card | Sell Gold | Slide left (push) |
| Buy Gold → Success | Tap "Proceed to Pay" | Buy Success | Slide up (modal) |
| Sell Gold → Success | Tap "Proceed to Sell" | Sell Success | Slide up (modal) |
| Buy Success → Gold Dashboard | Tap "Back to Portfolio" | Gold Dashboard | Slide down (dismiss) |
| Sell Success → Gold Dashboard | Tap "Back to Portfolio" | Gold Dashboard | Slide down (dismiss) |

---

## Execution Steps in Figma

1. **Create new Figma file** — "Ticgetz Gold Redesign v1"
2. **Page 1: Cover** — project metadata frame
3. **Page 2: IA Diagram** — use FigJam-style boxes/arrows or Figma shapes
4. **Page 3: User Flow** — swimlane diagram
5. **Page 4: Wireframes** — 390×844 mobile frames, grayscale, annotated
6. **Page 5: Design System** — color styles, text styles, component library
7. **Page 6: High-Fidelity** — 390×844 mobile frames, full dark-mode premium design
8. **Page 7: Prototype** — wire all interaction connections, set transitions
9. **Export** — share prototype link to user

---

## Verification

- All 6 screens present at 390×844 (iPhone 14 mobile frame)
- Prototype flow is clickable end-to-end: Dashboard → Gold Dashboard → Buy → Success → Gold Dashboard
- Design system page contains all color, type, and component tokens used in hi-fi screens
- IA and User Flow diagrams are legible standalone artifacts
- No code files, no HTML, no React components generated
