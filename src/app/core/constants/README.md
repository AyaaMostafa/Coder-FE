# Core Constants

This directory contains centralized application constants that are used throughout the application.

## Usage

Create constant files for different domains:

```typescript
// api.constants.ts
export const API_ENDPOINTS = {
  USERS: '/users',
  POSTS: '/posts',
  COMMENTS: '/comments'
};

// app.constants.ts
export const APP_CONSTANTS = {
  PAGE_SIZE: 10,
  MAX_FILE_SIZE: 5242880, // 5MB
  DEBOUNCE_TIME: 300
};
```

## Best Practices

- Group related constants together in separate files
- Use UPPER_SNAKE_CASE for constant names
- Export as named exports for tree-shaking
- Document complex constants with comments
