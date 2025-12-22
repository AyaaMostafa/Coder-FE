# Route Guards

This directory contains Angular route guards for protecting routes and controlling navigation.

## Common Guard Types

### Authentication Guard
```typescript
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  // Check authentication logic here
  const isAuthenticated = true; // Replace with actual logic
  
  if (!isAuthenticated) {
    router.navigate(['/login']);
    return false;
  }
  return true;
};
```

### Role-Based Guard
```typescript
export const roleGuard: CanActivateFn = (route, state) => {
  const requiredRole = route.data['role'];
  // Check user role
  return true;
};
```

## Usage in Routes

```typescript
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  }
];
```
