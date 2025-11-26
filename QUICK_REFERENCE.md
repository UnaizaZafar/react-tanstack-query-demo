# Quick Reference Guide

## 🚀 Quick Start

### Running the Project
```bash
npm run dev
```
Visit: `http://localhost:3000`

---

## 📍 Routes

### Public Routes
- `/login` - Login page (redirects to dashboard if already logged in)

### Protected Routes (Require Authentication)
- `/dashboard` - User dashboard with profile information
- `/products` - Product catalog with static data
- `/orders` - Order history with static data

---

## 🔐 Authentication

### Login Flow
1. User enters email/password
2. API call to authenticate
3. Store in cookies:
   - `token` - Authentication token
   - `authData` - Complete response object
   - `loginCreds` - Login email
4. Redirect to `/dashboard`

### Logout Flow
1. Click logout button
2. Clear all cookies and localStorage
3. Redirect to `/login`

---

## 🗂️ Key Files

### Configuration
- `proxy.ts` - Route protection (Next.js 16)
- `next.config.ts` - Next.js configuration

### Components
- `app/components/Login.tsx` - Login form
- `app/components/Register.tsx` - Registration form
- `app/components/Home.tsx` - Query client provider

### Pages
- `app/(pages)/login/page.tsx` - Login page
- `app/(pages)/dashboard/page.tsx` - Dashboard
- `app/(pages)/products/page.tsx` - Products catalog
- `app/(pages)/orders/page.tsx` - Orders history

### Utilities
- `app/lib/cookies.ts` - Cookie management
- `app/lib/axios.ts` - API client with interceptors
- `app/services/auth.ts` - Authentication service

---

## 🍪 Cookie Structure

### Cookies Stored
1. **`token`** - Access token (for proxy authentication)
2. **`authData`** - Complete auth response:
   ```json
   {
     "user": { ... },
     "accessToken": "...",
     "refreshToken": "..."
   }
   ```
3. **`loginCreds`** - Login credentials:
   ```json
   {
     "email": "user@example.com"
   }
   ```

### Cookie Settings
- **Expiration**: 24 hours (86400 seconds)
- **Path**: `/` (site-wide)
- **SameSite**: `Lax`

---

## 🛡️ Route Protection

### How It Works
1. User requests protected route
2. `proxy.ts` intercepts request
3. Checks for `token` cookie
4. **Has token** → Allow access
5. **No token** → Redirect to `/login`

### Protected Routes List
```typescript
const protectedRoutes = [
  "/dashboard",
  "/products", 
  "/orders"
];
```

---

## 🎨 UI Features

### Login Page
- ✅ Gradient background
- ✅ Icon-based inputs
- ✅ Loading states
- ✅ Error handling

### Dashboard
- ✅ User profile card
- ✅ Quick navigation
- ✅ Auth data display
- ✅ Logout button

### Products Page
- ✅ Product grid
- ✅ Statistics
- ✅ Stock status
- ✅ Add to cart buttons

### Orders Page
- ✅ Order history
- ✅ Status badges
- ✅ Statistics dashboard
- ✅ Order details

---

## 🧪 Testing Checklist

- [ ] Login with valid credentials
- [ ] Access dashboard after login
- [ ] Try accessing protected routes without login
- [ ] Test logout functionality
- [ ] Verify cookies are set correctly
- [ ] Check redirect from login when already logged in
- [ ] Test products page navigation
- [ ] Test orders page navigation

---

## 📚 Documentation Files

1. **`CHANGELOG.md`** - Complete change documentation
2. **`MIDDLEWARE_GUIDE.md`** - Proxy/middleware guide
3. **`QUICK_REFERENCE.md`** - This file (quick reference)
4. **`README.md`** - Project overview

---

## 🔧 Common Tasks

### Add New Protected Route
1. Create page in `app/(pages)/your-route/page.tsx`
2. Add route to `proxy.ts`:
   ```typescript
   const protectedRoutes = ["/dashboard", "/products", "/orders", "/your-route"];
   ```

### Modify Cookie Settings
Edit `app/lib/cookies.ts` or update cookie calls in `Login.tsx`

### Change UI Styling
- All components use Tailwind CSS
- Modify className props in component files

---

## ⚠️ Important Notes

1. **Next.js 16** uses `proxy.ts` (not `middleware.ts`)
2. **Cookies** are used for server-side authentication checks
3. **localStorage** is kept for backward compatibility
4. **Password** is never stored (security best practice)
5. **All protected routes** require valid `token` cookie

---

## 🐛 Troubleshooting

### Issue: Redirect loop
- **Solution**: Clear all cookies and localStorage, then login again

### Issue: Can't access protected routes
- **Check**: Verify `token` cookie exists in browser DevTools
- **Check**: Ensure `proxy.ts` is at root level

### Issue: Cookies not persisting
- **Check**: Cookie expiration settings
- **Check**: Browser cookie settings/incognito mode

---

**Last Updated**: See CHANGELOG.md for detailed information

