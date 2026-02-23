# How This Project Works (Simple Explanation)

This guide explains your project in very simple terms, like a picture book.

---

## What is this project?

Think of it like a **small website** that shows movies and shows (like a tiny Netflix). People can:
- **Browse** – see a list of movies/shows on the home page
- **Review & Connect** – see fake “reviews” from fake “friends”
- **Profile** – see a fake “profile” page with settings

There is **no real sign-in**. Nobody types a password. The app uses **fake data** (like toy people and toy reviews) so you can click around and see how it looks.

---

## What is “code” and “the project”?

- **Code** = instructions that tell the computer what to show on the screen (text, buttons, pictures).
- **Project** = the folder on your computer that holds all that code and pictures.

Your project folder is called **“Review & Connect Feature”**. Inside it you have:
- **Files** – like `Home.tsx`, `Profile.tsx` (these are the “pages” of your site)
- **A folder named `src`** – most of the code lives here
- **`package.json`** – a list of tools this project needs (like a shopping list for the computer)

---

## How do I run the app? (Make it appear in the browser)

You need to do two things, in order, in the **Terminal** (the black or white window where you type commands).

### Step 1: Open the project folder

In Terminal, type (or copy and paste):

```bash
cd "/Users/noamazing/Downloads/Review & Connect Feature"
```

Then press **Enter**.  
This means: “Go into the folder where my project lives.”

### Step 2: Install the tools the project needs

Type:

```bash
npm i
```

Then press **Enter**.  
This means: “Download and install everything this project needs to run.”  
You only need to do this **once** (or when someone tells you to run it again).

### Step 3: Start the app

Type:

```bash
npm run dev
```

Then press **Enter**.  
This means: “Start the small website on my computer.”

You will see a line that looks like:

```text
http://localhost:5173/
```

**Click that link** (or copy it into your browser). Your app will open in the browser. You should see a dark page with a red “NETFLIX” logo and movies/shows.

---

## What do the words mean?

| Word        | Simple meaning |
|------------|----------------|
| **Terminal** | The window where you type commands (like “open this folder”, “start the app”). |
| **npm**    | A tool that gets and runs other tools your project needs. |
| **Run / Start** | “Turn the app on” so you can see it in the browser. |
| **Browser** | The program where you look at websites (Chrome, Safari, etc.). |
| **Build**  | Turn your code into a version that can be put on the internet (e.g. Vercel). |
| **Deploy** | Put your app on the internet so other people can open it with a link. |

---

## What are the main pages?

1. **Home** (`/`) – Big picture at the top, then rows of movies/shows. You get here when you click “Browse”.
2. **Review & Connect** (`/reviews`) – Fake reviews from fake friends.
3. **Profile** (`/profile`) – A fake profile with “You” and some settings.
4. **Title detail** – When you click a movie/show, you see one page about that title (with a rating section and reviews).

There are **no** login or signup pages. If an old link points to `/login` or `/signup`, the app will send you back to the home page.

---

## Something doesn’t work – what do I do?

1. **The app doesn’t start**
   - Make sure you ran `npm i` once, then `npm run dev`.
   - Make sure you’re in the right folder (the one that has `package.json` inside it).

2. **The page is blank or shows an error**
   - Write down the **exact** message you see (or take a screenshot).
   - Tell someone (or the person helping you) that message so they can fix the right thing.

3. **I want to put it on the internet (Vercel)**
   - Your code is already on GitHub. Connect that GitHub repo to Vercel and Vercel will “build” and “deploy” your app so it has a link like `https://something.vercel.app`.

---

## Summary

- This project is a **small demo website** with fake movies, reviews, and a profile.
- **No sign-in** – everyone sees the same fake data.
- To see it on your computer: open the project folder in Terminal, run `npm i`, then `npm run dev`, and open the link (e.g. `http://localhost:5173/`) in your browser.
- If something breaks, the exact error message (or a screenshot) is the most helpful thing to share.
