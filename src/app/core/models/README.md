# TypeScript Models & Interfaces

This directory contains TypeScript interfaces and type definitions for the application.

## Naming Conventions

- Use PascalCase for interface names
- Prefix interfaces with 'I' is optional (modern TypeScript doesn't require it)
- Use descriptive names that represent the data structure

## Examples

### Entity Models
```typescript
// user.model.ts
export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserDto {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface UpdateUserDto {
  email?: string;
  firstName?: string;
  lastName?: string;
}
```

### API Response Models
```typescript
// api-response.model.ts
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
```

### Enum Types
```typescript
// user-role.enum.ts
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest'
}

export enum Status {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  PENDING = 'pending'
}
```

## Best Practices

- Keep models focused and single-purpose
- Use utility types (Partial, Pick, Omit) for variations
- Document complex properties with JSDoc comments
- Export from an index.ts for cleaner imports
