# Code Generator - Angular Project

A modern Angular application for generating SQL code types with bilingual support (Arabic & English).

## 🎯 Project Overview

This application helps developers generate SQL code for database table structures with a focus on CodeType generation. It features:

- **Bilingual Support**: Full Arabic and English translation using ngx-translate
- **Modern UI**: Beautiful gradient designs with RTL/LTR support
- **Code Generator**: Create SQL INSERT statements from form data
- **Export Functionality**: Download generated SQL code as `.sql` files

## 📁 Project Structure

```
src/app/
├── core/                    # Core functionality
│   ├── services/
│   │   ├── auth.service.ts
│   │   └── translation.service.ts
│   ├── interceptors/
│   │   └── auth.interceptor.ts
│   ├── guards/
│   ├── models/
│   └── constants/
├── features/               # Feature modules
│   └── landing/
│       ├── landing.component.ts
│       ├── landing.component.html
│       └── landing.component.css
├── shared/                 # Shared components
│   ├── components/
│   │   ├── header/
│   │   └── footer/
│   ├── directives/
│   └── pipes/
└── environments/          # Environment configs
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- Angular CLI (`npm install -g @angular/cli`)

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Add Required Assets**
   - Place `RTL-LOGO_AR.png` in `public/assets/`
   - Place `qr-code.png` in `public/assets/`
   (See `public/assets/README.md` for details)

3. **Run Development Server**
   ```bash
   npm start
   # OR
   ng serve
   ```

4. **Navigate to**
   ```
   http://localhost:4200
   ```

## 🌍 Translation Setup

The app uses `@ngx-translate/core` for internationalization:

- **Translation Files**: Located in `public/i18n/`
  - `en.json` - English translations
  - `ar.json` - Arabic translations

- **Default Language**: English (can be changed in `app.config.ts`)

## 🎨 Features

### 1. Landing Page / Code Type Generator

**Purpose**: Generate SQL code for CodeType table entries

**Form Fields**:
- Code Type Code (required, max 30 chars)
- Arabic Name (required, max 150 chars)
- English Name (required, max 150 chars)
- Arabic Description (optional, max 300 chars)
- English Description (optional, max 300 chars)
- Active Status (boolean)
- Created By (required, max 100 chars)

**Functionality**:
- Dynamic form validation
- Real-time code generation
- View generated entries in cards
- Export all entries to SQL file
- Success notifications
- RTL/LTR layout switching

### 2. Header Component

**Features**:
- Company logo and title
- Language switcher (English/Arabic)
- Gradient background with modern design
- Responsive layout

### 3. Footer Component

**Features**:
- Company information
- QR code display
- Copyright notice
- RTL/LTR support
- Gradient styling

## 🔐 Authentication

The project includes:
- `AuthService`: User authentication management
- `AuthInterceptor`: Automatic token injection for HTTP requests
- Token storage in localStorage

## 🛠️ Technologies Used

- **Angular 20.3**: Latest Angular framework
- **TypeScript**: Type-safe development
- **ngx-translate**: Internationalization
- **RxJS**: Reactive programming
- **CSS3**: Modern styling with gradients and animations

## 📝 Usage

### Generating Code

1. Fill out the form with your code type details
2. Click "Generate Code" button
3. View the generated entry in the list below
4. Generate multiple entries as needed
5. Click "Export to SQL" to download all entries

### Switching Language

Use the language buttons in the header:
- Click "English" for English interface
- Click "العربية" for Arabic interface

The entire UI will update, including:
- Text direction (LTR/RTL)
- Form labels
- Button text
- Messages

## 🎨 Design Highlights

- **Color Scheme**: 
  - Primary: `#223567` to `#33447a` gradient
  - Accent colors for success, active states
  
- **Typography**:
  - Latin: Inter font family
  - Arabic: Tajawal font family
  
- **Animations**:
  - Hover effects on buttons and cards
  - Smooth transitions
  - Background pattern animations

## 🔧 Configuration

### Update API Endpoints

Edit `auth.service.ts` to configure your backend API:
```typescript
login(username: string, password: string): Observable<User> {
  return this.http.post<User>('/api/auth/login', { username, password })
}
```

### Modify Translation Path

If needed, update the translation loader in `app.config.ts`:
```typescript
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './i18n/', '.json');
}
```

## 📦 Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## 🐛 Troubleshooting

**Issue**: Missing assets errors
- **Solution**: Ensure logo and QR code images are in `public/assets/`

**Issue**: Translation not working
- **Solution**: Check that JSON files exist in `public/i18n/`

**Issue**: Lint errors about missing modules
- **Solution**: Run `npm install` to ensure all dependencies are installed

## 📄 License

This project is proprietary software.

## 👥 Contributors

- Development Team

---

**Note**: This is a code generation tool. Always review generated SQL before executing in production databases.
