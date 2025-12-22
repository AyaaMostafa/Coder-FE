# Shared Components

This directory contains reusable UI components that can be used across different features.

## Component Categories

### Layout Components
- Header, Footer, Sidebar
- Navigation, Breadcrumbs
- Layout wrappers

### Form Components
- Custom input fields
- Form validators
- File uploaders

### UI Components
- Buttons, Cards, Modals
- Alerts, Toasts, Tooltips
- Loaders, Spinners

### Data Display
- Tables, Lists
- Charts, Graphs
- Badges, Tags

## Example Component

```typescript
// button.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button 
      [class]="'btn btn-' + variant"
      [disabled]="disabled"
      (click)="handleClick()">
      <ng-content></ng-content>
    </button>
  `,
  styles: [`
    .btn {
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 0.25rem;
      cursor: pointer;
    }
    .btn-primary { background: #007bff; color: white; }
    .btn-secondary { background: #6c757d; color: white; }
  `]
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'secondary' = 'primary';
  @Input() disabled = false;
  @Output() clicked = new EventEmitter<void>();

  handleClick() {
    if (!this.disabled) {
      this.clicked.emit();
    }
  }
}
```

## Usage

```typescript
import { ButtonComponent } from '@/shared/components/button/button.component';

@Component({
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <app-button variant="primary" (clicked)="onSave()">
      Save
    </app-button>
  `
})
export class MyComponent {
  onSave() {
    console.log('Saved!');
  }
}
```

## Best Practices

- Make components as reusable as possible
- Use `@Input()` for configuration
- Use `@Output()` for events
- Keep components standalone
- Document component inputs and outputs
- Provide sensible defaults
