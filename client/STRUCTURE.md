# Learnify - Project Structure

This document explains the restructured folder organization separating user and admin sections.

## 📁 Folder Structure

```
src/
├── app/
│   ├── (user)/              # User-facing pages (route group)
│   │   ├── layout.tsx       # User layout with Navbar & Footer
│   │   ├── about/           # About page
│   │   ├── contact/         # Contact page
│   │   ├── faq/             # FAQ page
│   │   ├── login/           # Login page
│   │   ├── signup/          # Signup page
│   │   ├── privacy/         # Privacy Policy
│   │   └── terms/           # Terms of Service
│   │
│   ├── (admin)/             # Admin-facing pages (route group)
│   │   ├── layout.tsx       # Admin layout with sidebar
│   │   └── dashboard/       # Admin dashboard
│   │       └── page.tsx
│   │
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page (/)
│   └── globals.css          # Global styles
│
└── components/
    ├── user/                # User-facing components
    │   ├── auth/            # Auth components
    │   ├── Navbar.tsx
    │   ├── Footer.tsx
    │   ├── HeroSection.tsx
    │   ├── FeaturesSection.tsx
    │   ├── BenefitsSection.tsx
    │   └── CTASection.tsx
    │
    └── admin/               # Admin-specific components
        └── (future admin components)
```

## 🎯 Key Features

### Route Groups
- Uses Next.js `(folder)` syntax for route groups
- Folders `(user)` and `(admin)` don't appear in URLs
- Clean URL structure: `/login`, `/dashboard` (not `/user/login` or `/admin/dashboard`)

### User Section
- **URL Pattern**: `/`, `/about`, `/contact`, `/faq`, `/login`, `/signup`, etc.
- **Layout**: Includes Navbar and Footer
- **Components**: Located in `components/user/`

### Admin Section
- **URL Pattern**: `/dashboard` (expandable to `/users`, `/courses`, etc.)
- **Layout**: Includes admin sidebar and different styling
- **Components**: Located in `components/admin/`

## 🚀 Adding New Pages

### Add User Page:
1. Create folder in `src/app/(user)/new-page/`
2. Add `page.tsx` file
3. It will automatically use the user layout
4. Accessible at `/new-page`

### Add Admin Page:
1. Create folder in `src/app/(admin)/new-page/`
2. Add `page.tsx` file
3. It will automatically use the admin layout
4. Accessible at `/new-page`

## 📝 Notes

- Root `page.tsx` serves as the main landing page
- Each section has its own layout for consistent UI
- Components are separated by user/admin for better organization
- Easy to add authentication/authorization per section
