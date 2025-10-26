# NovaCSS Utilities Reference

## Spacing Utilities

### Margin
```html
<div class="nv-m-0">No margin</div>
<div class="nv-m-1">Margin: 4px</div>
<div class="nv-m-2">Margin: 8px</div>
<div class="nv-m-3">Margin: 16px</div>
<div class="nv-m-4">Margin: 24px</div>
<div class="nv-m-5">Margin: 32px</div>

<!-- Directional margins -->
<div class="nv-mt-1">Margin top: 4px</div>
<div class="nv-mr-2">Margin right: 8px</div>
<div class="nv-mb-3">Margin bottom: 16px</div>
<div class="nv-ml-4">Margin left: 24px</div>

<!-- Horizontal and vertical -->
<div class="nv-mx-auto">Horizontal margin auto</div>
<div class="nv-my-2">Vertical margin: 8px</div>
```

### Padding
```html
<div class="nv-p-0">No padding</div>
<div class="nv-p-1">Padding: 4px</div>
<div class="nv-p-2">Padding: 8px</div>
<div class="nv-p-3">Padding: 16px</div>
<div class="nv-p-4">Padding: 24px</div>
<div class="nv-p-5">Padding: 32px</div>

<!-- Directional padding -->
<div class="nv-pt-1">Padding top: 4px</div>
<div class="nv-pr-2">Padding right: 8px</div>
<div class="nv-pb-3">Padding bottom: 16px</div>
<div class="nv-pl-4">Padding left: 24px</div>

<!-- Horizontal and vertical -->
<div class="nv-px-2">Horizontal padding: 8px</div>
<div class="nv-py-3">Vertical padding: 16px</div>
```

## Color Utilities

### Background Colors
```html
<div class="nv-bg-primary">Primary background</div>
<div class="nv-bg-secondary">Secondary background</div>
<div class="nv-bg-success">Success background</div>
<div class="nv-bg-warning">Warning background</div>
<div class="nv-bg-danger">Danger background</div>
<div class="nv-bg-info">Info background</div>
<div class="nv-bg-light">Light background</div>
<div class="nv-bg-dark">Dark background</div>
```

### Text Colors
```html
<div class="nv-text-primary">Primary text</div>
<div class="nv-text-secondary">Secondary text</div>
<div class="nv-text-success">Success text</div>
<div class="nv-text-warning">Warning text</div>
<div class="nv-text-danger">Danger text</div>
<div class="nv-text-info">Info text</div>
<div class="nv-text-light">Light text</div>
<div class="nv-text-dark">Dark text</div>
<div class="nv-text-muted">Muted text</div>
```

## Typography Utilities

### Font Sizes
```html
<div class="nv-text-xs">Extra small text</div>
<div class="nv-text-sm">Small text</div>
<div class="nv-text-base">Base text</div>
<div class="nv-text-lg">Large text</div>
<div class="nv-text-xl">Extra large text</div>
<div class="nv-text-2xl">2x large text</div>
<div class="nv-text-3xl">3x large text</div>
<div class="nv-text-4xl">4x large text</div>
```

### Font Weights
```html
<div class="nv-font-thin">Thin weight</div>
<div class="nv-font-light">Light weight</div>
<div class="nv-font-normal">Normal weight</div>
<div class="nv-font-medium">Medium weight</div>
<div class="nv-font-semibold">Semibold weight</div>
<div class="nv-font-bold">Bold weight</div>
<div class="nv-font-extrabold">Extrabold weight</div>
<div class="nv-font-black">Black weight</div>
```

### Text Alignment
```html
<div class="nv-text-left">Left aligned</div>
<div class="nv-text-center">Center aligned</div>
<div class="nv-text-right">Right aligned</div>
<div class="nv-text-justify">Justified</div>
```

### Line Height
```html
<div class="nv-leading-none">No line height</div>
<div class="nv-leading-tight">Tight line height</div>
<div class="nv-leading-normal">Normal line height</div>
<div class="nv-leading-relaxed">Relaxed line height</div>
<div class="nv-leading-loose">Loose line height</div>
```

## Layout Utilities

### Display
```html
<div class="nv-block">Block display</div>
<div class="nv-inline-block">Inline block display</div>
<div class="nv-inline">Inline display</div>
<div class="nv-flex">Flex display</div>
<div class="nv-inline-flex">Inline flex display</div>
<div class="nv-grid">Grid display</div>
<div class="nv-hidden">Hidden</div>
```

### Flexbox
```html
<!-- Direction -->
<div class="nv-flex-row">Row direction</div>
<div class="nv-flex-col">Column direction</div>
<div class="nv-flex-row-reverse">Row reverse</div>
<div class="nv-flex-col-reverse">Column reverse</div>

<!-- Wrap -->
<div class="nv-flex-wrap">Flex wrap</div>
<div class="nv-flex-nowrap">No wrap</div>
<div class="nv-flex-wrap-reverse">Wrap reverse</div>

<!-- Justify Content -->
<div class="nv-justify-start">Justify start</div>
<div class="nv-justify-end">Justify end</div>
<div class="nv-justify-center">Justify center</div>
<div class="nv-justify-between">Justify between</div>
<div class="nv-justify-around">Justify around</div>
<div class="nv-justify-evenly">Justify evenly</div>

<!-- Align Items -->
<div class="nv-items-start">Items start</div>
<div class="nv-items-end">Items end</div>
<div class="nv-items-center">Items center</div>
<div class="nv-items-baseline">Items baseline</div>
<div class="nv-items-stretch">Items stretch</div>

<!-- Align Self -->
<div class="nv-self-auto">Self auto</div>
<div class="nv-self-start">Self start</div>
<div class="nv-self-end">Self end</div>
<div class="nv-self-center">Self center</div>
<div class="nv-self-stretch">Self stretch</div>
```

### Grid
```html
<!-- Grid Columns -->
<div class="nv-grid-cols-1">1 column</div>
<div class="nv-grid-cols-2">2 columns</div>
<div class="nv-grid-cols-3">3 columns</div>
<div class="nv-grid-cols-4">4 columns</div>
<div class="nv-grid-cols-5">5 columns</div>
<div class="nv-grid-cols-6">6 columns</div>
<div class="nv-grid-cols-12">12 columns</div>

<!-- Grid Gap -->
<div class="nv-gap-0">No gap</div>
<div class="nv-gap-1">Gap: 4px</div>
<div class="nv-gap-2">Gap: 8px</div>
<div class="nv-gap-3">Gap: 16px</div>
<div class="nv-gap-4">Gap: 24px</div>

<!-- Column Gap -->
<div class="nv-gap-x-2">Column gap: 8px</div>

<!-- Row Gap -->
<div class="nv-gap-y-3">Row gap: 16px</div>
```

## Border Utilities

### Border Radius
```html
<div class="nv-rounded-none">No radius</div>
<div class="nv-rounded-sm">Small radius</div>
<div class="nv-rounded">Default radius</div>
<div class="nv-rounded-md">Medium radius</div>
<div class="nv-rounded-lg">Large radius</div>
<div class="nv-rounded-xl">Extra large radius</div>
<div class="nv-rounded-2xl">2x large radius</div>
<div class="nv-rounded-full">Full radius</div>

<!-- Directional radius -->
<div class="nv-rounded-t-sm">Top small radius</div>
<div class="nv-rounded-r-md">Right medium radius</div>
<div class="nv-rounded-b-lg">Bottom large radius</div>
<div class="nv-rounded-l-xl">Left extra large radius</div>
```

### Border Width
```html
<div class="nv-border-0">No border</div>
<div class="nv-border">Default border</div>
<div class="nv-border-2">2px border</div>
<div class="nv-border-4">4px border</div>
<div class="nv-border-8">8px border</div>

<!-- Directional borders -->
<div class="nv-border-t">Top border</div>
<div class="nv-border-r">Right border</div>
<div class="nv-border-b">Bottom border</div>
<div class="nv-border-l">Left border</div>
```

### Border Colors
```html
<div class="nv-border-primary">Primary border</div>
<div class="nv-border-secondary">Secondary border</div>
<div class="nv-border-success">Success border</div>
<div class="nv-border-warning">Warning border</div>
<div class="nv-border-danger">Danger border</div>
<div class="nv-border-info">Info border</div>
```

## Shadow Utilities

```html
<div class="nv-shadow-none">No shadow</div>
<div class="nv-shadow-sm">Small shadow</div>
<div class="nv-shadow">Default shadow</div>
<div class="nv-shadow-md">Medium shadow</div>
<div class="nv-shadow-lg">Large shadow</div>
<div class="nv-shadow-xl">Extra large shadow</div>
<div class="nv-shadow-2xl">2x large shadow</div>
<div class="nv-shadow-inner">Inner shadow</div>
```

## Position Utilities

```html
<div class="nv-static">Static position</div>
<div class="nv-relative">Relative position</div>
<div class="nv-absolute">Absolute position</div>
<div class="nv-fixed">Fixed position</div>
<div class="nv-sticky">Sticky position</div>

<!-- Positioning -->
<div class="nv-top-0">Top: 0</div>
<div class="nv-right-0">Right: 0</div>
<div class="nv-bottom-0">Bottom: 0</div>
<div class="nv-left-0">Left: 0</div>

<!-- Z-index -->
<div class="nv-z-0">Z-index: 0</div>
<div class="nv-z-10">Z-index: 10</div>
<div class="nv-z-20">Z-index: 20</div>
<div class="nv-z-30">Z-index: 30</div>
<div class="nv-z-40">Z-index: 40</div>
<div class="nv-z-50">Z-index: 50</div>
```

## Width and Height Utilities

### Width
```html
<div class="nv-w-auto">Auto width</div>
<div class="nv-w-full">Full width</div>
<div class="nv-w-screen">Screen width</div>
<div class="nv-w-min">Min width</div>
<div class="nv-w-max">Max width</div>
<div class="nv-w-fit">Fit width</div>

<!-- Specific widths -->
<div class="nv-w-1/2">50% width</div>
<div class="nv-w-1/3">33.333% width</div>
<div class="nv-w-2/3">66.667% width</div>
<div class="nv-w-1/4">25% width</div>
<div class="nv-w-3/4">75% width</div>
```

### Height
```html
<div class="nv-h-auto">Auto height</div>
<div class="nv-h-full">Full height</div>
<div class="nv-h-screen">Screen height</div>
<div class="nv-h-min">Min height</div>
<div class="nv-h-max">Max height</div>
<div class="nv-h-fit">Fit height</div>

<!-- Specific heights -->
<div class="nv-h-1/2">50% height</div>
<div class="nv-h-1/3">33.333% height</div>
<div class="nv-h-2/3">66.667% height</div>
<div class="nv-h-1/4">25% height</div>
<div class="nv-h-3/4">75% height</div>
```

## Overflow Utilities

```html
<div class="nv-overflow-auto">Auto overflow</div>
<div class="nv-overflow-hidden">Hidden overflow</div>
<div class="nv-overflow-visible">Visible overflow</div>
<div class="nv-overflow-scroll">Scroll overflow</div>

<!-- Directional overflow -->
<div class="nv-overflow-x-auto">Horizontal auto overflow</div>
<div class="nv-overflow-y-hidden">Vertical hidden overflow</div>
```

## Responsive Utilities

All utilities support responsive prefixes:

```html
<!-- Mobile first approach -->
<div class="nv-text-sm nv-md-text-base nv-lg-text-lg">
  Responsive text size
</div>

<div class="nv-grid-cols-1 nv-md-grid-cols-2 nv-lg-grid-cols-3">
  Responsive grid
</div>

<div class="nv-hidden nv-md-block">
  Hidden on mobile, visible on medium screens and up
</div>
```

### Breakpoints
- `sm`: 640px and up
- `md`: 768px and up
- `lg`: 1024px and up
- `xl`: 1280px and up
- `2xl`: 1536px and up

## State Modifiers

### Hover
```html
<div class="nv-bg-primary nv-hover-bg-secondary">
  Changes background on hover
</div>
```

### Focus
```html
<input class="nv-border nv-focus-border-primary nv-focus-ring">
  Focus styles
</input>
```

### Active
```html
<button class="nv-bg-primary nv-active-bg-secondary">
  Active state styles
</button>
```

### Disabled
```html
<button class="nv-bg-primary nv-disabled-opacity-50" disabled>
  Disabled state
</button>
```

## Animation Utilities

```html
<div class="nv-transition">Default transition</div>
<div class="nv-transition-all">Transition all properties</div>
<div class="nv-transition-colors">Transition colors</div>
<div class="nv-transition-opacity">Transition opacity</div>
<div class="nv-transition-transform">Transition transform</div>

<!-- Duration -->
<div class="nv-duration-75">75ms duration</div>
<div class="nv-duration-100">100ms duration</div>
<div class="nv-duration-150">150ms duration</div>
<div class="nv-duration-200">200ms duration</div>
<div class="nv-duration-300">300ms duration</div>
<div class="nv-duration-500">500ms duration</div>
<div class="nv-duration-700">700ms duration</div>
<div class="nv-duration-1000">1000ms duration</div>

<!-- Easing -->
<div class="nv-ease-linear">Linear easing</div>
<div class="nv-ease-in">Ease in</div>
<div class="nv-ease-out">Ease out</div>
<div class="nv-ease-in-out">Ease in out</div>
```

