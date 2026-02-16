# KodNest Component Library

## Available Components

### Layout Components

#### Page Structure
```html
<div class="kodnest-page">
  <!-- Top Bar -->
  <header class="kodnest-top-bar">
    <div class="kodnest-top-bar__left">Project Name</div>
    <div class="kodnest-top-bar__center">Progress Indicator</div>
    <div class="kodnest-top-bar__right">
      <span class="status-badge status-badge--in-progress">Status</span>
    </div>
  </header>

  <!-- Context Header -->
  <section class="kodnest-context-header">
    <h1 class="kodnest-context-header__title">Page Title</h1>
    <p class="kodnest-context-header__subtitle">Clear purpose statement</p>
  </section>

  <!-- Content Area -->
  <main class="kodnest-content-area">
    <div class="kodnest-primary-workspace">
      <!-- Main content here -->
    </div>
    <div class="kodnest-secondary-panel">
      <!-- Supporting content here -->
    </div>
  </main>

  <!-- Proof Footer -->
  <footer class="kodnest-proof-footer">
    <div class="kodnest-proof-checklist">
      <!-- Checklist items -->
    </div>
  </footer>
</div>
```

### Buttons

#### Primary Button
```html
<button class="kodnest-button kodnest-button--primary">Primary Action</button>
```

#### Secondary Button
```html
<button class="kodnest-button kodnest-button--secondary">Secondary Action</button>
```

#### Small Button
```html
<button class="kodnest-button kodnest-button--primary kodnest-button--sm">Small Button</button>
```

#### Icon Button
```html
<button class="kodnest-button kodnest-button--icon">
  <!-- Icon here -->
</button>
```

### Cards

#### Basic Card
```html
<div class="kodnest-card">
  <div class="kodnest-card__header">
    <h3 class="kodnest-card__title">Card Title</h3>
  </div>
  <div class="kodnest-card__content">
    <p>Card content goes here...</p>
  </div>
  <div class="kodnest-card__footer">
    <button class="kodnest-button kodnest-button--primary">Action</button>
  </div>
</div>
```

### Form Elements

#### Text Input
```html
<input type="text" class="kodnest-input" placeholder="Enter text...">
```

#### Textarea
```html
<textarea class="kodnest-textarea" placeholder="Enter longer text..."></textarea>
```

#### Checkbox
```html
<div class="kodnest-checkbox">
  <input type="checkbox" id="checkbox-id">
  <label for="checkbox-id">Checkbox Label</label>
</div>
```

### Status Badges

#### Not Started
```html
<span class="status-badge status-badge--not-started">Not Started</span>
```

#### In Progress
```html
<span class="status-badge status-badge--in-progress">In Progress</span>
```

#### Shipped
```html
<span class="status-badge status-badge--shipped">Shipped</span>
```

## Utility Classes

### Spacing
- Margin: `m-xxs`, `m-xs`, `m-sm`, `m-md`, `m-lg`
- Padding: `p-xxs`, `p-xs`, `p-sm`, `p-md`, `p-lg`
- Directional: `mt-`, `mb-`, `pt-`, `pb-` (e.g., `mt-sm`, `pb-md`)

### Text Alignment
- `text-left`, `text-center`, `text-right`

### Display
- `d-block`, `d-flex`, `d-inline-flex`, `d-none`

### Flexbox
- `justify-center`, `justify-between`, `justify-end`
- `align-center`, `align-start`, `align-end`
- `flex-wrap`, `flex-nowrap`

### Width
- `w-full`, `w-auto`

## Responsive Behavior

The design system is fully responsive:

- **Desktop** (>1024px): Full layout with side-by-side panels
- **Tablet** (768px-1024px): Stacked layout, adjusted spacing
- **Mobile** (<768px): Single column, compact spacing

## Accessibility

All components follow accessibility best practices:
- Proper semantic HTML
- Sufficient color contrast
- Focus states for keyboard navigation
- Reduced motion support
- ARIA labels where appropriate

## Implementation Guidelines

1. **Always use the spacing system** - Never use arbitrary pixel values
2. **Maintain color consistency** - Stick to the defined color palette
3. **Follow typography hierarchy** - Use appropriate heading levels
4. **Respect the layout structure** - Each page must follow the defined structure
5. **Keep interactions subtle** - Use the defined transition timing and effects
6. **Ensure mobile-first** - Design works well on all screen sizes

## Customization

To customize the design system:

1. Modify the CSS variables in `:root`
2. Adjust the color palette in `--color-*` variables
3. Modify spacing scale in `--space-*` variables
4. Update typography in `--font-*` variables

All components will automatically inherit the changes.