# Custom Directives

This directory contains custom Angular directives for DOM manipulation and behavior enhancement.

## Directive Types

### Attribute Directives
Modify the appearance or behavior of an element

### Structural Directives
Change the DOM layout by adding/removing elements

## Example Attribute Directive

```typescript
// highlight.directive.ts
import { Directive, ElementRef, HostListener, Input, inject } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  private el = inject(ElementRef);
  @Input() appHighlight = 'yellow';

  @HostListener('mouseenter') onMouseEnter() {
    this.highlight(this.appHighlight);
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.highlight('');
  }

  private highlight(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
  }
}
```

## Example Structural Directive

```typescript
// unless.directive.ts
import { Directive, Input, TemplateRef, ViewContainerRef, inject } from '@angular/core';

@Directive({
  selector: '[appUnless]',
  standalone: true
})
export class UnlessDirective {
  private templateRef = inject(TemplateRef<any>);
  private viewContainer = inject(ViewContainerRef);

  @Input() set appUnless(condition: boolean) {
    if (!condition) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainer.clear();
    }
  }
}
```

## Usage

```typescript
import { HighlightDirective } from '@/shared/directives/highlight.directive';

@Component({
  standalone: true,
  imports: [HighlightDirective],
  template: `
    <p appHighlight="lightblue">Hover over me!</p>
  `
})
export class MyComponent {}
```

## Common Use Cases

- Form validation styling
- Click outside detection
- Auto-focus elements
- Lazy loading images
- Custom tooltips
- Drag and drop
- Infinite scroll

## Best Practices

- Make directives reusable and configurable
- Use descriptive selector names with 'app' prefix
- Document inputs and behavior
- Keep directives focused on single responsibility
- Make directives standalone
