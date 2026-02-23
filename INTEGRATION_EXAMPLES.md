# Integration Examples

## How to Use Authentication in Your Components

### 1. Check if User is Authenticated

```tsx
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {user ? (
        <p>Welcome, {user.name}!</p>
      ) : (
        <p>Please sign in</p>
      )}
    </div>
  );
}
```

### 2. Make Authenticated API Calls

```tsx
import { useAuth } from '../context/AuthContext';
import { apiCall } from '../utils/api';

function SaveReview() {
  const { user, accessToken } = useAuth();

  const handleSaveReview = async (rating: number, text: string) => {
    if (!user || !accessToken) {
      alert('Please sign in to save reviews');
      return;
    }

    try {
      const result = await apiCall('/reviews', {
        method: 'POST',
        requireAuth: true,
        accessToken,
        body: JSON.stringify({
          userId: user.id,
          rating,
          text,
          contentId: 'some-id',
        }),
      });

      console.log('Review saved:', result);
    } catch (error) {
      console.error('Failed to save review:', error);
    }
  };

  return (
    <button onClick={() => handleSaveReview(5, 'Great movie!')}>
      Save Review
    </button>
  );
}
```

### 3. Create Protected Backend Routes

Add to `/supabase/functions/server/index.tsx`:

```tsx
// Example: Save a review (protected endpoint)
app.post("/make-server-d599015f/reviews", async (c) => {
  try {
    // Verify user is authenticated
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);

    if (authError || !user) {
      console.log(`Auth error while saving review: ${authError?.message}`);
      return c.json({ error: "Unauthorized" }, 401);
    }

    // Parse request body
    const body = await c.req.json();
    const { contentId, rating, text } = body;

    if (!contentId || !rating) {
      return c.json({ error: "Content ID and rating are required" }, 400);
    }

    // Save review to KV store
    const reviewId = `review_${user.id}_${contentId}_${Date.now()}`;
    await kv.set(reviewId, {
      userId: user.id,
      contentId,
      rating,
      text,
      timestamp: new Date().toISOString(),
    });

    console.log(`Review saved: ${reviewId}`);
    return c.json({ 
      success: true,
      reviewId,
    });
  } catch (error) {
    console.log(`Unexpected error while saving review: ${error}`);
    return c.json({ error: "Failed to save review" }, 500);
  }
});

// Example: Get user's reviews (protected endpoint)
app.get("/make-server-d599015f/reviews/mine", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);

    if (error || !user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    // Get all reviews for this user
    const allReviews = await kv.getByPrefix(`review_${user.id}_`);

    return c.json({ reviews: allReviews });
  } catch (error) {
    console.log(`Unexpected error fetching reviews: ${error}`);
    return c.json({ error: "Failed to fetch reviews" }, 500);
  }
});
```

### 4. Protect a Page with Route Guard

```tsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

export default function ProtectedPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div>
      <h1>Protected Content</h1>
      <p>Only authenticated users can see this!</p>
    </div>
  );
}
```

### 5. Conditional Rendering Based on Auth

```tsx
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router';

function ContentActions() {
  const { user } = useAuth();

  return (
    <div>
      {user ? (
        <button onClick={handleRateContent}>
          Rate this content
        </button>
      ) : (
        <Link to="/login">
          <button>Sign in to rate</button>
        </Link>
      )}
    </div>
  );
}
```

### 6. Store User-Specific Data

Create a new backend endpoint to save user preferences:

```tsx
// In /supabase/functions/server/index.tsx

app.post("/make-server-d599015f/preferences", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);

    if (error || !user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const body = await c.req.json();
    const { preferences } = body;

    // Save to KV store
    await kv.set(`user_prefs_${user.id}`, preferences);

    return c.json({ success: true });
  } catch (error) {
    return c.json({ error: "Failed to save preferences" }, 500);
  }
});
```

Then use it from the frontend:

```tsx
import { useAuth } from '../context/AuthContext';
import { apiCall } from '../utils/api';

function SettingsPage() {
  const { accessToken } = useAuth();

  const savePreferences = async (prefs: any) => {
    await apiCall('/preferences', {
      method: 'POST',
      requireAuth: true,
      accessToken,
      body: JSON.stringify({ preferences: prefs }),
    });
  };

  return (
    <button onClick={() => savePreferences({ theme: 'dark' })}>
      Save Settings
    </button>
  );
}
```

## Common Patterns

### Loading State
Always check `loading` before checking `user` to avoid flickering UI:

```tsx
const { user, loading } = useAuth();

if (loading) {
  return <LoadingSpinner />;
}

return user ? <AuthenticatedView /> : <PublicView />;
```

### Error Handling
Always wrap API calls in try-catch:

```tsx
try {
  const result = await apiCall('/endpoint', { /* options */ });
  // Handle success
} catch (error) {
  console.error('API error:', error);
  // Show error to user
}
```

### Token Refresh
The Supabase client automatically handles token refresh, so you don't need to worry about it!

## Tips

1. **Always log errors** to the console for easier debugging
2. **Check authentication** before making protected API calls
3. **Provide feedback** to users (loading states, error messages)
4. **Redirect appropriately** (to login when unauthorized)
5. **Use the accessToken** for all protected backend routes
