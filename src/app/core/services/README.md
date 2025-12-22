# Global Services

This directory contains singleton services that are provided at the application root level.

## Service Types

### API Services
Handle HTTP communication with backend APIs

```typescript
// api.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  get<T>(endpoint: string): Observable<T> {
    return this.http.get<T>(`${this.apiUrl}${endpoint}`);
  }

  post<T>(endpoint: string, data: any): Observable<T> {
    return this.http.post<T>(`${this.apiUrl}${endpoint}`, data);
  }

  put<T>(endpoint: string, data: any): Observable<T> {
    return this.http.put<T>(`${this.apiUrl}${endpoint}`, data);
  }

  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(`${this.apiUrl}${endpoint}`);
  }
}
```

### Authentication Service
```typescript
// auth.service.ts
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticatedSignal = signal<boolean>(false);
  isAuthenticated = this.isAuthenticatedSignal.asReadonly();

  login(username: string, password: string): void {
    // Login logic
    this.isAuthenticatedSignal.set(true);
  }

  logout(): void {
    this.isAuthenticatedSignal.set(false);
  }
}
```

### State Management Service
```typescript
// state.service.ts
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private stateSignal = signal<any>({});
  state = this.stateSignal.asReadonly();

  updateState(newState: Partial<any>): void {
    this.stateSignal.update(state => ({ ...state, ...newState }));
  }
}
```

## Best Practices

- Use `providedIn: 'root'` for singleton services
- Use signals for reactive state management
- Inject dependencies using the inject() function
- Keep services focused on a single responsibility
- Use RxJS for asynchronous operations
