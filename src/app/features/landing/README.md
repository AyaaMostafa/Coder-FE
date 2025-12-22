# Landing Feature Module

This is the landing/home page feature module for the application.

## Structure

A feature module should be self-contained and include:

- **Components**: Feature-specific components
- **Services**: Feature-specific services (not singleton)
- **Models**: Feature-specific interfaces and types
- **Routing**: Feature routes configuration

## Example Structure

```
landing/
├── components/
│   ├── hero/
│   │   ├── hero.component.ts
│   │   ├── hero.component.html
│   │   └── hero.component.css
│   └── features/
│       ├── features.component.ts
│       ├── features.component.html
│       └── features.component.css
├── services/
│   └── landing.service.ts
├── landing.component.ts
├── landing.component.html
├── landing.component.css
└── landing.routes.ts
```

## Creating Components

```bash
ng generate component features/landing/components/hero
```

## Routing

Define routes in `landing.routes.ts`:

```typescript
import { Routes } from '@angular/router';
import { LandingComponent } from './landing.component';

export const LANDING_ROUTES: Routes = [
  {
    path: '',
    component: LandingComponent
  }
];
```

## Best Practices

- Keep feature modules independent and self-contained
- Only import shared components, not components from other features
- Use lazy loading for better performance
- Feature services should NOT be providedIn: 'root'
