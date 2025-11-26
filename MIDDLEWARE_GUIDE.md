# Next.js Middleware Guide

## What is Middleware (Proxy)?

**Middleware** in Next.js is code that runs **before** a request is completed. It acts as a "proxy" or "gatekeeper" that can:
- Intercept requests to any route
- Modify the request/response
- Redirect users
- Add headers
- Check authentication
- Block unauthorized access

Think of it as a security guard that checks every visitor before they enter your app.

## How It Works in This Project

### 1. **File Location (Next.js 16)**
- **Next.js 16** uses `proxy.ts` (or `proxy.js`) instead of `middleware.ts`
- The function must be named `proxy` instead of `middleware`
- It must be placed at the **root** of your project (same level as `app/`, `public/`, etc.)
- Next.js automatically detects and runs it

### 2. **Authentication Flow**

```
User Request → Middleware Checks Cookie → Allow/Redirect
```

**Step-by-step:**
1. User makes a request (e.g., `/dashboard`)
2. Middleware intercepts the request
3. Middleware checks for `token` cookie
4. If token exists → Allow access
5. If token missing → Redirect to `/login`

### 3. **Current Configuration**

The proxy protects:
- ✅ `/dashboard` - Requires authentication
- ✅ `/products` - Requires authentication
- ✅ `/orders` - Requires authentication
- ✅ `/login` - Redirects to dashboard if already logged in

## How Authentication Works

### Login Process:
1. User submits login form
2. `Login.tsx` calls `AUTH.login()`
3. On success, sets cookie: `document.cookie = "token=...; path=/;"`
4. Cookie is stored in browser
5. Middleware can now read this cookie on every request

### Protected Route Protection:
1. User tries to access protected route (`/dashboard`, `/products`, `/orders`)
2. Proxy checks for `token` cookie
3. **If token exists:** Request proceeds → Page loads
4. **If token missing:** Redirect to `/login`

### Logout Process:
1. User clicks logout
2. Clears localStorage (refreshToken, user)
3. **Important:** Also need to clear the cookie!
4. Redirect to `/login`

## Configuration Steps

### ✅ Step 1: Proxy File Created (Next.js 16)
- File: `proxy.ts` at project root
- Function name: `export function proxy()`
- Contains authentication logic

### ✅ Step 2: Cookie Setting
- Login component sets cookies using utility functions:
  - `token` - For proxy authentication check
  - `authData` - Complete login response
  - `loginCreds` - Login email
- Cookies expire after 24 hours

### ✅ Step 3: Cookie Clearing
- Logout function clears all cookies:
  - `token`
  - `authData`
  - `loginCreds`
- Also clears localStorage for backward compatibility

## Testing the Proxy

1. **Test Protected Routes (Not Logged In):**
   - Clear cookies/localStorage
   - Try to visit `/dashboard` → Should redirect to `/login`
   - Try to visit `/products` → Should redirect to `/login`
   - Try to visit `/orders` → Should redirect to `/login`

2. **Test Login Redirect:**
   - Log in successfully
   - Try to visit `/login` again
   - Should redirect to `/dashboard`

3. **Test Protected Route Access:**
   - Log in successfully
   - Visit `/dashboard` → Should load successfully
   - Visit `/products` → Should show product catalog
   - Visit `/orders` → Should show order history

## Important Notes

1. **Cookie vs localStorage:**
   - Cookies are accessible to proxy (server-side)
   - localStorage is only accessible client-side
   - That's why we use cookies for authentication tokens

2. **Proxy Runtime (Next.js 16):**
   - Proxy runs on Node.js runtime in Next.js 16
   - Can access cookies, headers, and URL
   - Provides consistent execution environment

3. **Matcher Configuration:**
   - The `config.matcher` defines which routes proxy runs on
   - Excludes static files, API routes, and images for performance
   - Currently matches all routes except static assets

4. **Next.js 16 Changes:**
   - Uses `proxy.ts` instead of `middleware.ts`
   - Function name is `proxy` instead of `middleware`
   - Same functionality, different naming convention

## Next Steps (Optional Improvements)

1. **Add Cookie Expiration:**
   ```javascript
   document.cookie = `token=${accessToken}; path=/; max-age=86400;`; // 24 hours
   ```

2. **Clear Cookie on Logout:**
   ```javascript
   document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
   ```

3. **Add More Protected Routes:**
   ```typescript
   const protectedRoutes = ["/dashboard", "/products", "/orders", "/profile", "/settings"];
   ```
   Currently protected: `/dashboard`, `/products`, `/orders`

