# Custom Pipes

This directory contains custom Angular pipes for data transformation in templates.

## Pipe Types

### Pure Pipes (default)
Execute only when input value or parameters change

### Impure Pipes
Execute on every change detection cycle (use sparingly)

## Example Pipes

### Simple Value Transformation
```typescript
// truncate.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
  standalone: true
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit: number = 50, ellipsis: string = '...'): string {
    if (!value) return '';
    if (value.length <= limit) return value;
    return value.substring(0, limit) + ellipsis;
  }
}
```

### Complex Transformation
```typescript
// time-ago.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeAgo',
  standalone: true
})
export class TimeAgoPipe implements PipeTransform {
  transform(value: Date | string): string {
    if (!value) return '';
    
    const now = new Date();
    const date = new Date(value);
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60,
      second: 1
    };
    
    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / secondsInUnit);
      if (interval >= 1) {
        return interval === 1 ? `1 ${unit} ago` : `${interval} ${unit}s ago`;
      }
    }
    
    return 'just now';
  }
}
```

### Filter Pipe
```typescript
// filter.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
  standalone: true,
  pure: false // Impure pipe
})
export class FilterPipe implements PipeTransform {
  transform<T>(items: T[], property: keyof T, searchText: string): T[] {
    if (!items || !searchText) return items;
    
    searchText = searchText.toLowerCase();
    return items.filter(item => {
      const value = String(item[property]).toLowerCase();
      return value.includes(searchText);
    });
  }
}
```

## Usage

```typescript
import { TruncatePipe } from '@/shared/pipes/truncate.pipe';
import { TimeAgoPipe } from '@/shared/pipes/time-ago.pipe';

@Component({
  standalone: true,
  imports: [TruncatePipe, TimeAgoPipe],
  template: `
    <p>{{ longText | truncate:100 }}</p>
    <span>{{ createdDate | timeAgo }}</span>
  `
})
export class MyComponent {
  longText = 'This is a very long text...';
  createdDate = new Date('2024-01-01');
}
```

## Common Use Cases

- Date formatting (timeAgo, dateFormat)
- Text transformation (truncate, titleCase, slugify)
- Number formatting (currency, fileSize, percentage)
- Array operations (filter, sort, groupBy)
- Data sanitization (safe HTML, safe URL)

## Best Practices

- Keep pipes pure when possible for better performance
- Make pipes reusable and configurable
- Use meaningful pipe names
- Document parameters and return types
- Handle null/undefined values gracefully
- Make pipes standalone
- Avoid heavy computations in pipes
