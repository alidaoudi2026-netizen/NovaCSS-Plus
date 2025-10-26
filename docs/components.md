# NovaCSS Components Reference

## Buttons

### Basic Buttons
```html
<button class="nv-btn nv-btn-primary">Primary Button</button>
<button class="nv-btn nv-btn-secondary">Secondary Button</button>
<button class="nv-btn nv-btn-outline">Outline Button</button>
<button class="nv-btn nv-btn-ghost">Ghost Button</button>
```

### Button Sizes
```html
<button class="nv-btn nv-btn-primary nv-btn-sm">Small Button</button>
<button class="nv-btn nv-btn-primary">Default Button</button>
<button class="nv-btn nv-btn-primary nv-btn-lg">Large Button</button>
```

### Button States
```html
<button class="nv-btn nv-btn-primary">Normal</button>
<button class="nv-btn nv-btn-primary" disabled>Disabled</button>
<button class="nv-btn nv-btn-primary nv-loading">Loading</button>
```

### Button Groups
```html
<div class="nv-btn-group">
    <button class="nv-btn nv-btn-primary">First</button>
    <button class="nv-btn nv-btn-primary">Second</button>
    <button class="nv-btn nv-btn-primary">Third</button>
</div>
```

## Cards

### Basic Card
```html
<div class="nv-card">
    <div class="nv-card-header">
        <h3>Card Title</h3>
    </div>
    <div class="nv-card-body">
        <p>This is the card content. It can contain any HTML elements.</p>
    </div>
    <div class="nv-card-footer">
        <button class="nv-btn nv-btn-primary">Action</button>
    </div>
</div>
```

### Card Variants
```html
<!-- Elevated card -->
<div class="nv-card nv-card-elevated">
    <div class="nv-card-body">Elevated card content</div>
</div>

<!-- Outlined card -->
<div class="nv-card nv-card-outlined">
    <div class="nv-card-body">Outlined card content</div>
</div>

<!-- Flat card -->
<div class="nv-card nv-card-flat">
    <div class="nv-card-body">Flat card content</div>
</div>
```

### Card with Image
```html
<div class="nv-card">
    <img src="image.jpg" alt="Card image" class="nv-card-image">
    <div class="nv-card-body">
        <h3 class="nv-card-title">Card with Image</h3>
        <p class="nv-card-text">Card content with image</p>
    </div>
</div>
```

## Alerts

### Basic Alerts
```html
<div class="nv-alert nv-alert-primary">
    <strong>Primary!</strong> This is a primary alert.
</div>

<div class="nv-alert nv-alert-secondary">
    <strong>Secondary!</strong> This is a secondary alert.
</div>

<div class="nv-alert nv-alert-success">
    <strong>Success!</strong> This is a success alert.
</div>

<div class="nv-alert nv-alert-warning">
    <strong>Warning!</strong> This is a warning alert.
</div>

<div class="nv-alert nv-alert-danger">
    <strong>Danger!</strong> This is a danger alert.
</div>

<div class="nv-alert nv-alert-info">
    <strong>Info!</strong> This is an info alert.
</div>
```

### Dismissible Alerts
```html
<div class="nv-alert nv-alert-primary nv-alert-dismissible">
    <strong>Dismissible!</strong> This alert can be dismissed.
    <button type="button" class="nv-alert-close" onclick="this.parentElement.remove()">
        <span>&times;</span>
    </button>
</div>
```

### Alert with Icons
```html
<div class="nv-alert nv-alert-success">
    <i class="nv-icon nv-icon-check"></i>
    <strong>Success!</strong> Operation completed successfully.
</div>
```

## Badges

### Basic Badges
```html
<span class="nv-badge nv-badge-primary">Primary</span>
<span class="nv-badge nv-badge-secondary">Secondary</span>
<span class="nv-badge nv-badge-success">Success</span>
<span class="nv-badge nv-badge-warning">Warning</span>
<span class="nv-badge nv-badge-danger">Danger</span>
<span class="nv-badge nv-badge-info">Info</span>
<span class="nv-badge nv-badge-light">Light</span>
<span class="nv-badge nv-badge-dark">Dark</span>
```

### Badge Sizes
```html
<span class="nv-badge nv-badge-primary nv-badge-sm">Small</span>
<span class="nv-badge nv-badge-primary">Default</span>
<span class="nv-badge nv-badge-primary nv-badge-lg">Large</span>
```

### Badge with Count
```html
<button class="nv-btn nv-btn-primary">
    Notifications
    <span class="nv-badge nv-badge-danger nv-badge-sm">5</span>
</button>
```

## Modals

### Basic Modal
```html
<!-- Modal Trigger -->
<button class="nv-btn nv-btn-primary" onclick="openModal('exampleModal')">
    Open Modal
</button>

<!-- Modal -->
<div class="nv-modal" id="exampleModal">
    <div class="nv-modal-overlay" onclick="closeModal('exampleModal')">
        <div class="nv-modal-content" onclick="event.stopPropagation()">
            <div class="nv-modal-header">
                <h3 class="nv-modal-title">Modal Title</h3>
                <button class="nv-modal-close" onclick="closeModal('exampleModal')">
                    <span>&times;</span>
                </button>
            </div>
            <div class="nv-modal-body">
                <p>This is the modal content. You can put any HTML here.</p>
            </div>
            <div class="nv-modal-footer">
                <button class="nv-btn nv-btn-secondary" onclick="closeModal('exampleModal')">
                    Cancel
                </button>
                <button class="nv-btn nv-btn-primary">
                    Save Changes
                </button>
            </div>
        </div>
    </div>
</div>
```

### Modal Sizes
```html
<!-- Small modal -->
<div class="nv-modal-content nv-modal-sm">Small modal content</div>

<!-- Large modal -->
<div class="nv-modal-content nv-modal-lg">Large modal content</div>

<!-- Extra large modal -->
<div class="nv-modal-content nv-modal-xl">Extra large modal content</div>
```

### Centered Modal
```html
<div class="nv-modal-content nv-modal-centered">
    Centered modal content
</div>
```

## Forms

### Form Controls
```html
<div class="nv-form-group">
    <label class="nv-label" for="email">Email Address</label>
    <input type="email" class="nv-form-control" id="email" placeholder="Enter your email">
    <div class="nv-form-text">We'll never share your email with anyone else.</div>
</div>

<div class="nv-form-group">
    <label class="nv-label" for="password">Password</label>
    <input type="password" class="nv-form-control" id="password" placeholder="Enter your password">
</div>

<div class="nv-form-group">
    <label class="nv-label" for="message">Message</label>
    <textarea class="nv-form-control" id="message" rows="4" placeholder="Enter your message"></textarea>
</div>

<div class="nv-form-group">
    <label class="nv-label" for="country">Country</label>
    <select class="nv-form-control" id="country">
        <option>Choose...</option>
        <option>United States</option>
        <option>Canada</option>
        <option>United Kingdom</option>
    </select>
</div>
```

### Form Validation
```html
<!-- Valid state -->
<div class="nv-form-group">
    <label class="nv-label" for="validInput">Valid Input</label>
    <input type="text" class="nv-form-control nv-is-valid" id="validInput" value="Valid input">
    <div class="nv-valid-feedback">Looks good!</div>
</div>

<!-- Invalid state -->
<div class="nv-form-group">
    <label class="nv-label" for="invalidInput">Invalid Input</label>
    <input type="text" class="nv-form-control nv-is-invalid" id="invalidInput" value="Invalid input">
    <div class="nv-invalid-feedback">Please provide a valid input.</div>
</div>
```

### Form Layouts
```html
<!-- Horizontal form -->
<div class="nv-form-group nv-form-row">
    <div class="nv-col-sm-3">
        <label class="nv-label">Email</label>
    </div>
    <div class="nv-col-sm-9">
        <input type="email" class="nv-form-control" placeholder="Enter email">
    </div>
</div>

<!-- Inline form -->
<form class="nv-form-inline">
    <div class="nv-form-group">
        <label class="nv-label nv-sr-only" for="inlineEmail">Email</label>
        <input type="email" class="nv-form-control" id="inlineEmail" placeholder="Email">
    </div>
    <div class="nv-form-group">
        <label class="nv-label nv-sr-only" for="inlinePassword">Password</label>
        <input type="password" class="nv-form-control" id="inlinePassword" placeholder="Password">
    </div>
    <button type="submit" class="nv-btn nv-btn-primary">Sign in</button>
</form>
```

### Checkboxes and Radio Buttons
```html
<!-- Checkbox -->
<div class="nv-form-check">
    <input type="checkbox" class="nv-form-check-input" id="checkbox1">
    <label class="nv-form-check-label" for="checkbox1">
        Default checkbox
    </label>
</div>

<!-- Radio button -->
<div class="nv-form-check">
    <input type="radio" class="nv-form-check-input" name="radioGroup" id="radio1">
    <label class="nv-form-check-label" for="radio1">
        Default radio
    </label>
</div>

<!-- Switch -->
<div class="nv-form-check nv-form-switch">
    <input type="checkbox" class="nv-form-check-input" id="switch1">
    <label class="nv-form-check-label" for="switch1">
        Default switch
    </label>
</div>
```

## Navigation

### Navbar
```html
<nav class="nv-navbar">
    <div class="nv-navbar-brand">
        <a href="#" class="nv-navbar-brand-link">Brand</a>
    </div>
    <div class="nv-navbar-nav">
        <a href="#" class="nv-nav-link">Home</a>
        <a href="#" class="nv-nav-link">About</a>
        <a href="#" class="nv-nav-link">Contact</a>
    </div>
    <div class="nv-navbar-toggler">
        <button class="nv-btn nv-btn-outline">Menu</button>
    </div>
</nav>
```

### Breadcrumb
```html
<nav class="nv-breadcrumb">
    <ol class="nv-breadcrumb-list">
        <li class="nv-breadcrumb-item">
            <a href="#">Home</a>
        </li>
        <li class="nv-breadcrumb-item">
            <a href="#">Library</a>
        </li>
        <li class="nv-breadcrumb-item nv-active">
            Data
        </li>
    </ol>
</nav>
```

### Pagination
```html
<nav class="nv-pagination">
    <ul class="nv-pagination-list">
        <li class="nv-pagination-item nv-disabled">
            <span class="nv-pagination-link">Previous</span>
        </li>
        <li class="nv-pagination-item nv-active">
            <span class="nv-pagination-link">1</span>
        </li>
        <li class="nv-pagination-item">
            <a href="#" class="nv-pagination-link">2</a>
        </li>
        <li class="nv-pagination-item">
            <a href="#" class="nv-pagination-link">3</a>
        </li>
        <li class="nv-pagination-item">
            <a href="#" class="nv-pagination-link">Next</a>
        </li>
    </ul>
</nav>
```

## Progress

### Progress Bars
```html
<!-- Basic progress bar -->
<div class="nv-progress">
    <div class="nv-progress-bar" style="width: 25%"></div>
</div>

<!-- Progress bar with label -->
<div class="nv-progress">
    <div class="nv-progress-bar" style="width: 50%">50%</div>
</div>

<!-- Colored progress bars -->
<div class="nv-progress">
    <div class="nv-progress-bar nv-bg-success" style="width: 75%"></div>
</div>

<div class="nv-progress">
    <div class="nv-progress-bar nv-bg-warning" style="width: 60%"></div>
</div>

<div class="nv-progress">
    <div class="nv-progress-bar nv-bg-danger" style="width: 40%"></div>
</div>

<!-- Striped progress bar -->
<div class="nv-progress">
    <div class="nv-progress-bar nv-progress-bar-striped" style="width: 80%"></div>
</div>

<!-- Animated striped progress bar -->
<div class="nv-progress">
    <div class="nv-progress-bar nv-progress-bar-striped nv-progress-bar-animated" style="width: 90%"></div>
</div>
```

## Spinners

### Loading Spinners
```html
<!-- Basic spinner -->
<div class="nv-spinner"></div>

<!-- Colored spinners -->
<div class="nv-spinner nv-spinner-primary"></div>
<div class="nv-spinner nv-spinner-secondary"></div>
<div class="nv-spinner nv-spinner-success"></div>

<!-- Spinner sizes -->
<div class="nv-spinner nv-spinner-sm"></div>
<div class="nv-spinner"></div>
<div class="nv-spinner nv-spinner-lg"></div>

<!-- Spinner with text -->
<div class="nv-spinner-container">
    <div class="nv-spinner"></div>
    <span>Loading...</span>
</div>
```

## Tooltips

### Basic Tooltips
```html
<button class="nv-btn nv-btn-primary" data-tooltip="This is a tooltip">
    Hover me
</button>

<button class="nv-btn nv-btn-secondary" data-tooltip="Tooltip on top" data-tooltip-placement="top">
    Top tooltip
</button>

<button class="nv-btn nv-btn-success" data-tooltip="Tooltip on bottom" data-tooltip-placement="bottom">
    Bottom tooltip
</button>

<button class="nv-btn nv-btn-warning" data-tooltip="Tooltip on left" data-tooltip-placement="left">
    Left tooltip
</button>

<button class="nv-btn nv-btn-danger" data-tooltip="Tooltip on right" data-tooltip-placement="right">
    Right tooltip
</button>
```

## Dropdowns

### Basic Dropdown
```html
<div class="nv-dropdown">
    <button class="nv-btn nv-btn-primary nv-dropdown-toggle" data-dropdown="dropdown1">
        Dropdown
    </button>
    <div class="nv-dropdown-menu" id="dropdown1">
        <a href="#" class="nv-dropdown-item">Action</a>
        <a href="#" class="nv-dropdown-item">Another action</a>
        <a href="#" class="nv-dropdown-item">Something else here</a>
        <div class="nv-dropdown-divider"></div>
        <a href="#" class="nv-dropdown-item">Separated link</a>
    </div>
</div>
```

### Dropdown with Header
```html
<div class="nv-dropdown">
    <button class="nv-btn nv-btn-secondary nv-dropdown-toggle" data-dropdown="dropdown2">
        Dropdown with Header
    </button>
    <div class="nv-dropdown-menu" id="dropdown2">
        <h6 class="nv-dropdown-header">Dropdown header</h6>
        <a href="#" class="nv-dropdown-item">Action</a>
        <a href="#" class="nv-dropdown-item">Another action</a>
        <div class="nv-dropdown-divider"></div>
        <a href="#" class="nv-dropdown-item">Separated link</a>
    </div>
</div>
```

## JavaScript Integration

### Modal JavaScript
```javascript
// Open modal
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('nv-active');
}

// Close modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('nv-active');
}

// Close modal on escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const activeModal = document.querySelector('.nv-modal.nv-active');
        if (activeModal) {
            activeModal.classList.remove('nv-active');
        }
    }
});
```

### Dropdown JavaScript
```javascript
// Initialize dropdowns
document.addEventListener('DOMContentLoaded', function() {
    const dropdownToggles = document.querySelectorAll('[data-dropdown]');
    
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            const dropdownId = this.getAttribute('data-dropdown');
            const dropdownMenu = document.getElementById(dropdownId);
            
            // Close other dropdowns
            document.querySelectorAll('.nv-dropdown-menu.nv-show').forEach(menu => {
                if (menu.id !== dropdownId) {
                    menu.classList.remove('nv-show');
                }
            });
            
            // Toggle current dropdown
            dropdownMenu.classList.toggle('nv-show');
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nv-dropdown')) {
            document.querySelectorAll('.nv-dropdown-menu.nv-show').forEach(menu => {
                menu.classList.remove('nv-show');
            });
        }
    });
});
```

