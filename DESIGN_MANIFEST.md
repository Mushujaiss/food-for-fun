# DESIGN_MANIFEST.md

## Stitch Project
- **Project Name**: NutriSmart Health Platform UI
- **Project ID**: `5629448132425980442`
- **Design System**: `DESIGN.md` (`screens/17732435445915627966`)

---

## Screen Order & Route Mapping
*(Note: Your prompt used `[PROJECT NAME]` and `[Screen 1..3]` placeholders; below are all 4 design screens found in Stitch. Please confirm or reorder when approving.)*

| Order | Stitch Screen Title | Stitch Screen ID | Next.js Route | Viewport |
|---|---|---|---|---|
| 1 | NutriSmart - Main Dashboard | `3de96ac5eb6440c19915dd0db93ca0f5` | `/` | `2560x3030` (Desktop) |
| 2 | NutriSmart - Meal Discovery | `9b4c941623d64bbe8c8cad26fba9d5f0` | `/meals` | `2560x3498` (Desktop) |
| 3 | NutriSmart - Weekly Meal Planner | `42b667a421344cdaaba526ef649f2f75` | `/planner` | `2560x3224` (Desktop) |
| 4 | NutriSmart - Profile & Health Summary | `cf925bc4445344189218ef3e90f81429` | `/profile` | `2560x3532` (Desktop) |

---

## Design Tokens (from Stitch `tailwind.config`)

### Colors
- **Primary / Brand**:
  - `primary`: `#006c49`
  - `primary-container`: `#10b981`
  - `primary-fixed`: `#6ffbbe`
  - `primary-fixed-dim`: `#4edea3`
  - `on-primary`: `#ffffff`
  - `on-primary-container`: `#00422b`
  - `forest-deep`: `#064E3B`
- **Secondary**:
  - `secondary`: `#2b6954`
  - `secondary-container`: `#adedd3`
  - `secondary-fixed`: `#b0f0d6`
  - `on-secondary`: `#ffffff`
  - `on-secondary-container`: `#306d58`
- **Tertiary / Accents**:
  - `tertiary`: `#9d4300`
  - `tertiary-container`: `#ff7e2d`
  - `tertiary-fixed`: `#ffdbca`
  - `energy-orange`: `#F97316`
  - `hydration-cyan`: `#06B6D4`
  - `recovery-purple`: `#8B5CF6`
- **Surfaces & Backgrounds**:
  - `background` / `surface` / `surface-bright`: `#f8f9ff`
  - `surface-canvas`: `#F8FAFC`
  - `surface-card` / `surface-container-lowest`: `#ffffff`
  - `surface-container-low`: `#eff4ff`
  - `surface-container`: `#e5eeff`
  - `surface-container-high`: `#dce9ff`
  - `surface-container-highest` / `surface-variant`: `#d3e4fe`
  - `surface-translucent`: `rgba(255, 255, 255, 0.82)`
- **Text & Outlines**:
  - `on-background` / `on-surface`: `#0b1c30`
  - `on-surface-variant`: `#3c4a42`
  - `outline`: `#6c7a71`
  - `outline-variant`: `#bbcabf`
  - `error`: `#ba1a1a`
  - `error-container`: `#ffdad6`

### Typography
- **Headlines / Display**: `Plus Jakarta Sans` (weights `600`, `700`, `800`)
- **Body / Labels**: `Inter` (weights `400`, `500`, `600`, `700`)
- **Icons**: `Material Symbols Outlined` (Google Fonts)

### Spacing & Radius
- **Spacing**: `space-xs: 0.25rem`, `space-sm: 0.5rem`, `space-md: 1rem`, `space-lg: 1.5rem`, `space-xl: 2.5rem`, `gutter: 1.5rem`, `margin: 1.5rem`
- **Border Radius**: `DEFAULT: 0.25rem`, `lg: 0.5rem`, `xl: 0.75rem`, `2xl`, `3xl`, `full: 9999px`

---

## Screen Sections (Top to Bottom)

1. **NutriSmart - Main Dashboard (`/`)**
   - Persistent Left Sidebar Navigation + Top Header Bar
   - Daily Calorie & Macro Summary Cards (Calories, Protein, Carbs, Fats, Hydration)
   - Today's Meal Schedule / Logged Meals
   - Nutritional Breakdown & Insights
2. **NutriSmart - Meal Discovery (`/meals`)**
   - Persistent Left Sidebar Navigation + Top Header Bar
   - Search & Dietary Filter Bar
   - Featured / Recommended Meals Grid with Macro Badges
3. **NutriSmart - Weekly Meal Planner (`/planner`)**
   - Persistent Left Sidebar Navigation + Top Header Bar
   - Weekly Calendar / Day Selector + Macro Targets
   - Meal Slot Grid (Breakfast, Lunch, Dinner, Snacks)
4. **NutriSmart - Profile & Health Summary (`/profile`)**
   - Persistent Left Sidebar Navigation + Top Header Bar
   - User Health Profile & Biometrics Summary
   - Connected Devices (e.g., Withings Body Comp)
   - Milestones & Mastery Achievement Badges (`14-Day Consistency Master`, `Hydration Hero (30 Days 100%)`, `Macro Balance Champion`)

---

## Shared Components
- `Sidebar` (persistent desktop navigation rail)
- `TopHeader` (search, notifications, user profile pill)
- `MetricCard` (rounded-3xl `bg-surface-container-lowest` card)
- `BadgeItem` (milestone/achievement row)

---

## Assets
- Google Fonts: `Inter`, `Plus Jakarta Sans`, `Material Symbols Outlined`
- Any screen-specific `lh3.googleusercontent.com` images will be downloaded into `/frontend/public/images/` during Phase 1/2.

