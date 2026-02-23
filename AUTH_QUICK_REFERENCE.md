# Authentication Quick Reference

## 🔑 User Authentication

### Check Auth Status
```tsx
import { useAuth } from '../context/AuthContext';

const { user, loading, accessToken } = useAuth();
```

### User Object Structure
```tsx
{
  id: string;        // Unique user ID
  email: string;     // User email
  name: string;      // Display name
}
```

## 📍 Routes

| Path | Access | Description |
|------|--------|-------------|
| `/` | Public | Home/Browse |
| `/login` | Public | Login page |
| `/signup` | Public | Registration |
| `/title/:id` | Public | Content details (rating requires auth) |
| `/profile` | Protected | User profile |
| `/reviews` | Protected | Review feed |

## 🔒 Auth Methods

### Sign Up
```tsx
const { signUp } = useAuth();

const result = await signUp(email, password, name);
if (result.error) {
  console.error(result.error);
}
```

### Sign In
```tsx
const { signIn } = useAuth();

const result = await signIn(email, password);
if (result.error) {
  console.error(result.error);
}
```

### Sign Out
```tsx
const { signOut } = useAuth();

await signOut();
navigate('/login');
```

## 🛡️ Protect Pages

### Method 1: useEffect Hook
```tsx
const { user, loading } = useAuth();
const navigate = useNavigate();

useEffect(() => {
  if (!loading && !user) {
    navigate('/login');
  }
}, [user, loading, navigate]);

if (loading) return <LoadingSpinner />;
if (!user) return null;
```

### Method 2: ProtectedRoute Component
```tsx
import { ProtectedRoute } from '../components/ProtectedRoute';

<ProtectedRoute>
  <YourProtectedContent />
</ProtectedRoute>
```

## 🔌 API Calls

### Public Endpoint
```tsx
import { apiCall } from '../utils/api';

const data = await apiCall('/health');
```

### Protected Endpoint
```tsx
import { apiCall } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const { accessToken } = useAuth();

const data = await apiCall('/protected-endpoint', {
  requireAuth: true,
  accessToken,
});
```

### POST Request
```tsx
const result = await apiCall('/endpoint', {
  method: 'POST',
  requireAuth: true,
  accessToken,
  body: JSON.stringify({ key: 'value' }),
});
```

## 🖥️ Backend Endpoints

### Create Protected Route
```tsx
app.post("/make-server-d599015f/endpoint", async (c) => {
  // Check auth
  const accessToken = c.req.header('Authorization')?.split(' ')[1];
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  
  if (error || !user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  
  // Your logic here
  return c.json({ data: 'value' });
});
```

## 🎨 UI Patterns

### Show/Hide Based on Auth
```tsx
{user ? (
  <AuthenticatedContent />
) : (
  <Link to="/login">Sign In</Link>
)}
```

### Display User Info
```tsx
{user && (
  <div>
    <p>Welcome, {user.name}!</p>
    <p>{user.email}</p>
  </div>
)}
```

### Loading State
```tsx
{loading ? (
  <LoadingSpinner />
) : user ? (
  <AuthContent />
) : (
  <PublicContent />
)}
```

## 💾 Data Storage (KV Store)

### Save User Data
```tsx
await kv.set(`user_data_${user.id}`, {
  preferences: { theme: 'dark' },
  settings: { notifications: true },
});
```

### Retrieve User Data
```tsx
const userData = await kv.get(`user_data_${user.id}`);
```

### Get User's Items
```tsx
const userItems = await kv.getByPrefix(`review_${user.id}_`);
```

## 🚨 Error Handling

### Frontend
```tsx
try {
  const result = await signIn(email, password);
  if (result.error) {
    setError(result.error);
  }
} catch (error) {
  console.error('Unexpected error:', error);
  setError('An unexpected error occurred');
}
```

### Backend
```tsx
try {
  // Your logic
  return c.json({ success: true });
} catch (error) {
  console.log(`Error in endpoint: ${error}`);
  return c.json({ error: "Server error" }, 500);
}
```

## 📋 Checklist for New Feature

- [ ] Import `useAuth` hook
- [ ] Get `user` and `accessToken` from hook
- [ ] Check if `user` exists before protected actions
- [ ] Show appropriate UI for logged-out users
- [ ] Make API calls with `accessToken` if protected
- [ ] Handle loading states
- [ ] Handle errors gracefully
- [ ] Test both authenticated and unauthenticated flows

## 🔍 Debugging

### Check if user is signed in
```tsx
console.log('User:', user);
console.log('Loading:', loading);
console.log('Token:', accessToken);
```

### Check backend auth
```tsx
// In backend
console.log('Auth header:', c.req.header('Authorization'));
console.log('User ID:', user?.id);
```

### Common Issues

**Session not persisting:**
- Check browser cookies are enabled
- Clear local storage and try again
- Check Supabase connection

**"Unauthorized" errors:**
- Ensure `accessToken` is being passed
- Check token hasn't expired
- Verify user is signed in

**Can't access protected pages:**
- Check if redirect logic is working
- Verify route protection is implemented
- Check for JavaScript errors in console

## 📚 Full Documentation

- **AUTH_SETUP.md** - Complete setup guide
- **INTEGRATION_EXAMPLES.md** - Detailed code examples  
- **AUTHENTICATION_COMPLETE.md** - Feature overview
