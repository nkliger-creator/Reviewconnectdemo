
  # Review & Connect Feature

  This is a code bundle for Review & Connect Feature. The original project is available at https://www.figma.com/design/6XyhP2ZxV2JyhWZpxiVT1E/Review---Connect-Feature.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## If you’re still required to sign in (Vercel)

  The app code does **not** ask you to sign in. If a sign-in screen appears, it’s usually one of these:

  ### A. Sign-in screen says “Vercel” or “Sign in to view this deployment”

  That’s **Vercel Deployment Protection**. Turn it off:

  1. Go to [vercel.com](https://vercel.com) → your project (**Reviewconnectdemo**).
  2. Open **Settings** (top tab).
  3. In the left sidebar, click **Deployment Protection**.
  4. Set protection to **None** (or turn off “Vercel Authentication”).
  5. Save. Visit your site again (use a new incognito window to avoid cache).

  ### B. Sign-in screen looks like the app (e.g. Netflix-style login form)

  The site may be serving an **old build**. Force a fresh deploy:

  1. Go to [vercel.com](https://vercel.com) → your project.
  2. Open the **Deployments** tab.
  3. Find the **latest** deployment (top of the list).
  4. Click the **⋯** (three dots) on that row.
  5. Click **Redeploy**.
  6. If you see **“Clear cache and redeploy”**, use that so Vercel doesn’t reuse old files.
  7. Wait for the new deployment to finish (about 1–2 minutes), then open your site again in an **incognito/private** window.

  ### C. Try this in any case

  - Open the site in an **incognito/private** window (or another browser).
  - Use your **production** URL (e.g. `https://reviewconnectdemo.vercel.app`), not a preview URL.

  If it still asks to sign in, note **exactly** what the screen says (e.g. “Sign in with Vercel”, “Password”, or a form with “Email” / “Password”). That tells us whether it’s Vercel or the app.
  