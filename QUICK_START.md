# KodNest Premium Build System - Quick Start Guide

## Getting Started

1. **Include the CSS file** in your HTML:
```html
<link rel="stylesheet" href="kodnest-design-system.css">
```

2. **Use the page structure** for every page:
```html
<div class="kodnest-page">
  <!-- Your content here following the structure -->
</div>
```

## Basic Page Template

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Page Title</title>
    <link rel="stylesheet" href="kodnest-design-system.css">
</head>
<body>
    <div class="kodnest-page">
        <!-- TOP BAR -->
        <header class="kodnest-top-bar">
            <div class="kodnest-top-bar__left">KodNest</div>
            <div class="kodnest-top-bar__center">Step 1 / 5</div>
            <div class="kodnest-top-bar__right">
                <span class="status-badge status-badge--not-started">Not Started</span>
            </div>
        </header>

        <!-- CONTEXT HEADER -->
        <section class="kodnest-context-header">
            <h1 class="kodnest-context-header__title">Page Title</h1>
            <p class="kodnest-context-header__subtitle">Clear, concise purpose statement</p>
        </section>

        <!-- MAIN CONTENT -->
        <main class="kodnest-content-area">
            <div class="kodnest-primary-workspace">
                <!-- Main interaction area -->
                <div class="kodnest-card">
                    <div class="kodnest-card__content">
                        <h3>Main Content Area</h3>
                        <p>This is where the primary user interaction happens.</p>
                    </div>
                </div>
            </div>
            
            <div class="kodnest-secondary-panel">
                <!-- Supporting information -->
                <div class="kodnest-card">
                    <div class="kodnest-card__content">
                        <h4>Supporting Information</h4>
                        <p>Guidance and context for the main task.</p>
                    </div>
                </div>
            </div>
        </main>

        <!-- PROOF FOOTER -->
        <footer class="kodnest-proof-footer">
            <div class="kodnest-proof-checklist">
                <div class="proof-item">
                    <input type="checkbox" id="proof-1">
                    <label for="proof-1">Task Complete</label>
                </div>
            </div>
        </footer>
    </div>
</body>
</html>
```

## Common Patterns

### Adding a Card with Actions
```html
<div class="kodnest-card">
    <div class="kodnest-card__header">
        <h3 class="kodnest-card__title">Task Title</h3>
    </div>
    <div class="kodnest-card__content">
        <p>Task description and content...</p>
    </div>
    <div class="kodnest-card__footer">
        <button class="kodnest-button kodnest-button--primary">Primary Action</button>
        <button class="kodnest-button kodnest-button--secondary">Secondary Action</button>
    </div>
</div>
```

### Form with Input
```html
<div class="kodnest-card">
    <div class="kodnest-card__content">
        <label for="input-field" class="d-block mb-xxs">Label</label>
        <input type="text" id="input-field" class="kodnest-input" placeholder="Enter text...">
    </div>
</div>
```

### Checklist
```html
<div class="kodnest-card">
    <div class="kodnest-card__content">
        <div class="mb-xs">
            <div class="kodnest-checkbox">
                <input type="checkbox" id="item-1">
                <label for="item-1">Checklist item 1</label>
            </div>
        </div>
        <div class="mb-xs">
            <div class="kodnest-checkbox">
                <input type="checkbox" id="item-2">
                <label for="item-2">Checklist item 2</label>
            </div>
        </div>
    </div>
</div>
```

## Key Principles

1. **Always follow the page structure** - Top Bar → Context Header → Content Area → Proof Footer
2. **Use the spacing system** - 8px, 16px, 24px, 40px, 64px only
3. **Stick to the color palette** - No custom colors outside the defined system
4. **Maintain typography hierarchy** - Serif headings, sans-serif body text
5. **Keep interactions subtle** - 150-200ms transitions, no flashy effects

## Next Steps

1. Review the full [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) for detailed specifications
2. Explore [COMPONENT_LIBRARY.md](COMPONENT_LIBRARY.md) for all available components
3. Check [sample-implementation.html](sample-implementation.html) for working examples
4. Refer to [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) for what's included

The design system is ready to use immediately. All components are production-ready and follow the specified calm, professional aesthetic.